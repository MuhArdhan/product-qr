/* Native ERPNext Purchase Receipt label printing dialog supporting Item Barcodes, QR Serial, and Mother Label */
window.__product_qr_handles_pr_labels = true;

const PQR_PRINTER_VERSION = "20261214-2";

function with_product_qr_printer(callback) {
	if (window.product_qr_printer && window.product_qr_printer.version === PQR_PRINTER_VERSION) {
		callback(window.product_qr_printer);
		return;
	}
	frappe.require(`/assets/product_qr/js/pr_label_printer.js?v=${PQR_PRINTER_VERSION}`, () => {
		if (!window.product_qr_printer) {
			frappe.msgprint(__("Script Product QR belum termuat. Silakan muat ulang halaman (Reload)."));
			return;
		}
		callback(window.product_qr_printer);
	});
}

frappe.ui.form.on("Purchase Receipt", {
	refresh(frm) {
		if (frm.doc.docstatus !== 1) return;
		// Remove legacy standalone "Print Label" button if an older warehouse_app build added it.
		frm.remove_custom_button(__("Print Label"));
		setTimeout(() => frm.remove_custom_button(__("Print Label")), 0);
		frm.add_custom_button(
			__("Print Label"),
			() => with_product_qr_printer(() => open_pr_label_dialog(frm)),
			__("Label")
		);
		frm.add_custom_button(
			__("Atur Printer Komputer Ini"),
			() => with_product_qr_printer((printer) => printer.openPrinterSettingsDialog()),
			__("Label")
		);
		if (frappe.model.can_read("Product QR Settings")) {
			frm.add_custom_button(
				__("Pengaturan Layout Label"),
				() => frappe.set_route("Form", "Product QR Settings"),
				__("Label")
			);
		}
	},
	on_submit(frm) {
		setTimeout(() => with_product_qr_printer(() => open_pr_label_dialog(frm)), 500);
	},
});

function open_pr_label_dialog(frm) {
	frappe.call({
		method: "product_qr.pr_labels.labels.get_purchase_receipt_label_data",
		args: { purchase_receipt_name: frm.doc.name },
		freeze: true,
		callback({ message: data }) {
			if (!data || !data.items || !data.items.length) {
				frappe.msgprint(__("Tidak ada item pada Purchase Receipt ini."));
				return;
			}
			try {
				show_pr_label_dialog(frm, data);
			} catch (err) {
				console.error("show_pr_label_dialog error:", err);
				frappe.msgprint({
					title: __("Gagal Membuka Dialog Label"),
					message: frappe.utils.escape_html(err?.message || String(err)),
					indicator: "red",
				});
			}
		},
	});
}

function show_pr_label_dialog(frm, data) {
	const escape = (v) => frappe.utils.escape_html(String(v ?? ""));
	const fmtNum = window.product_qr_printer?.formatNumber || ((v) => String(v ?? ""));
	const badge = window.product_qr_printer?.statusBadgeHtml || ((s) => escape(s));

	const MODE_BARCODE = "Barcode Item";
	const MODE_UNIT = "QR Serial (Satuan)";
	const MODE_MOTHER = "Barcode Parent";

	function itemKeyFor(item) {
		return `#${item.idx} · ${item.sku} — ${item.item_name}`;
	}

	const itemByKey = {};
	const itemKeyOptions = [];
	const seenBarcodes = new Set();
	const barcodeOptions = [{ label: "", value: "" }];

	for (const item of data.items) {
		const key = itemKeyFor(item);
		itemByKey[key] = item;
		itemKeyOptions.push(key);
		for (const bc of item.barcodes || []) {
			if (!bc.barcode || seenBarcodes.has(bc.barcode)) continue;
			seenBarcodes.add(bc.barcode);
			const desc = bc.uom ? `${bc.barcode} — ${item.sku} (${bc.uom})` : `${bc.barcode} — ${item.sku}`;
			barcodeOptions.push({ label: escape(desc), value: bc.barcode });
		}
	}

	function sortedUomsDesc(item) {
		return [...(item.available_uoms || [])].sort(
			(a, b) => Number(b.conversion_factor) - Number(a.conversion_factor)
		);
	}

	function itemUomFactor(item, uomName) {
		if (!item || !uomName) return null;
		const hit = (item.available_uoms || []).find((u) => u.uom === uomName);
		return hit ? Number(hit.conversion_factor) : null;
	}

	function smallerItemUoms(item, outerUom, outerCf) {
		const limit = outerCf || itemUomFactor(item, outerUom) || Infinity;
		return sortedUomsDesc(item).filter((u) => u.uom !== outerUom && Number(u.conversion_factor) < limit);
	}

	function pickChildUom(item, outerUom, outerCf) {
		const choices = smallerItemUoms(item, outerUom, outerCf);
		if (!choices.length) return { uom: item.stock_uom, conversion_factor: 1 };
		return choices.find((u) => u.uom === item.default_inventory_uom) || choices[0];
	}

	function pickBarcodeForUom(item, preferredUom) {
		const list = item?.barcodes || [];
		if (!list.length) return null;
		if (preferredUom) {
			const exact = list.find((b) => b.uom && b.uom === preferredUom);
			if (exact) return exact;
		}
		return list[0];
	}

	function buildItemInfoText(item) {
		if (!item) return "";
		const parts = [
			`${__("Terima")}: ${fmtNum(item.po_qty)} ${item.po_uom}` +
				(item.po_uom !== item.stock_uom ? ` (${fmtNum(item.stock_qty)} ${item.stock_uom})` : ""),
		];
		if (item.batch_no) parts.push(`Batch: ${item.batch_no}`);
		parts.push(`${__("Sisa Kuota Serial")}: ${fmtNum(item.remaining_stock_qty)} ${item.stock_uom}`);
		if (item.barcodes && item.barcodes.length) {
			const bcList = item.barcodes
				.map((b) => (b.uom ? `${b.barcode} (${b.uom})` : b.barcode))
				.join(", ");
			parts.push(`${__("Barcodes Item")}: ${bcList}`);
		} else {
			parts.push(`${__("Barcodes Item")}: ${__("Belum ada di tabel Barcodes")}`);
		}
		return parts.join(" | ");
	}

	function buildDefaultRow(item, forcedMode = null) {
		const key = itemKeyFor(item);
		const hasBarcodes = (item.barcodes || []).length > 0;
		const rem = Number(item.remaining_stock_qty) || 0;

		let mode = forcedMode;
		if (!mode) {
			mode = hasBarcodes ? MODE_BARCODE : MODE_MOTHER;
		}

		const row = {
			item_key: key,
			label_mode: mode,
			barcode: "",
			uom: item.po_uom || item.stock_uom,
			label_count: 1,
			expiry_date: item.expiry_date || "",
			conversion_factor: item.po_conversion_factor || 1,
			child_uom: item.stock_uom,
			child_qty: 1,
			child_conversion_factor: 1,
			item_info: buildItemInfoText(item),
		};

		applyModeDefaults(row, item, mode);
		return row;
	}

	function applyModeDefaults(row, item, mode) {
		if (!item) return;
		const rem = Number(item.remaining_stock_qty) || 0;

		if (mode === MODE_BARCODE) {
			const picked = pickBarcodeForUom(item, row.uom || item.po_uom);
			row.barcode = picked ? picked.barcode : "";
			row.uom = (picked && picked.uom) || item.po_uom || item.stock_uom;
			const cf = itemUomFactor(item, row.uom);
			const est =
				picked && picked.uom && cf && cf > 0
					? Math.round(item.stock_qty / cf)
					: Math.ceil(item.po_qty || 1);
			row.label_count = Math.max(1, Math.min(500, est || 1));
			row.conversion_factor = cf || 1;
			return;
		}

		row.barcode = "";
		const desc = sortedUomsDesc(item);
		if (mode === MODE_MOTHER) {
			const fit =
				desc.find(
					(u) =>
						Number(u.conversion_factor) <= (rem > 0 ? rem : item.stock_qty) + 1e-6 &&
						smallerItemUoms(item, u.uom, u.conversion_factor).length > 0
				) || desc[0];
			const outerUom = fit ? fit.uom : item.po_uom || item.stock_uom;
			const outerCf = itemUomFactor(item, outerUom) || 1;
			const child = pickChildUom(item, outerUom, outerCf);
			const childQty = Math.max(1, Math.round(outerCf / (child.conversion_factor || 1)));
			const motherStock = childQty * (child.conversion_factor || 1);
			const count = rem >= motherStock - 1e-6 ? Math.floor((rem + 1e-6) / motherStock) : 1;

			row.uom = outerUom;
			row.child_uom = child.uom;
			row.child_qty = childQty;
			row.child_conversion_factor = child.conversion_factor;
			row.conversion_factor = motherStock;
			row.label_count = Math.max(1, count);
			return;
		}

		// MODE_UNIT
		const unitUom = item.default_inventory_uom || item.po_uom || item.stock_uom;
		const cf = itemUomFactor(item, unitUom) || 1;
		const count = rem >= cf - 1e-6 ? Math.floor((rem + 1e-6) / cf) : 1;
		row.uom = unitUom;
		row.conversion_factor = cf;
		row.label_count = Math.max(1, count);
	}

	const initialRows = [];
	for (const item of data.items) {
		const hasBarcodes = (item.barcodes || []).length > 0;
		if (hasBarcodes || Number(item.remaining_stock_qty) > 1e-6) {
			initialRows.push(buildDefaultRow(item));
		}
	}

	const allExisting = [];
	for (const item of data.items) {
		for (const lbl of item.existing_labels || []) {
			allExisting.push({ ...lbl, sku: item.sku, item_name: item.item_name });
		}
	}

	function refreshRowFields(gridRow, fieldnames) {
		if (!gridRow) return;
		for (const fn of fieldnames) {
			if (typeof gridRow.refresh_field === "function") {
				gridRow.refresh_field(fn);
			}
		}
		if (typeof gridRow.toggle_display === "function") {
			gridRow.toggle_display();
		}
	}

	const tableFields = [
		{
			fieldname: "item_key",
			fieldtype: "Select",
			label: __("Item"),
			options: itemKeyOptions.join("\n"),
			in_list_view: 1,
			columns: 2,
			reqd: 1,
			onchange() {
				const doc = this.doc;
				const item = itemByKey[doc.item_key];
				if (!item) return;
				const defaults = buildDefaultRow(item);
				Object.assign(doc, defaults);
				refreshRowFields(this.grid_row, [
					"label_mode",
					"barcode",
					"uom",
					"label_count",
					"expiry_date",
					"conversion_factor",
					"child_uom",
					"child_qty",
					"child_conversion_factor",
					"item_info",
				]);
				updateQuotaSummary();
			},
		},
		{
			fieldname: "label_mode",
			fieldtype: "Select",
			label: __("Mode"),
			options: [MODE_BARCODE, MODE_MOTHER].join("\n"),
			default: MODE_BARCODE,
			in_list_view: 1,
			columns: 2,
			reqd: 1,
			onchange() {
				const doc = this.doc;
				const item = itemByKey[doc.item_key];
				if (!item) return;
				if (doc.label_mode === MODE_BARCODE && !(item.barcodes || []).length) {
					frappe.show_alert({
						message: __(
							"Item {0} belum memiliki barcode di tabel Barcodes. Gunakan Barcode Parent.",
							[escape(item.sku)]
						),
						indicator: "orange",
					});
				}
				applyModeDefaults(doc, item, doc.label_mode);
				refreshRowFields(this.grid_row, [
					"barcode",
					"uom",
					"label_count",
					"conversion_factor",
					"child_uom",
					"child_qty",
					"child_conversion_factor",
				]);
				updateQuotaSummary();
			},
		},
		{
			fieldname: "uom",
			fieldtype: "Link",
			options: "UOM",
			label: __("UOM"),
			in_list_view: 1,
			columns: 1,
			onchange() {
				const doc = this.doc;
				const item = itemByKey[doc.item_key];
				if (!item || !doc.uom) return;
				if (doc.label_mode === MODE_BARCODE) {
					const matched = (item.barcodes || []).find((b) => b.uom && b.uom === doc.uom);
					if (matched && matched.barcode !== doc.barcode) {
						doc.barcode = matched.barcode;
						refreshRowFields(this.grid_row, ["barcode"]);
					}
					updateQuotaSummary();
					return;
				}
				const knownCf = itemUomFactor(item, doc.uom);
				if (doc.label_mode === MODE_MOTHER) {
					if (knownCf && knownCf > 0) {
						const child = pickChildUom(item, doc.uom, knownCf);
						doc.child_uom = child.uom;
						doc.child_conversion_factor = child.conversion_factor;
						doc.child_qty = Math.max(1, Math.round(knownCf / (child.conversion_factor || 1)));
						doc.conversion_factor = doc.child_qty * doc.child_conversion_factor;
						const rem = Number(item.remaining_stock_qty) || 0;
						if (rem >= doc.conversion_factor - 1e-6) {
							doc.label_count = Math.max(1, Math.floor((rem + 1e-6) / doc.conversion_factor));
						}
						refreshRowFields(this.grid_row, [
							"child_uom",
							"child_qty",
							"child_conversion_factor",
							"conversion_factor",
							"label_count",
						]);
					}
				} else if (knownCf && knownCf > 0) {
					doc.conversion_factor = knownCf;
					refreshRowFields(this.grid_row, ["conversion_factor"]);
				}
				updateQuotaSummary();
			},
		},
		{
			fieldname: "child_qty",
			fieldtype: "Int",
			label: __("Isi"),
			default: 1,
			in_list_view: 1,
			columns: 1,
			depends_on: `eval:doc.label_mode=='${MODE_MOTHER}'`,
			onchange() {
				const doc = this.doc;
				const item = itemByKey[doc.item_key];
				if (!item || doc.label_mode !== MODE_MOTHER) return;
				const qty = Math.max(1, Math.round(Number(doc.child_qty) || 1));
				const childCf = Number(doc.child_conversion_factor) > 0 ? Number(doc.child_conversion_factor) : 1;
				doc.child_qty = qty;
				doc.conversion_factor = qty * childCf;
				const rem = Number(item.remaining_stock_qty) || 0;
				if (rem >= doc.conversion_factor - 1e-6) {
					doc.label_count = Math.max(1, Math.floor((rem + 1e-6) / doc.conversion_factor));
				}
				refreshRowFields(this.grid_row, ["conversion_factor", "label_count"]);
				updateQuotaSummary();
			},
		},
		{
			fieldname: "child_uom",
			fieldtype: "Link",
			options: "UOM",
			label: __("UOM Isi"),
			in_list_view: 1,
			columns: 1,
			depends_on: `eval:doc.label_mode=='${MODE_MOTHER}'`,
			onchange() {
				const doc = this.doc;
				const item = itemByKey[doc.item_key];
				if (!item || !doc.child_uom) return;
				const childCf = itemUomFactor(item, doc.child_uom);
				doc.child_conversion_factor = childCf && childCf > 0 ? childCf : 1;
				const outerCf = itemUomFactor(item, doc.uom);
				if (outerCf && outerCf >= doc.child_conversion_factor) {
					doc.child_qty = Math.max(1, Math.round(outerCf / doc.child_conversion_factor));
				}
				doc.conversion_factor = Math.max(1, Math.round(Number(doc.child_qty) || 1)) * doc.child_conversion_factor;
				const rem = Number(item.remaining_stock_qty) || 0;
				if (rem >= doc.conversion_factor - 1e-6) {
					doc.label_count = Math.max(1, Math.floor((rem + 1e-6) / doc.conversion_factor));
				}
				refreshRowFields(this.grid_row, ["child_conversion_factor", "child_qty", "conversion_factor", "label_count"]);
				updateQuotaSummary();
			},
		},
		{
			fieldname: "label_count",
			fieldtype: "Int",
			label: __("Jml"),
			default: 1,
			in_list_view: 1,
			columns: 1,
			reqd: 1,
			onchange() {
				updateQuotaSummary();
			},
		},
		{
			fieldname: "expiry_date",
			fieldtype: "Date",
			label: __("EXP"),
			in_list_view: 1,
			columns: 2,
		},
		{
			fieldname: "barcode",
			fieldtype: "Select",
			label: __("Barcode Item"),
			options: barcodeOptions,
			depends_on: `eval:doc.label_mode=='${MODE_BARCODE}'`,
			onchange() {
				const doc = this.doc;
				const item = itemByKey[doc.item_key];
				if (!item || !doc.barcode) return;
				const matched = (item.barcodes || []).find((b) => b.barcode === doc.barcode);
				if (matched && matched.uom) {
					doc.uom = matched.uom;
					const cf = itemUomFactor(item, matched.uom);
					if (cf && cf > 0) {
						doc.label_count = Math.max(1, Math.min(500, Math.round(item.stock_qty / cf) || 1));
					}
					refreshRowFields(this.grid_row, ["uom", "label_count"]);
				}
				updateQuotaSummary();
			},
		},
		{
			fieldname: "item_info",
			fieldtype: "Small Text",
			label: __("Info Item & Barcodes"),
			read_only: 1,
		},
		{
			fieldname: "conversion_factor",
			fieldtype: "Float",
			label: __("Isi 1 Satuan (dalam Stock UOM)"),
			default: 1,
			depends_on: `eval:doc.label_mode=='${MODE_UNIT}'`,
			onchange() {
				updateQuotaSummary();
			},
		},
		{
			fieldname: "child_conversion_factor",
			fieldtype: "Float",
			label: __("Isi 1 UOM Isi (dalam Stock UOM)"),
			default: 1,
			depends_on: `eval:doc.label_mode=='${MODE_MOTHER}'`,
			onchange() {
				const doc = this.doc;
				const qty = Math.max(1, Math.round(Number(doc.child_qty) || 1));
				const childCf = Number(doc.child_conversion_factor) > 0 ? Number(doc.child_conversion_factor) : 1;
				doc.conversion_factor = qty * childCf;
				updateQuotaSummary();
			},
		},
	];

	const dialogFields = [
		{
			fieldname: "plans",
			fieldtype: "Table",
			label: __("Daftar Label"),
			cannot_add_rows: false,
			cannot_delete_rows: false,
			in_place_edit: true,
			data: initialRows,
			get_data: () => initialRows,
			fields: tableFields,
		},
		{
			fieldname: "quota_summary",
			fieldtype: "HTML",
		},
		{
			fieldname: "helper_note",
			fieldtype: "HTML",
			options: `<div class="text-muted small">
				${__(
					"<strong>UOM</strong>, <strong>Isi</strong>, <strong>UOM Isi</strong>, dan <strong>Jml</strong> dapat diubah bebas langsung di tabel. Klik <strong>Add Row</strong> untuk memecah 1 item ke beberapa kemasan berbeda (misal 4 Karton isi 20 + 2 Slop isi 10)."
				)}
			</div>`,
		},
	];

	const dialog = new frappe.ui.Dialog({
		title: __("Print Label — {0}", [data.purchase_receipt]),
		size: "extra-large",
		fields: dialogFields,
		secondary_action_label: __("Atur Printer"),
		secondary_action() {
			window.product_qr_printer.openPrinterSettingsDialog();
		},
		primary_action_label: __("Print"),
		async primary_action() {
			const rows = dialog.get_value("plans") || [];
			if (!rows.length) {
				frappe.msgprint(__("Tambahkan minimal satu baris pada tabel Daftar Label."));
				return;
			}

			const payloadPlans = [];
			const plannedStockByRow = {};

			for (let idx = 0; idx < rows.length; idx++) {
				const r = rows[idx];
				const rowNum = idx + 1;
				const item = itemByKey[r.item_key];
				if (!item) {
					frappe.msgprint(__("Baris #{0}: pilih Item terlebih dahulu.", [rowNum]));
					return;
				}
				const count = Math.round(Number(r.label_count));
				if (!Number.isInteger(count) || count < 1) {
					frappe.msgprint(__("Baris #{0} ({1}): Jumlah label minimal 1.", [rowNum, escape(item.sku)]));
					return;
				}

				if (r.label_mode === MODE_BARCODE) {
					if (count > 500) {
						frappe.msgprint(
							__("Baris #{0} ({1}): Maksimal 500 label per baris untuk Barcode Item.", [rowNum, escape(item.sku)])
						);
						return;
					}
					const code = String(r.barcode || "").trim();
					const validBarcode = (item.barcodes || []).some((b) => b.barcode === code);
					if (!code || !validBarcode) {
						const validList = (item.barcodes || []).map((b) => b.barcode).join(", ");
						frappe.msgprint(
							validList
								? __("Baris #{0} ({1}): Barcode tidak cocok dengan tabel Barcodes item ini. Pilihan valid: {2}", [
										rowNum,
										escape(item.sku),
										escape(validList),
								  ])
								: __("Baris #{0} ({1}): Item ini belum memiliki barcode di tabel Barcodes. Ubah Mode ke Barcode Parent.", [
										rowNum,
										escape(item.sku),
								  ])
						);
						return;
					}
					payloadPlans.push({
						row: item.row,
						label_type: "Item Barcode",
						label_count: count,
						barcode: code,
						uom: r.uom || undefined,
						expiry_date: r.expiry_date || undefined,
					});
					continue;
				}

				if (!r.uom) {
					frappe.msgprint(__("Baris #{0} ({1}): UOM wajib diisi.", [rowNum, escape(item.sku)]));
					return;
				}

				if (r.label_mode === MODE_MOTHER) {
					const childQty = Math.round(Number(r.child_qty));
					const childCf = Number(r.child_conversion_factor);
					if (!r.child_uom || !Number.isInteger(childQty) || childQty < 1 || !Number.isFinite(childCf) || childCf <= 0) {
						frappe.msgprint(
							__("Baris #{0} ({1}): Lengkapi Satuan Isi, Jumlah Isi, dan Konversi Barcode Parent (klik ikon edit pada baris).", [
								rowNum,
								escape(item.sku),
							])
						);
						return;
					}
					const stockUsed = count * childQty * childCf;
					plannedStockByRow[item.row] = (plannedStockByRow[item.row] || 0) + stockUsed;
					payloadPlans.push({
						row: item.row,
						label_type: "Mother",
						label_count: count,
						uom: r.uom,
						child_uom: r.child_uom,
						child_qty: childQty,
						child_conversion_factor: childCf,
						expiry_date: r.expiry_date || undefined,
					});
				} else {
					const cf = Number(r.conversion_factor);
					if (!Number.isFinite(cf) || cf <= 0) {
						frappe.msgprint(
							__("Baris #{0} ({1}): Isi 1 Satuan dalam Stock UOM harus lebih dari nol.", [rowNum, escape(item.sku)])
						);
						return;
					}
					const stockUsed = count * cf;
					plannedStockByRow[item.row] = (plannedStockByRow[item.row] || 0) + stockUsed;
					payloadPlans.push({
						row: item.row,
						label_type: "Unit",
						label_count: count,
						uom: r.uom,
						conversion_factor: cf,
						expiry_date: r.expiry_date || undefined,
					});
				}

				if (plannedStockByRow[item.row] > Number(item.remaining_stock_qty) + 1e-4) {
					frappe.msgprint(
						__("Alokasi serial untuk {0} ({1} {2}) melebihi sisa penerimaan ({3} {2}).", [
							escape(item.item_name),
							fmtNum(plannedStockByRow[item.row]),
							escape(item.stock_uom),
							fmtNum(item.remaining_stock_qty),
						])
					);
					return;
				}
			}

			dialog.get_primary_btn().prop("disabled", true);
			try {
				const res = await frappe.call({
					method: "product_qr.pr_labels.labels.issue_purchase_receipt_labels",
					args: { purchase_receipt_name: data.purchase_receipt, plans: payloadPlans },
				});
				dialog.hide();
				await window.product_qr_printer.printLabels(res.message);
			} catch (err) {
				frappe.msgprint({
					title: __("Cetak Label Gagal"),
					message: escape(err?.message || String(err)),
					indicator: "red",
				});
			} finally {
				dialog.get_primary_btn().prop("disabled", false);
			}
		},
	});

	function updateQuotaSummary() {
		const field = dialog?.fields_dict?.quota_summary;
		if (!field) return;
		const rows = dialog.get_value("plans") || [];
		const usedByRow = {};
		let totalLabels = 0;
		for (const r of rows) {
			const item = itemByKey[r.item_key];
			const count = Math.max(0, Math.round(Number(r.label_count) || 0));
			totalLabels += count;
			if (!item || r.label_mode === MODE_BARCODE) continue;
			const perLabel =
				r.label_mode === MODE_MOTHER
					? Math.max(1, Math.round(Number(r.child_qty) || 1)) *
					  (Number(r.child_conversion_factor) > 0 ? Number(r.child_conversion_factor) : 1)
					: Number(r.conversion_factor) > 0
						? Number(r.conversion_factor)
						: 1;
			usedByRow[item.row] = (usedByRow[item.row] || 0) + count * perLabel;
		}
		const chips = Object.entries(usedByRow).map(([rowName, used]) => {
			const item = data.items.find((i) => i.row === rowName);
			if (!item) return "";
			const rem = Number(item.remaining_stock_qty) || 0;
			const over = used > rem + 1e-4;
			const left = Math.max(0, rem - used);
			const color = over ? "red" : left <= 1e-4 ? "green" : "blue";
			return `<span class="indicator-pill ${color}" style="margin:2px 6px 2px 0;">${escape(item.sku)}: ${fmtNum(
				used
			)} / ${fmtNum(rem)} ${escape(item.stock_uom)}${over ? " (Melebihi!)" : ""}</span>`;
		});
		const html = chips.length
			? `<div style="margin:6px 0 8px;">${chips.join("")}<span class="text-muted small">Total ${totalLabels} label</span></div>`
			: `<div class="text-muted small" style="margin:6px 0 8px;">Total ${totalLabels} label siap dicetak.</div>`;
		field.$wrapper.html(html);
	}

	dialog.show();
	updateQuotaSummary();
	dialog.fields_dict.plans?.grid?.wrapper?.on("click", ".grid-add-row, .grid-remove-rows, .grid-delete-row", () => {
		setTimeout(updateQuotaSummary, 60);
	});
}
