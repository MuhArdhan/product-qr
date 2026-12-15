/* Print serialized Barcode Item (Unit) or Barcode Parent (Mother) labels from native Item form */
const PQR_ITEM_PRINTER_VERSION = "20261215-1";

function with_item_label_printer(callback) {
	if (window.product_qr_printer && window.product_qr_printer.version === PQR_ITEM_PRINTER_VERSION) {
		callback(window.product_qr_printer);
		return;
	}
	frappe.require(`/assets/product_qr/js/pr_label_printer.js?v=${PQR_ITEM_PRINTER_VERSION}`, () => {
		if (!window.product_qr_printer) {
			frappe.msgprint(__("Script Product QR belum termuat. Silakan muat ulang halaman (Ctrl+Shift+R)."));
			return;
		}
		callback(window.product_qr_printer);
	});
}

frappe.ui.form.on("Item", {
	refresh(frm) {
		if (frm.is_new()) return;
		frm.add_custom_button(__("Print Label"), () => {
			if (frm.is_dirty()) {
				frappe.msgprint(__("Simpan dokumen Item terlebih dahulu sebelum mencetak label."));
				return;
			}
			with_item_label_printer(() => open_item_label_print_dialog(frm));
		});
	},
});

function build_item_uom_factor_map(frm) {
	const map = new Map();
	if (frm.doc.stock_uom) {
		map.set(frm.doc.stock_uom, 1);
	}
	for (const row of frm.doc.uoms || []) {
		const uom = (row.uom || "").trim();
		const cf = Number(row.conversion_factor);
		if (uom && Number.isFinite(cf) && cf > 0) {
			map.set(uom, cf);
		}
	}
	return map;
}

function default_mother_uoms(frm, uomMap) {
	const stockUom = frm.doc.stock_uom || "";
	const entries = [...uomMap.entries()].sort((a, b) => b[1] - a[1]);
	const largest = entries.find((e) => e[1] > 1);
	const motherUom = largest ? largest[0] : stockUom;
	const childUom = stockUom || (entries[entries.length - 1]?.[0] || motherUom);
	const motherCf = uomMap.get(motherUom) || 1;
	const childCf = uomMap.get(childUom) || 1;
	const ratio = motherCf / childCf;
	const childQty = Number.isFinite(ratio) && ratio >= 1 ? Math.max(1, Math.round(ratio)) : 1;
	return { motherUom, childUom, childQty };
}

function open_item_label_print_dialog(frm) {
	const uomMap = build_item_uom_factor_map(frm);
	const defaults = default_mother_uoms(frm, uomMap);
	const today = frappe.datetime.get_today();
	const shelfLife = Number(frm.doc.shelf_life_in_days) || 0;
	const defaultExp = shelfLife > 0 ? frappe.datetime.add_days(today, shelfLife) : "";

	const fields = [
		{
			fieldname: "label_type",
			fieldtype: "Select",
			label: __("Jenis Label"),
			options: ["Barcode Item", "Barcode Parent"],
			default: "Barcode Item",
			reqd: 1,
		},
		// --- Barcode Item (serialized Product QR Unit) ---
		{
			fieldname: "unit_sec_1",
			fieldtype: "Section Break",
			depends_on: "eval:doc.label_type=='Barcode Item'",
		},
		{
			fieldname: "unit_uom",
			fieldtype: "Link",
			options: "UOM",
			label: __("UOM"),
			default: frm.doc.stock_uom || "",
			depends_on: "eval:doc.label_type=='Barcode Item'",
		},
		{
			fieldname: "unit_col_1",
			fieldtype: "Column Break",
		},
		{
			fieldname: "unit_qty",
			fieldtype: "Int",
			label: __("Jumlah Label"),
			default: 1,
			depends_on: "eval:doc.label_type=='Barcode Item'",
			description: __("Maksimal 500 label. Setiap label mendapat serial unik Product QR."),
		},
		// --- Barcode Parent ---
		{
			fieldname: "mother_sec_1",
			fieldtype: "Section Break",
			depends_on: "eval:doc.label_type=='Barcode Parent'",
		},
		{
			fieldname: "mother_uom",
			fieldtype: "Link",
			options: "UOM",
			label: __("UOM Barcode Parent (Kemasan Luar)"),
			default: defaults.motherUom,
			depends_on: "eval:doc.label_type=='Barcode Parent'",
		},
		{
			fieldname: "mother_col_1",
			fieldtype: "Column Break",
		},
		{
			fieldname: "child_uom",
			fieldtype: "Link",
			options: "UOM",
			label: __("UOM Isi (Satuan Dalam)"),
			default: defaults.childUom,
			depends_on: "eval:doc.label_type=='Barcode Parent'",
		},
		{
			fieldname: "mother_sec_2",
			fieldtype: "Section Break",
			depends_on: "eval:doc.label_type=='Barcode Parent'",
		},
		{
			fieldname: "child_qty",
			fieldtype: "Int",
			label: __("Isi per Barcode Parent"),
			default: defaults.childQty,
			depends_on: "eval:doc.label_type=='Barcode Parent'",
			description: __("Otomatis mengikuti conversion factor Item, bisa diubah manual."),
		},
		{
			fieldname: "mother_col_2",
			fieldtype: "Column Break",
		},
		{
			fieldname: "mother_qty",
			fieldtype: "Int",
			label: __("Jumlah Barcode Parent"),
			default: 1,
			depends_on: "eval:doc.label_type=='Barcode Parent'",
			description: __("Maksimal 500 label. Mengikuti layout Barcode Parent di Product QR Settings."),
		},
		// --- Shared dates & optional Batch ---
		{
			fieldname: "dates_sec",
			fieldtype: "Section Break",
		},
		{
			fieldname: "receipt_date",
			fieldtype: "Date",
			label: __("Tanggal Terima (RCP)"),
			default: today,
		},
		{
			fieldname: "dates_col",
			fieldtype: "Column Break",
		},
		{
			fieldname: "expiry_date",
			fieldtype: "Date",
			label: __("Tanggal EXP (Opsional)"),
			default: defaultExp,
		},
	];

	if (frm.doc.has_batch_no) {
		fields.push({
			fieldname: "batch_no",
			fieldtype: "Link",
			options: "Batch",
			label: __("Batch (Opsional)"),
			get_query: () => ({ filters: { item: frm.doc.name } }),
		});
	}

	fields.push({
		fieldname: "mother_summary",
		fieldtype: "HTML",
		depends_on: "eval:doc.label_type=='Barcode Parent'",
	});

	const dialog = new frappe.ui.Dialog({
		title: __("Print Label — {0}", [frm.doc.item_code]),
		fields,
		secondary_action_label: __("Atur Printer"),
		secondary_action() {
			window.product_qr_printer.openPrinterSettingsDialog();
		},
		primary_action_label: __("Print"),
		async primary_action(values) {
			if (values.label_type === "Barcode Parent") {
				const motherUom = (values.mother_uom || "").trim();
				const childUom = (values.child_uom || "").trim();
				const childQty = Math.round(Number(values.child_qty));
				const labelCount = Math.round(Number(values.mother_qty));

				if (!motherUom || !childUom) {
					frappe.msgprint(__("UOM Barcode Parent dan UOM Isi wajib diisi."));
					return;
				}
				if (!Number.isInteger(childQty) || childQty < 1) {
					frappe.msgprint(__("Isi per Barcode Parent harus bilangan bulat minimal 1."));
					return;
				}
				if (!Number.isInteger(labelCount) || labelCount < 1 || labelCount > 500) {
					frappe.msgprint(__("Jumlah Barcode Parent harus antara 1 dan 500."));
					return;
				}

				const childCf = uomMap.get(childUom) || 1;
				dialog.get_primary_btn().prop("disabled", true);
				try {
					const res = await frappe.call({
						method: "product_qr.pr_labels.labels.create_mother_labels",
						args: {
							item_code: frm.doc.name,
							uom: motherUom,
							child_uom: childUom,
							child_qty: childQty,
							child_conversion_factor: childCf,
							label_count: labelCount,
							batch_no: values.batch_no || null,
							receipt_date: values.receipt_date || null,
							expiry_date: values.expiry_date || null,
						},
					});
					dialog.hide();
					await window.product_qr_printer.printLabels(res.message);
				} catch (err) {
					frappe.msgprint({
						title: __("Cetak Barcode Parent Gagal"),
						message: frappe.utils.escape_html(err?.message || String(err)),
						indicator: "red",
					});
				} finally {
					dialog.get_primary_btn().prop("disabled", false);
				}
				return;
			}

			// --- Barcode Item (serialized Product QR Unit) ---
			const unitUom = (values.unit_uom || frm.doc.stock_uom || "").trim();
			if (!unitUom) {
				frappe.msgprint(__("UOM wajib diisi."));
				return;
			}
			const qty = Math.round(Number(values.unit_qty));
			if (!Number.isInteger(qty) || qty < 1 || qty > 500) {
				frappe.msgprint(__("Jumlah label harus antara 1 dan 500."));
				return;
			}
			const unitCf = uomMap.get(unitUom) || 1;
			dialog.get_primary_btn().prop("disabled", true);
			try {
				const res = await frappe.call({
					method: "product_qr.pr_labels.labels.create_unit_labels",
					args: {
						item_code: frm.doc.name,
						uom: unitUom,
						conversion_factor: unitCf,
						label_count: qty,
						batch_no: values.batch_no || null,
						receipt_date: values.receipt_date || null,
						expiry_date: values.expiry_date || null,
					},
				});
				dialog.hide();
				await window.product_qr_printer.printLabels(res.message);
			} catch (err) {
				frappe.msgprint({
					title: __("Cetak Barcode Item Gagal"),
					message: frappe.utils.escape_html(err?.message || String(err)),
					indicator: "red",
				});
			} finally {
				dialog.get_primary_btn().prop("disabled", false);
			}
		},
	});

	function updateMotherSummary() {
		const mUom = (dialog.get_value("mother_uom") || "").trim() || "-";
		const cUom = (dialog.get_value("child_uom") || "").trim() || "-";
		const cQty = Math.max(0, Math.round(Number(dialog.get_value("child_qty")) || 0));
		const mQty = Math.max(0, Math.round(Number(dialog.get_value("mother_qty")) || 0));
		const totalChild = cQty * mQty;
		const html = `<div class="text-muted small" style="padding:8px 10px;background:var(--subtle-fg);border-radius:6px;">
			${__("Ringkasan: cetak <b>{0}</b> Barcode Parent ({1}), masing-masing isi <b>{2} {3}</b> (total {4} {3}).", [
				mQty,
				frappe.utils.escape_html(mUom),
				cQty,
				frappe.utils.escape_html(cUom),
				totalChild,
			])}
		</div>`;
		dialog.fields_dict.mother_summary?.$wrapper.html(html);
	}

	function recalcChildQtyFromUoms() {
		const mUom = (dialog.get_value("mother_uom") || "").trim();
		const cUom = (dialog.get_value("child_uom") || "").trim();
		if (uomMap.has(mUom) && uomMap.has(cUom)) {
			const ratio = uomMap.get(mUom) / uomMap.get(cUom);
			if (Number.isFinite(ratio) && ratio >= 1) {
				dialog.set_value("child_qty", Math.round(ratio));
			}
		}
		updateMotherSummary();
	}

	dialog.fields_dict.mother_uom?.df && (dialog.fields_dict.mother_uom.df.onchange = recalcChildQtyFromUoms);
	dialog.fields_dict.child_uom?.df && (dialog.fields_dict.child_uom.df.onchange = recalcChildQtyFromUoms);
	dialog.fields_dict.child_qty?.df && (dialog.fields_dict.child_qty.df.onchange = updateMotherSummary);
	dialog.fields_dict.mother_qty?.df && (dialog.fields_dict.mother_qty.df.onchange = updateMotherSummary);
	dialog.fields_dict.label_type?.df && (dialog.fields_dict.label_type.df.onchange = updateMotherSummary);

	dialog.show();
	updateMotherSummary();
}
