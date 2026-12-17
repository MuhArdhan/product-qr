"""Tests for Pick List Barcode Item (Unit) label issuance in product_qr."""

import frappe
from frappe.tests.utils import FrappeTestCase

from product_qr.pr_labels import labels as pr_labels


class TestPickListUnitLabels(FrappeTestCase):
	def setUp(self):
		super().setUp()
		self.company = (
			frappe.db.get_value("Company", {"name": "PT. JUARA ROTI INDONESIA"}, "name")
			or frappe.db.get_value("Company", {}, "name")
		)
		self.warehouse = frappe.db.get_value(
			"Warehouse", {"company": self.company, "is_group": 0, "disabled": 0}, "name"
		)
		self.created = []

	def tearDown(self):
		for dt, name in reversed(self.created):
			if frappe.db.exists(dt, name):
				frappe.delete_doc(dt, name, force=1, ignore_permissions=True)
		super().tearDown()

	def _make_item(self, code):
		if frappe.db.exists("Item", code):
			return frappe.get_doc("Item", code)
		ig = frappe.db.get_value("Item Group", {"is_group": 0}, "name") or "All Item Groups"
		uom = frappe.db.get_value("UOM", {"name": "Pack"}, "name") or "Nos"
		item = frappe.get_doc(
			{
				"doctype": "Item",
				"item_code": code,
				"item_name": f"Test PL Label {code}",
				"item_group": ig,
				"stock_uom": uom,
				"is_stock_item": 1,
				"has_batch_no": 0,
			}
		).insert(ignore_permissions=True)
		self.created.append(("Item", item.name))
		return item

	def test_get_and_issue_pick_list_unit_labels_and_reprint(self):
		item = self._make_item("_TEST-PL-LBL-1")
		pl = frappe.get_doc(
			{
				"doctype": "Pick List",
				"company": self.company,
				"purpose": "Delivery",
				"pick_manually": 1,
				"locations": [
					{
						"item_code": item.name,
						"warehouse": self.warehouse,
						"qty": 3,
						"stock_qty": 3,
						"uom": item.stock_uom,
						"stock_uom": item.stock_uom,
						"conversion_factor": 1,
					}
				],
			}
		).insert(ignore_permissions=True)
		self.created.append(("Pick List", pl.name))

		data = pr_labels.get_pick_list_label_data(pl.name)
		self.assertEqual(data["pick_list"], pl.name)
		self.assertEqual(len(data["rows"]), 1)
		self.assertEqual(data["rows"][0]["default_label_count"], 3)
		self.assertEqual(data["issued_count"], 0)
		self.assertTrue(data["can_create"])

		row_name = data["rows"][0]["row_name"]
		issued = pr_labels.issue_pick_list_unit_labels(
			pl.name,
			[{"row_name": row_name, "label_count": 2}],
		)
		self.assertEqual(issued["label_count"], 2)
		self.assertEqual(len(issued["labels"]), 2)
		for lbl in issued["labels"]:
			self.created.append(("Product QR Serial", lbl["name"]))
			self.assertEqual(lbl["label_type"], "Unit")
			self.assertEqual(lbl["sku"], item.name)
			self.assertTrue(lbl["qr_value"].startswith(f"{item.name}-NOBATCH-S"))

		after = pr_labels.get_pick_list_label_data(pl.name)
		self.assertEqual(after["issued_count"], 2)
		self.assertEqual(after["rows"][0]["issued_count"], 2)
		self.assertEqual(len(after["issued_serial_names"]), 2)

		reprinted = pr_labels.reprint_labels(after["issued_serial_names"])
		self.assertEqual(reprinted["label_count"], 2)

		# Rejects invalid row_name and >500 cap
		with self.assertRaises(frappe.ValidationError):
			pr_labels.issue_pick_list_unit_labels(pl.name, [{"row_name": "NO-SUCH-ROW", "label_count": 1}])
		with self.assertRaises(frappe.ValidationError):
			pr_labels.issue_pick_list_unit_labels(pl.name, [{"row_name": row_name, "label_count": 501}])

	def test_get_and_save_label_layout_settings(self):
		initial = pr_labels.get_label_layout_settings()
		self.assertTrue(initial["available"])
		self.assertTrue(initial["can_read"])
		self.assertTrue(initial["can_write"])
		orig_unit = dict(initial["layouts"]["unit"])
		try:
			updated = pr_labels.save_label_layout_settings({"unit": {**orig_unit, "footer": "TES-GUDANG"}})
			self.assertEqual(updated["layouts"]["unit"]["footer"], "TES-GUDANG")
		finally:
			pr_labels.save_label_layout_settings({"unit": orig_unit})
