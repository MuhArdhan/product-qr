function with_settings_printer(callback) {
	const v = "20261214-2";
	if (window.product_qr_printer && window.product_qr_printer.version === v) {
		callback(window.product_qr_printer);
		return;
	}
	frappe.require(`/assets/product_qr/js/pr_label_printer.js?v=${v}`, () => {
		if (window.product_qr_printer) callback(window.product_qr_printer);
	});
}

function draftLayoutsFromDoc(doc) {
	return {
		unit: {
			width_mm: Number(doc.unit_width_mm) || 50,
			height_mm: Number(doc.unit_height_mm) || 20,
			columns: Number(doc.unit_columns) || 2,
			gap_mm: Number(doc.unit_gap_mm) || 0,
			dpi: Number(doc.unit_dpi) || 203,
			margin_mm: Number(doc.unit_margin_mm) || 0,
			code_format: doc.unit_code_format || "Barcode 1D (Code 128)",
			qr_size_mm: Number(doc.unit_qr_size_mm) || 16,
			qr_x_mm: Number(doc.unit_qr_x_mm) || 0,
			qr_y_mm: Number(doc.unit_qr_y_mm) || 0,
			text_x_mm: Number(doc.unit_text_x_mm) || 0,
			text_y_mm: Number(doc.unit_text_y_mm) || 0,
			product_font_pt: Number(doc.unit_product_font_pt) || 9.22,
			detail_font_pt: Number(doc.unit_detail_font_pt) || 7.45,
			footer: doc.unit_footer || "",
		},
		mother: {
			width_mm: Number(doc.mother_width_mm) || 60,
			height_mm: Number(doc.mother_height_mm) || 40,
			columns: Number(doc.mother_columns) || 1,
			gap_mm: Number(doc.mother_gap_mm) || 0,
			dpi: Number(doc.mother_dpi) || 203,
			margin_mm: Number(doc.mother_margin_mm) || 2,
			qr_size_mm: Number(doc.mother_qr_size_mm) || 22,
			qr_x_mm: Number(doc.mother_qr_x_mm) || 0,
			qr_y_mm: Number(doc.mother_qr_y_mm) || 0,
			text_x_mm: Number(doc.mother_text_x_mm) || 0,
			text_y_mm: Number(doc.mother_text_y_mm) || 0,
			product_font_pt: Number(doc.mother_product_font_pt) || 10.5,
			detail_font_pt: Number(doc.mother_detail_font_pt) || 8,
			footer: doc.mother_footer || "",
		},
	};
}

frappe.ui.form.on("Product QR Settings", {
	refresh(frm) {
		frm.dashboard.set_headline(
			__(
				"Pengaturan ukuran & posisi label disimpan di server untuk semua meja gudang. Pilihan <strong>Printer QZ</strong> diatur terpisah per komputer."
			),
			"blue"
		);

		frm.add_custom_button(__("Atur Printer Komputer Ini"), () => {
			with_settings_printer((printer) => printer.openPrinterSettingsDialog());
		});

		frm.add_custom_button(
			__("TEST Barcode Item"),
			() => {
				with_settings_printer(async (printer) => {
					const res = await frappe.call({
						method: "product_qr.pr_labels.labels.get_test_label_payload",
						args: { kind: "Unit" },
					});
					await printer.printLabels(res.message, { layouts: draftLayoutsFromDoc(frm.doc) });
				});
			},
			__("Cetak TEST")
		);

		frm.add_custom_button(
			__("TEST Barcode Parent"),
			() => {
				with_settings_printer(async (printer) => {
					const res = await frappe.call({
						method: "product_qr.pr_labels.labels.get_test_label_payload",
						args: { kind: "Mother" },
					});
					await printer.printLabels(res.message, { layouts: draftLayoutsFromDoc(frm.doc) });
				});
			},
			__("Cetak TEST")
		);

		if (frm.perm[0]?.write) {
			frm.add_custom_button(__("Pulihkan Default"), () => {
				frappe.confirm(
					__("Kembalikan seluruh pengaturan layout Barcode Item dan Barcode Parent ke nilai awal?"),
					() => {
						frm.set_value({
							unit_width_mm: 50,
							unit_height_mm: 20,
							unit_columns: 2,
							unit_gap_mm: 0,
							unit_dpi: "203",
							unit_margin_mm: 0,
							unit_code_format: "Barcode 1D (Code 128)",
							unit_qr_size_mm: 16,
							unit_qr_x_mm: 0,
							unit_qr_y_mm: 0,
							unit_text_x_mm: 0,
							unit_text_y_mm: 0,
							unit_product_font_pt: 9.22,
							unit_detail_font_pt: 7.45,
							unit_footer: "",
							mother_width_mm: 60,
							mother_height_mm: 40,
							mother_columns: 1,
							mother_gap_mm: 0,
							mother_dpi: "203",
							mother_margin_mm: 2,
							mother_qr_size_mm: 22,
							mother_qr_x_mm: 0,
							mother_qr_y_mm: 0,
							mother_text_x_mm: 0,
							mother_text_y_mm: 0,
							mother_product_font_pt: 10.5,
							mother_detail_font_pt: 8,
							mother_footer: "",
						});
						frappe.show_alert({
							message: __("Default dipulihkan. Klik Save untuk menyimpan."),
							indicator: "blue",
						});
					}
				);
			});
		}
	},
});
