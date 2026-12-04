/* Friendly, UOM-agnostic Purchase Receipt QR label dialog (Mother / Unit) owned by Product QR */
window.__product_qr_handles_pr_labels = true;

const PQR_PRINTER_VERSION = "20261204-3";

function with_product_qr_printer(callback) {
	if (window.product_qr_printer && window.product_qr_printer.version === PQR_PRINTER_VERSION) {
		callback(window.product_qr_printer);
		return;
	}
	frappe.require(`/assets/product_qr/js/pr_label_printer.js?v=${PQR_PRINTER_VERSION}`, () => {
		if (!window.product_qr_printer) {
			frappe.msgprint(__("Script Product QR belum termuat. Silakan muat ulang halaman (Ctrl+Shift+R)."));
			return;
		}
		callback(window.product_qr_printer);
	});
}

frappe.ui.form.on("Purchase Receipt", {
	refresh(frm) {
		if (frm.doc.docstatus === 1 && frappe.model.can_read("Product QR Serial")) {
			frm.add_custom_button(__("Cetak Label QR"), () => {
				with_product_qr_printer(() => open_pr_label_dialog(frm));
			});
			frm.add_custom_button(__("Buka Mother Label"), () => {
				with_product_qr_printer((printer) => printer.openMotherUnpackDialog(""));
			});
		}
	},
	on_submit(frm) {
		if (frappe.model.can_create("Product QR Serial")) {
			setTimeout(() => with_product_qr_printer(() => open_pr_label_dialog(frm)), 500);
		}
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
	window.product_qr_printer?.ensureStyles?.();
	const escape = (v) => frappe.utils.escape_html(String(v ?? ""));
	const fmtNum = window.product_qr_printer?.formatNumber || ((v) => String(v ?? ""));
	const badge = window.product_qr_printer?.statusBadgeHtml || ((s) => escape(s));
	const allMasterUoms = Array.isArray(data.all_uoms) ? data.all_uoms : [];

	function findItemUom(item, uomName) {
		return (item.available_uoms || []).find((u) => u.uom === uomName) || null;
	}

	function findUomFactor(item, uomName) {
		const hit = findItemUom(item, uomName);
		return hit ? Number(hit.conversion_factor) : null;
	}

	function sortedItemUomsDesc(item) {
		return [...(item.available_uoms || [])].sort(
			(a, b) => Number(b.conversion_factor) - Number(a.conversion_factor)
		);
	}

	function pickInnerUom(item, outerUom, outerFactor) {
		const desc = sortedItemUomsDesc(item).filter((u) => u.uom !== outerUom);
		// Prefer a configured UOM strictly smaller than outerFactor (preferring default_inventory_uom if smaller).
		const defaultSmaller = desc.find(
			(u) => u.uom === item.default_inventory_uom && (!outerFactor || u.conversion_factor < outerFactor)
		);
		if (defaultSmaller) return defaultSmaller;
		const smaller = desc.find((u) => !outerFactor || u.conversion_factor < outerFactor);
		if (smaller) return smaller;
		return desc[0] || { uom: item.stock_uom, conversion_factor: 1 };
	}

	function guessDefaultPlan(item) {
		const desc = sortedItemUomsDesc(item);
		// If item has >= 2 distinct conversion levels and largest fits in remaining_stock_qty, suggest Mother; else Unit.
		const largest = desc[0];
		if (desc.length >= 2 && largest && largest.conversion_factor > 1) {
			const inner = pickInnerUom(item, largest.uom, largest.conversion_factor);
			if (inner && largest.conversion_factor > inner.conversion_factor) {
				const childQty = Math.max(1, Math.round(largest.conversion_factor / inner.conversion_factor));
				const motherStock = childQty * inner.conversion_factor;
				if (item.remaining_stock_qty >= motherStock - 1e-6) {
					return {
						label_type: "Mother",
						uom: largest.uom,
						child_uom: inner.uom,
						child_qty: childQty,
						child_conversion_factor: inner.conversion_factor,
						conversion_factor: motherStock,
						label_count: Math.max(1, Math.floor((item.remaining_stock_qty + 1e-6) / motherStock)),
						showAdvanced: false,
					};
				}
			}
		}
		const unitUom = item.default_inventory_uom || item.po_uom || item.stock_uom;
		const cf = findUomFactor(item, unitUom) || 1;
		const count = item.remaining_stock_qty >= cf ? Math.floor((item.remaining_stock_qty + 1e-6) / cf) : 1;
		return {
			label_type: "Unit",
			uom: unitUom,
			child_uom: item.stock_uom,
			child_qty: 1,
			child_conversion_factor: 1,
			conversion_factor: cf,
			label_count: Math.max(1, count),
			showAdvanced: false,
		};
	}

	const itemStates = data.items.map((item) => ({
		...item,
		include: item.remaining_stock_qty > 1e-6,
		expiry_date: item.expiry_date || "",
		plans: item.remaining_stock_qty > 1e-6 ? [guessDefaultPlan(item)] : [],
	}));

	function planStock(p) {
		const count = Number(p.label_count) || 0;
		if (p.label_type === "Mother") {
			return count * (Number(p.child_qty) || 0) * (Number(p.child_conversion_factor) || 0);
		}
		return count * (Number(p.conversion_factor) || 0);
	}

	function totalLabelsSelected() {
		return itemStates.reduce((sum, item) => {
			if (!item.include) return sum;
			return sum + item.plans.reduce((s, p) => s + (Number(p.label_count) || 0), 0);
		}, 0);
	}

	const dialog = new frappe.ui.Dialog({
		title: __("Cetak Label Barang Datang"),
		size: "large",
		fields: [{ fieldtype: "HTML", fieldname: "pr_label_body" }],
		primary_action_label: __("Cetak Label"),
		async primary_action() {
			const payloadPlans = [];
			for (const item of itemStates) {
				if (!item.include || !item.plans.length) continue;
				if (!/^\d{4}-\d{2}-\d{2}$/.test(item.expiry_date || "")) {
					frappe.msgprint(__("Isi tanggal EXP untuk {0}.", [item.item_name]));
					return;
				}
				let plannedStock = 0;
				for (const p of item.plans) {
					const count = Number(p.label_count);
					if (!Number.isInteger(count) || count < 1) {
						frappe.msgprint(__("Jumlah label harus minimal 1 untuk {0}.", [item.item_name]));
						return;
					}
					if (p.label_type === "Mother") {
						const cQty = Number(p.child_qty);
						const cCf = Number(p.child_conversion_factor);
						if (!p.uom || !p.child_uom || !Number.isInteger(cQty) || cQty < 1 || !Number.isFinite(cCf) || cCf <= 0) {
							frappe.msgprint(__("Lengkapi kemasan induk dan satuan isi untuk {0}.", [item.item_name]));
							return;
						}
						plannedStock += count * cQty * cCf;
						payloadPlans.push({
							row: item.row,
							label_type: "Mother",
							label_count: count,
							uom: p.uom,
							child_uom: p.child_uom,
							child_qty: cQty,
							child_conversion_factor: cCf,
							expiry_date: item.expiry_date,
						});
					} else {
						const cf = Number(p.conversion_factor);
						if (!p.uom || !Number.isFinite(cf) || cf <= 0) {
							frappe.msgprint(__("Pilih kemasan satuan yang valid untuk {0}.", [item.item_name]));
							return;
						}
						plannedStock += count * cf;
						payloadPlans.push({
							row: item.row,
							label_type: "Unit",
							label_count: count,
							uom: p.uom,
							conversion_factor: cf,
							expiry_date: item.expiry_date,
						});
					}
				}
				if (plannedStock > item.remaining_stock_qty + 1e-4) {
					frappe.msgprint(
						__("Jumlah kemasan untuk {0} ({1} {2}) melebihi sisa barang diterima ({3} {2}).", [
							item.item_name,
							fmtNum(plannedStock),
							item.stock_uom,
							fmtNum(item.remaining_stock_qty),
						])
					);
					return;
				}
			}
			if (!payloadPlans.length) {
				frappe.msgprint(__("Pilih minimal satu barang untuk dicetak labelnya."));
				return;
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
				syncPrimaryButton();
			}
		},
	});

	const wrapper = dialog.get_field("pr_label_body").$wrapper;

	function syncPrimaryButton() {
		const count = totalLabelsSelected();
		dialog.get_primary_btn().text(count > 0 ? __("Cetak {0} Label", [count]) : __("Cetak Label"));
	}

	function uomOptionsHtml(item, selectedUom) {
		const itemUoms = item.available_uoms || [];
		const itemSet = new Set(itemUoms.map((u) => u.uom));
		const itemOpts = itemUoms
			.map(
				(u) =>
					`<option value="${escape(u.uom)}" ${u.uom === selectedUom ? "selected" : ""}>${escape(u.uom)}</option>`
			)
			.join("");
		const others = allMasterUoms.filter((u) => !itemSet.has(u));
		if (selectedUom && !itemSet.has(selectedUom) && !others.includes(selectedUom)) {
			others.unshift(selectedUom);
		}
		if (!others.length) return itemOpts;
		const otherOpts = others
			.map((u) => `<option value="${escape(u)}" ${u === selectedUom ? "selected" : ""}>${escape(u)}</option>`)
			.join("");
		return `<optgroup label="${__("UOM Item Ini")}">${itemOpts}</optgroup><optgroup label="${__("UOM Lainnya")}">${otherOpts}</optgroup>`;
	}

	function suggestRemainderPlan(item, remStock) {
		const sorted = sortedItemUomsDesc(item);
		const fit = sorted.find((u) => u.conversion_factor <= remStock + 1e-6) || {
			uom: item.stock_uom,
			conversion_factor: 1,
		};
		const count = Math.max(1, Math.floor((remStock + 1e-6) / fit.conversion_factor));
		return {
			label_type: "Unit",
			uom: fit.uom,
			child_uom: item.stock_uom,
			child_qty: 1,
			child_conversion_factor: 1,
			conversion_factor: fit.conversion_factor,
			label_count: count,
			showAdvanced: false,
		};
	}

	function render() {
		const cards = itemStates
			.map((item, iIdx) => {
				const planned = item.include ? item.plans.reduce((s, p) => s + planStock(p), 0) : 0;
				const afterRem = item.remaining_stock_qty - planned;
				const isOver = afterRem < -1e-4;
				const isExact = Math.abs(afterRem) <= 1e-4 && item.remaining_stock_qty > 1e-6 && item.include;
				const remSuggestion = afterRem > 1e-4 ? suggestRemainderPlan(item, afterRem) : null;

				const plansHtml = item.include
					? item.plans
							.map((p, pIdx) => {
								const isMother = p.label_type === "Mother";
								const subStock = planStock(p);
								const summaryText = isMother
									? __("Cetak <strong>{0} stiker Mother ({1})</strong> · tiap {1} isi {2} {3} = {4} {5}", [
											p.label_count,
											escape(p.uom),
											p.child_qty,
											escape(p.child_uom),
											fmtNum(subStock),
											escape(item.stock_uom),
										])
									: __("Cetak <strong>{0} stiker {1}</strong> = {2} {3}", [
											p.label_count,
											escape(p.uom),
											fmtNum(subStock),
											escape(item.stock_uom),
										]);

								return `<div class="pqr-plan-box" data-item="${iIdx}" data-plan="${pIdx}">
									<div class="d-flex justify-content-between align-items-center flex-wrap" style="gap:8px;">
										<div class="pqr-seg">
											<button type="button" class="pqr-seg-btn ${isMother ? "active" : ""} pr-mode-btn" data-mode="Mother">${__("Kemasan Induk (Mother)")}</button>
											<button type="button" class="pqr-seg-btn ${!isMother ? "active" : ""} pr-mode-btn" data-mode="Unit">${__("Satuan Langsung")}</button>
										</div>
										${
											item.plans.length > 1
												? `<button type="button" class="pqr-link-btn pr-remove-plan">${__("Hapus")}</button>`
												: ""
										}
									</div>

									<div class="pqr-plan-row">
										<div>
											<label class="pqr-field-label">${isMother ? __("Satuan Luar (Mother)") : __("Satuan Label")}</label>
											<select class="form-control pqr-select pr-plan-uom" style="min-width:120px;">${uomOptionsHtml(item, p.uom)}</select>
										</div>

										<div>
											<label class="pqr-field-label">${__("Jumlah {0}", [escape(p.uom || "Label")])}</label>
											<div class="pqr-stepper">
												<button type="button" class="pr-count-dec">−</button>
												<input type="number" class="pr-plan-count" min="1" step="1" value="${p.label_count}">
												<button type="button" class="pr-count-inc">+</button>
											</div>
										</div>

										${
											isMother
												? `<div>
													<label class="pqr-field-label">${__("Isi per {0}", [escape(p.uom || "Mother")])}</label>
													<div class="d-flex align-items-center" style="gap:6px;">
														<input type="number" class="form-control pr-child-qty" min="1" step="1" value="${p.child_qty}" style="width:74px;height:36px;border-radius:10px;text-align:center;font-weight:700;">
														<select class="form-control pqr-select pr-child-uom" style="min-width:105px;">${uomOptionsHtml(item, p.child_uom)}</select>
													</div>
												</div>`
												: ""
										}
									</div>

									<div class="d-flex justify-content-between align-items-center flex-wrap mt-2" style="gap:6px;">
										<span class="small text-muted">${summaryText}</span>
										<button type="button" class="pqr-link-btn pr-toggle-adv">
											${p.showAdvanced ? __("Sembunyikan konversi") : __("Ubah konversi (1 {0} = {1} {2})", [escape(isMother ? p.child_uom : p.uom), fmtNum(isMother ? p.child_conversion_factor : p.conversion_factor), escape(item.stock_uom)])}
										</button>
									</div>

									${
										p.showAdvanced
											? `<div class="d-flex align-items-center mt-2 pt-2 border-top" style="gap:8px;">
												<span class="small text-muted">1 ${escape(isMother ? p.child_uom : p.uom)} =</span>
												<input type="number" class="form-control input-sm ${isMother ? "pr-child-cf" : "pr-unit-cf"}" min="0.0001" step="any" value="${isMother ? p.child_conversion_factor : p.conversion_factor}" style="width:96px;border-radius:8px;">
												<span class="small text-muted">${escape(item.stock_uom)}</span>
											</div>`
											: ""
									}
								</div>`;
							})
							.join("")
					: "";

				const statusLine =
					item.remaining_stock_qty <= 1e-6
						? `<span class="indicator-pill green">${__("Semua sudah dilabeli")}</span>`
						: !item.include
							? `<span class="text-muted small">${__("Tidak ikut dicetak kali ini")}</span>`
							: isOver
								? `<span class="indicator-pill red">${__("Kelebihan {0} {1}", [fmtNum(Math.abs(afterRem)), escape(item.stock_uom)])}</span>`
								: isExact
									? `<span class="indicator-pill green">${__("Pas ({0} {1})", [fmtNum(planned), escape(item.stock_uom)])}</span>`
									: `<span class="indicator-pill blue">${__("Sisa {0} {1} belum dilabeli", [fmtNum(afterRem), escape(item.stock_uom)])}</span>`;

				const existingHtml =
					item.existing_labels && item.existing_labels.length
						? `<details class="mt-3 pt-2 border-top">
							<summary class="small" style="cursor:pointer;font-weight:600;color:var(--text-muted);">
								${__("Sudah tercetak sebelumnya")} (${item.existing_labels.length} label) — ${__("klik untuk cetak ulang / buka Mother")}
							</summary>
							<div class="mt-2">
								<div class="d-flex justify-content-end mb-2">
									<button type="button" class="btn btn-xs btn-default pr-reprint-existing" data-item="${iIdx}">${__("Cetak Ulang Terpilih")}</button>
								</div>
								${item.existing_labels
									.map(
										(lbl) => `<div class="d-flex justify-content-between align-items-center py-1 border-bottom" style="gap:8px;">
											<label class="d-flex align-items-center mb-0 small" style="gap:8px;cursor:pointer;">
												<input type="checkbox" class="pr-existing-check" data-item="${iIdx}" data-name="${escape(lbl.name)}">
												<strong>${escape(lbl.name)}</strong>
												${badge(lbl.status)}
												<span>${
													lbl.label_type === "Mother"
														? `${escape(lbl.uom)} · Sisa <strong>${lbl.remaining_child_qty}/${lbl.child_qty}</strong> ${escape(lbl.child_uom || "")}`
														: `1 ${escape(lbl.uom || "")}`
												}</span>
											</label>
											${
												lbl.label_type === "Mother" && lbl.remaining_child_qty > 0
													? `<button type="button" class="pqr-pill-btn primary pr-open-mother" data-name="${escape(lbl.name)}">${__("Buka Mother")}</button>`
													: ""
											}
										</div>`
									)
									.join("")}
							</div>
						</details>`
						: "";

				return `<div class="pqr-card" data-item-card="${iIdx}">
					<div class="d-flex justify-content-between align-items-start flex-wrap" style="gap:10px;">
						<div class="d-flex align-items-start" style="gap:10px;">
							${
								item.remaining_stock_qty > 1e-6
									? `<input type="checkbox" class="pr-item-include mt-1" data-item="${iIdx}" ${item.include ? "checked" : ""}>`
									: ""
							}
							<div>
								<div style="font-size:15px;font-weight:700;">${escape(item.item_name)}</div>
								<div class="text-muted small">
									${escape(item.sku)}
									· Diterima: <strong>${fmtNum(item.po_qty)} ${escape(item.po_uom)}</strong>
									${item.po_uom !== item.stock_uom ? ` (${fmtNum(item.stock_qty)} ${escape(item.stock_uom)})` : ""}
									${item.batch_no ? ` · Batch <strong>${escape(item.batch_no)}</strong>` : ""}
								</div>
							</div>
						</div>
						<div class="d-flex align-items-center" style="gap:8px;">
							<span class="small text-muted">EXP</span>
							<input type="date" class="form-control input-sm pr-item-exp" data-item="${iIdx}" value="${escape(item.expiry_date)}" style="width:142px;border-radius:8px;">
						</div>
					</div>

					${plansHtml}

					<div class="d-flex justify-content-between align-items-center flex-wrap mt-3" style="gap:8px;">
						<div>${statusLine}</div>
						${
							item.include && item.remaining_stock_qty > 1e-6
								? `<div class="d-flex flex-wrap" style="gap:6px;">
									${
										remSuggestion
											? `<button type="button" class="pqr-pill-btn primary pr-add-remainder" data-item="${iIdx}">+ ${__("Tambah sisa ({0} {1})", [remSuggestion.label_count, escape(remSuggestion.uom)])}</button>`
											: `<button type="button" class="pqr-pill-btn pr-add-plan" data-item="${iIdx}">+ ${__("Tambah kemasan lain")}</button>`
									}
								</div>`
								: ""
						}
					</div>
					${existingHtml}
				</div>`;
			})
			.join("");

		wrapper.html(`
			<div class="text-muted small mb-3">
				${__("Pilih kemasan fisik yang datang (bebas pilih UOM apa saja). Untuk <strong>Kemasan Induk (Mother)</strong>, hanya stiker luar yang dicetak sekarang — label isi dicetak nanti saat dibuka.")}
			</div>
			${cards}
		`);

		syncPrimaryButton();

		wrapper.find(".pr-item-include").on("change", function () {
			const item = itemStates[Number(this.dataset.item)];
			item.include = this.checked;
			if (item.include && !item.plans.length) item.plans.push(guessDefaultPlan(item));
			render();
		});

		wrapper.find(".pr-item-exp").on("change input", function () {
			itemStates[Number(this.dataset.item)].expiry_date = this.value;
		});

		wrapper.find(".pr-add-remainder").on("click", function () {
			const item = itemStates[Number(this.dataset.item)];
			const planned = item.plans.reduce((s, p) => s + planStock(p), 0);
			const rem = Math.max(0, item.remaining_stock_qty - planned);
			item.plans.push(suggestRemainderPlan(item, rem));
			render();
		});

		wrapper.find(".pr-add-plan").on("click", function () {
			const item = itemStates[Number(this.dataset.item)];
			const unitUom = item.default_inventory_uom || item.stock_uom;
			item.plans.push({
				label_type: "Unit",
				uom: unitUom,
				child_uom: item.stock_uom,
				child_qty: 1,
				child_conversion_factor: 1,
				conversion_factor: findUomFactor(item, unitUom) || 1,
				label_count: 1,
				showAdvanced: false,
			});
			render();
		});

		wrapper.find(".pqr-plan-box").each(function () {
			const iIdx = Number(this.dataset.item);
			const pIdx = Number(this.dataset.plan);
			const item = itemStates[iIdx];
			const plan = item.plans[pIdx];

			$(this).find(".pr-mode-btn").on("click", function () {
				const mode = this.dataset.mode;
				if (plan.label_type === mode) return;
				plan.label_type = mode;
				const desc = sortedItemUomsDesc(item);
				const otherStock = item.plans.reduce((s, p, idx) => (idx === pIdx ? s : s + planStock(p)), 0);
				const rem = Math.max(0, item.remaining_stock_qty - otherStock);

				if (mode === "Mother") {
					const largest = desc[0];
					if (largest && largest.conversion_factor > 1) plan.uom = largest.uom;
					const outerCf = findUomFactor(item, plan.uom);
					const inner = pickInnerUom(item, plan.uom, outerCf);
					plan.child_uom = inner.uom;
					plan.child_conversion_factor = inner.conversion_factor;
					plan.child_qty = outerCf && outerCf > inner.conversion_factor
						? Math.max(1, Math.round(outerCf / inner.conversion_factor))
						: 1;
					plan.conversion_factor = plan.child_qty * plan.child_conversion_factor;
					plan.label_count = Math.max(1, Math.floor((rem + 1e-6) / plan.conversion_factor) || 1);
				} else {
					const unitUom = item.default_inventory_uom || item.po_uom || item.stock_uom;
					plan.uom = unitUom;
					plan.conversion_factor = findUomFactor(item, unitUom) || 1;
					plan.label_count = Math.max(1, Math.floor((rem + 1e-6) / plan.conversion_factor) || 1);
				}
				render();
			});

			$(this).find(".pr-plan-uom").on("change", function () {
				plan.uom = this.value;
				const cf = findUomFactor(item, plan.uom);
				if (plan.label_type === "Mother") {
					if (cf && cf > (plan.child_conversion_factor || 1)) {
						plan.child_qty = Math.max(1, Math.round(cf / (plan.child_conversion_factor || 1)));
					}
					plan.conversion_factor = plan.child_qty * plan.child_conversion_factor;
				} else {
					if (cf !== null) {
						plan.conversion_factor = cf;
					} else {
						// Master UOM not configured on Item: let operator enter its stock conversion directly.
						plan.showAdvanced = true;
					}
				}
				render();
			});

			$(this).find(".pr-child-uom").on("change", function () {
				plan.child_uom = this.value;
				const innerCf = findUomFactor(item, plan.child_uom);
				if (innerCf !== null) {
					plan.child_conversion_factor = innerCf;
					const outerCf = findUomFactor(item, plan.uom);
					if (outerCf && outerCf > innerCf) {
						plan.child_qty = Math.max(1, Math.round(outerCf / innerCf));
					}
				} else {
					plan.showAdvanced = true;
				}
				plan.conversion_factor = plan.child_qty * plan.child_conversion_factor;
				render();
			});

			$(this).find(".pr-count-dec").on("click", () => {
				if (plan.label_count > 1) {
					plan.label_count -= 1;
					render();
				}
			});
			$(this).find(".pr-count-inc").on("click", () => {
				plan.label_count += 1;
				render();
			});
			$(this).find(".pr-plan-count").on("change", function () {
				plan.label_count = Math.max(1, Math.round(Number(this.value) || 1));
				render();
			});
			$(this).find(".pr-child-qty").on("change", function () {
				plan.child_qty = Math.max(1, Math.round(Number(this.value) || 1));
				plan.conversion_factor = plan.child_qty * plan.child_conversion_factor;
				render();
			});
			$(this).find(".pr-child-cf").on("change", function () {
				plan.child_conversion_factor = Math.max(0.0001, Number(this.value) || 1);
				plan.conversion_factor = plan.child_qty * plan.child_conversion_factor;
				render();
			});
			$(this).find(".pr-unit-cf").on("change", function () {
				plan.conversion_factor = Math.max(0.0001, Number(this.value) || 1);
				render();
			});
			$(this).find(".pr-toggle-adv").on("click", () => {
				plan.showAdvanced = !plan.showAdvanced;
				render();
			});
			$(this).find(".pr-remove-plan").on("click", () => {
				item.plans.splice(pIdx, 1);
				render();
			});
		});

		wrapper.find(".pr-open-mother").on("click", function () {
			const name = this.dataset.name;
			window.product_qr_printer.openMotherUnpackDialog(name, {
				onUnpacked: () => {
					dialog.hide();
					open_pr_label_dialog(frm);
				},
			});
		});

		wrapper.find(".pr-reprint-existing").on("click", async function () {
			const iIdx = Number(this.dataset.item);
			const names = wrapper
				.find(`.pr-existing-check[data-item="${iIdx}"]:checked`)
				.map((_, el) => el.dataset.name)
				.get();
			if (!names.length) {
				frappe.msgprint(__("Pilih minimal satu label untuk dicetak ulang."));
				return;
			}
			const btn = $(this);
			btn.prop("disabled", true);
			try {
				const res = await frappe.call({
					method: "product_qr.pr_labels.labels.reprint_labels",
					args: { serial_names: names },
				});
				await window.product_qr_printer.printLabels(res.message);
			} finally {
				btn.prop("disabled", false);
			}
		});
	}

	render();
	dialog.show();
}
