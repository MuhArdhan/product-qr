frappe.listview_settings["Product QR Serial"] = {
	add_fields: ["label_type", "status", "uom", "child_uom", "child_qty", "remaining_child_qty"],
	get_indicator(doc) {
		if (doc.label_type === "Mother") {
			if (doc.status === "Sealed") {
				return [__("Utuh · {0} {1}", [doc.remaining_child_qty, doc.child_uom || ""]), "blue", "status,=,Sealed"];
			}
			if (doc.status === "Partial") {
				return [
					__("Sisa {0}/{1} {2}", [doc.remaining_child_qty, doc.child_qty, doc.child_uom || ""]),
					"orange",
					"status,=,Partial",
				];
			}
			return [__("Parent Habis"), "gray", "status,=,Empty"];
		}
		return [doc.uom ? __("Barcode Item ({0})", [doc.uom]) : __("Barcode Item"), "green", "status,=,Active"];
	},
	onload(listview) {
		function withPrinter(callback) {
			const v = "20261214-2";
			if (window.product_qr_printer && window.product_qr_printer.version === v) {
				callback(window.product_qr_printer);
				return;
			}
			frappe.require(`/assets/product_qr/js/pr_label_printer.js?v=${v}`, () => {
				if (window.product_qr_printer) callback(window.product_qr_printer);
			});
		}

		if (frappe.model.can_read("Product QR Serial")) {
			listview.page
				.add_inner_button(__("Buka Barcode Parent"), () => {
					withPrinter((printer) =>
						printer.openMotherUnpackDialog("", {
							onUnpacked: () => listview.refresh(),
						})
					);
				})
				.addClass("btn-primary");

			listview.page.add_inner_button(
				__("Atur Printer Komputer Ini"),
				() => withPrinter((printer) => printer.openPrinterSettingsDialog()),
				__("Pengaturan")
			);
			if (frappe.model.can_read("Product QR Settings")) {
				listview.page.add_inner_button(
					__("Layout & Ukuran Label"),
					() => frappe.set_route("Form", "Product QR Settings"),
					__("Pengaturan")
				);
			}
		}

		if (!frappe.model.can_create("Product QR Serial")) return;

		listview.page.add_inner_button(__("Buat Barcode Parent"), () => {
			let itemUomMap = {};
			const dialog = new frappe.ui.Dialog({
				title: __("Buat Barcode Parent Manual"),
				fields: [
					{
						fieldname: "item_code",
						fieldtype: "Link",
						options: "Item",
						label: __("Barang (Item)"),
						reqd: 1,
						onchange() {
							const item_code = dialog.get_value("item_code");
							if (!item_code) return;
							frappe.call({
								method: "product_qr.pr_labels.labels.get_item_uom_options",
								args: { item_code },
								callback({ message }) {
									if (!message) return;
									itemUomMap = {};
									const uoms = [...(message.available_uoms || [])].sort(
										(a, b) => Number(b.conversion_factor) - Number(a.conversion_factor)
									);
									uoms.forEach((u) => {
										itemUomMap[u.uom] = Number(u.conversion_factor);
									});
									const outer = uoms.length >= 2 && uoms[0].conversion_factor > 1 ? uoms[0] : null;
									const inner =
										uoms.find(
											(u) =>
												u.uom === message.default_inventory_uom &&
												(!outer || u.conversion_factor < outer.conversion_factor)
										) ||
										uoms.find((u) => !outer || u.conversion_factor < outer.conversion_factor) ||
										uoms[uoms.length - 1];
									if (outer && !dialog.get_value("uom")) dialog.set_value("uom", outer.uom);
									if (inner) {
										dialog.set_value("child_uom", inner.uom);
										dialog.set_value("child_conversion_factor", inner.conversion_factor);
										if (outer && outer.conversion_factor > inner.conversion_factor) {
											dialog.set_value(
												"child_qty",
												Math.max(1, Math.round(outer.conversion_factor / inner.conversion_factor))
											);
										}
									}
								},
							});
						},
					},
					{
						fieldname: "batch_no",
						fieldtype: "Link",
						options: "Batch",
						label: __("Batch (opsional)"),
						get_query: () => ({ filters: { item: dialog.get_value("item_code") || "" } }),
					},
					{ fieldtype: "Column Break" },
					{
						fieldname: "uom",
						fieldtype: "Link",
						options: "UOM",
						label: __("Satuan Luar (UOM Parent)"),
						reqd: 1,
						onchange() {
							const outer = itemUomMap[dialog.get_value("uom")];
							const inner = Number(dialog.get_value("child_conversion_factor")) || 1;
							if (outer && inner && outer >= inner) {
								dialog.set_value("child_qty", Math.max(1, Math.round(outer / inner)));
							}
						},
					},
					{
						fieldname: "child_uom",
						fieldtype: "Link",
						options: "UOM",
						label: __("Satuan Isi (Child UOM)"),
						reqd: 1,
						onchange() {
							const inner = itemUomMap[dialog.get_value("child_uom")];
							if (inner) {
								dialog.set_value("child_conversion_factor", inner);
								const outer = itemUomMap[dialog.get_value("uom")];
								if (outer && outer >= inner) {
									dialog.set_value("child_qty", Math.max(1, Math.round(outer / inner)));
								}
							}
						},
					},
					{ fieldtype: "Section Break" },
					{
						fieldname: "child_qty",
						fieldtype: "Int",
						label: __("Jumlah Isi per Barcode Parent"),
						default: 1,
						reqd: 1,
					},
					{
						fieldname: "label_count",
						fieldtype: "Int",
						label: __("Jumlah Barcode Parent"),
						default: 1,
						reqd: 1,
					},
					{ fieldtype: "Column Break" },
					{ fieldname: "expiry_date", fieldtype: "Date", label: __("Tanggal EXP") },
					{ fieldname: "receipt_date", fieldtype: "Date", label: __("Tanggal Terima"), default: frappe.datetime.get_today() },
					{
						fieldname: "advanced_section",
						fieldtype: "Section Break",
						label: __("Konversi Lanjutan (otomatis terisi)"),
						collapsible: 1,
					},
					{
						fieldname: "child_conversion_factor",
						fieldtype: "Float",
						label: __("Isi 1 Satuan Anak dalam Stock UOM"),
						default: 1,
						reqd: 1,
					},
				],
				primary_action_label: __("Buat & Cetak"),
				primary_action: async (values) => {
					const res = await frappe.call({
						method: "product_qr.pr_labels.labels.create_mother_labels",
						args: values,
					});
					dialog.hide();
					listview.refresh();
					withPrinter((printer) => printer.printLabels(res.message));
				},
			});
			dialog.show();
		});

		listview.page.add_inner_button(__("Buat Barcode Item"), () => {
			const dialog = new frappe.ui.Dialog({
				title: __("Buat Barcode Item"),
				fields: [
					{ fieldname: "item_code", fieldtype: "Link", options: "Item", label: __("Barang (Item)"), reqd: 1 },
					{
						fieldname: "batch_no",
						fieldtype: "Link",
						options: "Batch",
						label: __("Batch (opsional)"),
						get_query: () => ({ filters: { item: dialog.get_value("item_code") || "" } }),
					},
					{ fieldname: "quantity", fieldtype: "Int", label: __("Jumlah Label"), default: 1, reqd: 1 },
				],
				primary_action_label: __("Buat & Cetak"),
				primary_action: async (values) => {
					const created = await frappe.call({
						method: "product_qr.api.create_labels",
						args: values,
					});
					const names = created.message;
					dialog.hide();
					listview.refresh();
					frappe.show_alert(__("{0} label berhasil dibuat", [names.length]));
					withPrinter(async (printer) => {
						const res = await frappe.call({
							method: "product_qr.pr_labels.labels.reprint_labels",
							args: { serial_names: names },
						});
						await printer.printLabels(res.message);
					});
				},
			});
			dialog.show();
		});
	},
};
