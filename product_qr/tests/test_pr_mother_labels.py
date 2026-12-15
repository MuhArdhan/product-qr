"""End-to-end tests for Purchase Receipt Mother/Unit labels and partial unpack."""

import base64
from unittest import TestCase

import frappe
from cryptography import x509
from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.asymmetric import padding

from product_qr.api import find_serial
from product_qr.pr_labels import labels as pr_labels
from product_qr.pr_labels import qz_signing as pr_qz


class TestPRMotherPartialUnpack(TestCase):
	PREFIX = "TESTPQRMOTHER"

	def setUp(self):
		self.created = []
		self.uom_pcs = self._ensure_uom("Pcs")
		self.uom_slop = self._ensure_uom("Slop")
		self.uom_ctn = self._ensure_uom("Ctn")

		self.company = frappe.db.get_value("Company", {}, "name")
		self.warehouse = frappe.db.get_value(
			"Warehouse", {"company": self.company, "is_group": 0, "disabled": 0}, "name"
		)
		self.supplier = frappe.db.get_value("Supplier", {"disabled": 0}, "name")
		self.item_group = frappe.db.get_value("Item Group", {"is_group": 0}, "name") or "All Item Groups"

		self.item_code = f"{self.PREFIX}-ITEM-{frappe.generate_hash(length=6).upper()}"
		item = frappe.get_doc(
			{
				"doctype": "Item",
				"item_code": self.item_code,
				"item_name": "Dough Test Mother Item",
				"item_group": self.item_group,
				"stock_uom": "Pcs",
				"is_stock_item": 1,
				"shelf_life_in_days": 30,
				"uoms": [
					{"uom": "Slop", "conversion_factor": 10},
					{"uom": "Ctn", "conversion_factor": 100},
				],
			}
		).insert(ignore_permissions=True)
		self.item_code = item.name
		self.created.append(("Item", item.name))

		pr = frappe.get_doc(
			{
				"doctype": "Purchase Receipt",
				"company": self.company,
				"supplier": self.supplier,
				"posting_date": "2026-12-04",
				"set_warehouse": self.warehouse,
				"items": [
					{
						"item_code": self.item_code,
						"qty": 230,
						"uom": "Pcs",
						"stock_uom": "Pcs",
						"conversion_factor": 1,
						"rate": 1000,
						"warehouse": self.warehouse,
					}
				],
			}
		)
		pr.insert(ignore_permissions=True)
		pr.submit()
		self.pr = pr
		self.pr_row = pr.items[0]

	def tearDown(self):
		serial_names = frappe.get_all(
			"Product QR Serial", filters={"item_code": self.item_code}, pluck="name", limit_page_length=0
		)
		if serial_names and frappe.db.table_exists("Purchase Receipt QR Label"):
			frappe.db.delete("Purchase Receipt QR Label", {"product_qr_serial": ("in", serial_names)})
		if serial_names:
			frappe.db.delete("Product QR Serial", {"name": ("in", serial_names)})
		if getattr(self, "pr", None) and frappe.db.exists("Purchase Receipt", self.pr.name):
			pr = frappe.get_doc("Purchase Receipt", self.pr.name)
			if pr.docstatus == 1:
				pr.flags.ignore_permissions = True
				pr.cancel()
			frappe.delete_doc("Purchase Receipt", pr.name, force=1, ignore_permissions=True)
		for doctype, name in reversed(self.created):
			if frappe.db.exists(doctype, name):
				frappe.delete_doc(doctype, name, force=1, ignore_permissions=True)
		frappe.db.commit()

	def _ensure_uom(self, uom_name):
		existing = frappe.db.get_value("UOM", uom_name, "name")
		if existing:
			return existing
		return frappe.get_doc({"doctype": "UOM", "uom_name": uom_name}).insert(ignore_permissions=True).name

	def test_mixed_mother_and_unit_issuance_and_partial_unpack(self):
		# 1. Inspect PR label data: PO/PR is 230 Pcs, available UOMs include Pcs, Slop, Ctn
		initial = pr_labels.get_purchase_receipt_label_data(self.pr.name)
		self.assertEqual(len(initial["items"]), 1)
		row_info = initial["items"][0]
		self.assertEqual(row_info["po_uom"], self.uom_pcs)
		self.assertEqual(row_info["stock_qty"], 230.0)
		self.assertEqual(row_info["remaining_stock_qty"], 230.0)
		self.assertEqual({u["uom"] for u in row_info["available_uoms"]}, {self.uom_pcs, self.uom_slop, self.uom_ctn})

		# 2. Reject over-allocation (3 Ctn = 300 Pcs > 230 Pcs) with zero writes
		with self.assertRaises(frappe.ValidationError):
			pr_labels.issue_purchase_receipt_labels(
				self.pr.name,
				[
					{
						"row": self.pr_row.name,
						"label_type": "Mother",
						"label_count": 3,
						"uom": "Ctn",
						"child_uom": "Slop",
						"child_qty": 10,
						"child_conversion_factor": 10,
						"expiry_date": "2027-01-03",
					}
				],
			)
		self.assertEqual(frappe.db.count("Product QR Serial", {"item_code": self.item_code}), 0)

		# 3. Issue mixed packaging: 2 Mother Ctn (10 Slop @ 10 Pcs = 200 Pcs) + 3 Unit Slop (@ 10 Pcs = 30 Pcs)
		issued = pr_labels.issue_purchase_receipt_labels(
			self.pr.name,
			[
				{
					"row": self.pr_row.name,
					"label_type": "Mother",
					"label_count": 2,
					"uom": "Ctn",
					"child_uom": "Slop",
					"child_qty": 10,
					"child_conversion_factor": 10,
					"expiry_date": "2027-01-03",
				},
				{
					"row": self.pr_row.name,
					"label_type": "Unit",
					"label_count": 3,
					"uom": "Slop",
					"conversion_factor": 10,
					"expiry_date": "2027-01-03",
				},
			],
		)
		# Only 5 labels printed on arrival (2 Mother + 3 Unit Slop — no child labels yet!)
		self.assertEqual(issued["label_count"], 5)
		mothers = [lbl for lbl in issued["labels"] if lbl["label_type"] == "Mother"]
		units = [lbl for lbl in issued["labels"] if lbl["label_type"] == "Unit"]
		self.assertEqual(len(mothers), 2)
		self.assertEqual(len(units), 3)
		self.assertTrue(all(lbl["qr_svg_base64"] for lbl in issued["labels"]))

		mother = mothers[0]
		self.assertEqual(mother["status"], "Sealed")
		self.assertEqual(mother["uom"].lower(), "ctn")
		self.assertEqual(mother["conversion_factor"], 100.0)
		self.assertEqual(mother["child_uom"].lower(), "slop")
		self.assertEqual(mother["child_qty"], 10)
		self.assertEqual(mother["remaining_child_qty"], 10)

		# PR row quota is now fully allocated (230 / 230)
		after_issue = pr_labels.get_purchase_receipt_label_data(self.pr.name)["items"][0]
		self.assertEqual(after_issue["allocated_stock_qty"], 230.0)
		self.assertEqual(after_issue["remaining_stock_qty"], 0.0)

		# 4. Direct status edit on Mother outside unpack API must be blocked
		mother_doc = frappe.get_doc("Product QR Serial", mother["name"])
		mother_doc.issued_child_qty = 1
		mother_doc.remaining_child_qty = 9
		mother_doc.status = "Partial"
		with self.assertRaises(frappe.ValidationError):
			mother_doc.save(ignore_permissions=True)

		# 5. Partial unpack #1: take out 3 Slop using scanned QR value
		unpack1 = pr_labels.unpack_mother_labels(mother["qr_value"], 3)
		self.assertEqual(unpack1["label_count"], 3)
		self.assertEqual([c["child_number"] for c in unpack1["labels"]], [1, 2, 3])
		self.assertTrue(all(c["uom"].lower() == "slop" and c["conversion_factor"] == 10.0 for c in unpack1["labels"]))
		self.assertTrue(all(c["parent_serial"] == mother["name"] for c in unpack1["labels"]))
		self.assertEqual(unpack1["mother"]["status"], "Partial")
		self.assertEqual(unpack1["mother"]["issued_child_qty"], 3)
		self.assertEqual(unpack1["mother"]["remaining_child_qty"], 7)

		# PR row allocated_stock_qty MUST NOT double-count unpacked children!
		after_unpack = pr_labels.get_purchase_receipt_label_data(self.pr.name)["items"][0]
		self.assertEqual(after_unpack["allocated_stock_qty"], 230.0)
		self.assertEqual(after_unpack["remaining_stock_qty"], 0.0)

		# 6. Partial unpack #2: take out 4 Slop -> remaining 3
		unpack2 = pr_labels.unpack_mother_labels(mother["name"], 4)
		self.assertEqual([c["child_number"] for c in unpack2["labels"]], [4, 5, 6, 7])
		self.assertEqual(unpack2["mother"]["status"], "Partial")
		self.assertEqual(unpack2["mother"]["remaining_child_qty"], 3)

		# 7. Over-unpack (4 > remaining 3) must fail without modifying quota
		with self.assertRaises(frappe.ValidationError):
			pr_labels.unpack_mother_labels(mother["name"], 4)
		self.assertEqual(pr_labels.get_mother_status(mother["name"])["remaining_child_qty"], 3)

		# 8. Final unpack: take remaining 3 -> status Empty
		unpack3 = pr_labels.unpack_mother_labels(mother["name"], 3)
		self.assertEqual([c["child_number"] for c in unpack3["labels"]], [8, 9, 10])
		self.assertEqual(unpack3["mother"]["status"], "Empty")
		self.assertEqual(unpack3["mother"]["issued_child_qty"], 10)
		self.assertEqual(unpack3["mother"]["remaining_child_qty"], 0)

		# Further unpack when Empty must fail
		with self.assertRaises(frappe.ValidationError):
			pr_labels.unpack_mother_labels(mother["name"], 1)

		# 9. Read-only reprint of child #2 returns same QR without creating serials
		before_count = frappe.db.count("Product QR Serial", {"item_code": self.item_code})
		child_2 = unpack1["labels"][1]
		reprinted = pr_labels.reprint_labels([child_2["name"]])
		self.assertEqual(reprinted["label_count"], 1)
		self.assertEqual(reprinted["labels"][0]["qr_value"], child_2["qr_value"])
		self.assertEqual(reprinted["labels"][0]["child_number"], 2)
		self.assertEqual(frappe.db.count("Product QR Serial", {"item_code": self.item_code}), before_count)

		# 10. find_serial exposes full Mother & Child metadata for future scanner integration
		mother_scan = find_serial(mother["qr_value"])
		self.assertEqual(mother_scan["label_type"], "Mother")
		self.assertEqual(mother_scan["status"], "Empty")
		self.assertEqual(mother_scan["uom"].lower(), "ctn")
		self.assertEqual(mother_scan["child_uom"].lower(), "slop")
		self.assertEqual(mother_scan["remaining_child_qty"], 0)

		child_scan = find_serial(child_2["qr_value"])
		self.assertEqual(child_scan["label_type"], "Unit")
		self.assertEqual(child_scan["status"], "Active")
		self.assertEqual(child_scan["uom"].lower(), "slop")
		self.assertEqual(child_scan["conversion_factor"], 10.0)
		self.assertEqual(child_scan["parent_serial"], mother["name"])
		self.assertEqual(child_scan["child_number"], 2)

	def test_standalone_mother_and_qz_signing(self):
		res = pr_labels.create_mother_labels(
			item_code=self.item_code,
			uom="Ctn",
			child_uom="Slop",
			child_qty=5,
			child_conversion_factor=10,
			label_count=1,
			receipt_date="2026-12-04",
			expiry_date="2027-01-03",
		)
		self.assertEqual(res["label_count"], 1)
		mother = res["labels"][0]
		self.assertEqual(mother["conversion_factor"], 50.0)
		self.assertEqual(mother["status"], "Sealed")

		# Verify QZ signing uses matching certificate/key
		cert_pem = pr_qz.certificate()
		digest = "a" * 64
		sig_b64 = pr_qz.sign(digest)
		cert = x509.load_pem_x509_certificate(cert_pem.encode("ascii"))
		cert.public_key().verify(
			base64.b64decode(sig_b64),
			digest.encode("utf-8"),
			padding.PKCS1v15(),
			hashes.SHA512(),
		)

	def test_layout_settings_defaults_and_synthetic_test_payloads(self):
		layouts = pr_labels.get_label_layouts()
		self.assertEqual(layouts["unit"]["width_mm"], 50.0)
		self.assertEqual(layouts["unit"]["height_mm"], 20.0)
		self.assertEqual(layouts["unit"]["columns"], 2)
		self.assertEqual(layouts["mother"]["width_mm"], 60.0)
		self.assertEqual(layouts["mother"]["height_mm"], 40.0)
		self.assertEqual(layouts["mother"]["columns"], 1)

		before_serials = frappe.db.count("Product QR Serial")
		unit_test = pr_labels.get_test_label_payload("Unit")
		mother_test = pr_labels.get_test_label_payload("Mother")
		self.assertEqual(unit_test["label_count"], 2)
		self.assertEqual(mother_test["label_count"], 1)
		self.assertEqual(mother_test["labels"][0]["label_type"], "Mother")
		self.assertTrue(mother_test["labels"][0]["qr_svg_base64"])
		# TEST payloads must never allocate real Product QR Serial records
		self.assertEqual(frappe.db.count("Product QR Serial"), before_serials)

	def test_item_barcode_label_payload(self):
		item = frappe.get_doc("Item", self.item_code)
		code = f"BC-{self.item_code}"
		item.append("barcodes", {"barcode": code, "uom": self.uom_slop})
		item.save(ignore_permissions=True)

		before_serials = frappe.db.count("Product QR Serial")
		res = pr_labels.get_item_barcode_label_payload(self.item_code, code, qty=3)
		self.assertEqual(res["source"], "Item Barcode")
		self.assertEqual(res["label_count"], 3)
		self.assertEqual(len(res["labels"]), 3)
		self.assertTrue(all(lbl["qr_value"] == code and lbl["is_static_barcode"] for lbl in res["labels"]))
		self.assertTrue(all(lbl["qr_svg_base64"] for lbl in res["labels"]))
		self.assertEqual(res["labels"][0]["uom"], self.uom_slop)
		# Static barcode printing must not create Product QR Serial rows
		self.assertEqual(frappe.db.count("Product QR Serial"), before_serials)

		# Reject unregistered barcode
		with self.assertRaises(frappe.ValidationError):
			pr_labels.get_item_barcode_label_payload(self.item_code, "NOT-IN-ITEM-BARCODES", qty=1)

	def test_purchase_receipt_item_barcode_mode_and_optional_expiry(self):
		item = frappe.get_doc("Item", self.item_code)
		code_pcs = f"BC-PCS-{self.item_code}"
		code_slop = f"BC-SLOP-{self.item_code}"
		item.append("barcodes", {"barcode": code_pcs, "uom": self.uom_pcs})
		item.append("barcodes", {"barcode": code_slop, "uom": self.uom_slop})
		item.save(ignore_permissions=True)

		# PR label data must expose all Item Barcodes entries
		data = pr_labels.get_purchase_receipt_label_data(self.pr.name)
		row_info = data["items"][0]
		self.assertEqual(
			[(b["barcode"], b["uom"]) for b in row_info["barcodes"]],
			[(code_pcs, self.uom_pcs), (code_slop, self.uom_slop)],
		)

		# Issue static Item Barcode labels from PR: 0 Product QR Serial rows created & quota unchanged
		before_serials = frappe.db.count("Product QR Serial", {"item_code": self.item_code})
		res = pr_labels.issue_purchase_receipt_labels(
			self.pr.name,
			[
				{
					"row": self.pr_row.name,
					"label_type": "Item Barcode",
					"label_count": 4,
					"barcode": code_slop,
				}
			],
		)
		self.assertEqual(res["label_count"], 4)
		self.assertEqual(len(res["labels"]), 4)
		self.assertTrue(all(lbl["is_static_barcode"] and lbl["qr_value"] == code_slop for lbl in res["labels"]))
		self.assertTrue(all(lbl["uom"] == self.uom_slop and lbl["conversion_factor"] == 10.0 for lbl in res["labels"]))
		self.assertTrue(
			all(
				lbl["receipt_date"] == row_info["receipt_date"]
				and lbl["expiry_date"] == row_info["expiry_date"]
				for lbl in res["labels"]
			)
		)
		self.assertEqual(frappe.db.count("Product QR Serial", {"item_code": self.item_code}), before_serials)
		self.assertEqual(
			pr_labels.get_purchase_receipt_label_data(self.pr.name)["items"][0]["remaining_stock_qty"],
			230.0,
		)

		# Reject barcode not belonging to this PR row's Item
		with self.assertRaises(frappe.ValidationError):
			pr_labels.issue_purchase_receipt_labels(
				self.pr.name,
				[
					{
						"row": self.pr_row.name,
						"label_type": "Item Barcode",
						"label_count": 1,
						"barcode": "UNKNOWN-BC-999",
					}
				],
			)

		# Mixed issuance: Item Barcode + Mother Label without explicit expiry_date (non-food friendly)
		mixed = pr_labels.issue_purchase_receipt_labels(
			self.pr.name,
			[
				{
					"row": self.pr_row.name,
					"label_type": "Item Barcode",
					"label_count": 2,
					"barcode": code_pcs,
				},
				{
					"row": self.pr_row.name,
					"label_type": "Mother",
					"label_count": 1,
					"uom": self.uom_ctn,
					"child_uom": self.uom_slop,
					"child_qty": 10,
					"child_conversion_factor": 10,
				},
			],
		)
		self.assertEqual(mixed["label_count"], 3)
		self.assertEqual(sum(1 for l in mixed["labels"] if l.get("is_static_barcode")), 2)
		self.assertEqual(sum(1 for l in mixed["labels"] if l.get("label_type") == "Mother"), 1)
		self.assertEqual(frappe.db.count("Product QR Serial", {"item_code": self.item_code}), before_serials + 1)

	def test_create_unit_labels_issues_unique_product_qr_serials(self):
		res = pr_labels.create_unit_labels(
			item_code=self.item_code,
			uom=self.uom_slop,
			label_count=3,
			receipt_date="2026-12-15",
			expiry_date="2027-01-14",
		)
		self.assertEqual(res["source"], "Manual Unit")
		self.assertEqual(res["label_count"], 3)
		self.assertEqual(len(res["labels"]), 3)
		qr_values = [lbl["qr_value"] for lbl in res["labels"]]
		self.assertEqual(len(set(qr_values)), 3)
		for lbl in res["labels"]:
			self.assertEqual(lbl["label_type"], "Unit")
			self.assertEqual(lbl["uom"], self.uom_slop)
			self.assertEqual(lbl["conversion_factor"], 10.0)
			self.assertFalse(lbl.get("is_static_barcode"))
			self.assertEqual(lbl["receipt_date"], "2026-12-15")
			self.assertEqual(lbl["expiry_date"], "2027-01-14")
			self.assertIsNotNone(find_serial(lbl["qr_value"]))
