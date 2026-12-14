function with_pqr_printer(callback) {
	const v = "20261214-2";
	if (window.product_qr_printer && window.product_qr_printer.version === v) {
		callback(window.product_qr_printer);
		return;
	}
	frappe.require(`/assets/product_qr/js/pr_label_printer.js?v=${v}`, () => {
		if (window.product_qr_printer) callback(window.product_qr_printer);
	});
}

frappe.ui.form.on("Product QR Serial", {
	setup(frm) {
		frm.set_query("batch_no", () => ({ filters: { item: frm.doc.item_code || "" } }));
	},
	refresh(frm) {
		if (frm.is_new() || !frappe.model.can_read("Product QR Serial")) return;

		if (frm.doc.label_type === "Mother") {
			const statusText = window.product_qr_printer?.statusLabel
				? window.product_qr_printer.statusLabel(frm.doc.status)
				: frm.doc.status;
			const color =
				frm.doc.status === "Sealed" ? "blue" : frm.doc.status === "Partial" ? "orange" : "gray";
			frm.dashboard.set_headline(
				__("Barcode Parent ({0}) · <strong>{1}</strong> · Sisa <strong>{2} dari {3} {4}</strong>", [
					frappe.utils.escape_html(frm.doc.uom || ""),
					frappe.utils.escape_html(statusText || ""),
					frm.doc.remaining_child_qty ?? 0,
					frm.doc.child_qty ?? 0,
					frappe.utils.escape_html(frm.doc.child_uom || ""),
				]),
				color
			);

			if (frm.doc.remaining_child_qty > 0 && frappe.model.can_create("Product QR Serial")) {
				frm.add_custom_button(__("Keluarkan Isi Barcode Parent"), () => {
					with_pqr_printer((printer) =>
						printer.openMotherUnpackDialog(frm.doc.name, {
							onUnpacked: () => frm.reload_doc(),
						})
					);
				}).addClass("btn-primary");
			} else if (frm.doc.issued_child_qty > 0) {
				frm.add_custom_button(__("Riwayat & Cetak Ulang Isi"), () => {
					with_pqr_printer((printer) =>
						printer.openMotherUnpackDialog(frm.doc.name, {
							onUnpacked: () => frm.reload_doc(),
						})
					);
				});
			}
		} else if (frm.doc.parent_serial) {
			frm.dashboard.set_headline(
				__("Label #{0} dari Barcode Parent <a href='/app/product-qr-serial/{1}'><strong>{1}</strong></a>", [
					frm.doc.child_number || 0,
					frappe.utils.escape_html(frm.doc.parent_serial),
				]),
				"green"
			);
		}

		frm.add_custom_button(__("Cetak Ulang Label"), () => {
			with_pqr_printer(async (printer) => {
				const res = await frappe.call({
					method: "product_qr.pr_labels.labels.reprint_labels",
					args: { serial_names: [frm.doc.name] },
				});
				await printer.printLabels(res.message);
			});
		});
	},
});
