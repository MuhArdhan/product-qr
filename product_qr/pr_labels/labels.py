"""Purchase Receipt manual packaging (Mother/Unit) and partial-unpack label APIs."""

from base64 import b64encode
from datetime import date
from io import BytesIO
import json
import math
import re

import frappe
from frappe import _
from frappe.utils import add_days, cint, flt, getdate, now_datetime
from pyqrcode import create as create_qr

from product_qr.product_qr.doctype.product_qr_serial.product_qr_serial import (
	allow_mother_state_update,
)
from product_qr.product_qr.doctype.product_qr_settings.product_qr_settings import (
	get_normalized_layouts,
)

SERIAL_DOCTYPE = "Product QR Serial"
PR_MAPPING_DOCTYPE = "Purchase Receipt QR Label"
MAX_LABELS = 10000


def _split_dough_name(item_name):
	dough_match = re.search(r"\bdough\b", item_name or "", flags=re.IGNORECASE)
	dough_tail = item_name[dough_match.end() :].strip() if dough_match else ""
	return (
		item_name[: dough_match.end()].strip() if dough_tail else "",
		dough_tail or item_name or "",
	)


def _qr_svg_base64(qr_value):
	stream = BytesIO()
	create_qr(qr_value).svg(stream, scale=4, quiet_zone=0)
	return b64encode(stream.getvalue()).decode("ascii")


def _parse_positive_int(value, label, *, maximum=MAX_LABELS):
	if isinstance(value, bool):
		frappe.throw(_("{0} harus berupa bilangan bulat positif.").format(label))
	raw = str(value if value is not None else "").strip()
	if not re.fullmatch(r"[1-9][0-9]{0,5}", raw):
		frappe.throw(_("{0} harus berupa bilangan bulat positif.").format(label))
	parsed = int(raw)
	if parsed > maximum:
		frappe.throw(_("{0} maksimal {1}.").format(label, maximum))
	return parsed


def _parse_positive_float(value, label):
	if isinstance(value, bool) or value in (None, ""):
		frappe.throw(_("{0} harus lebih dari nol.").format(label))
	try:
		parsed = flt(value)
	except (TypeError, ValueError):
		frappe.throw(_("{0} harus berupa angka yang valid.").format(label))
	if not math.isfinite(parsed) or parsed <= 0:
		frappe.throw(_("{0} harus lebih dari nol.").format(label))
	return flt(parsed, 6)


def _parse_iso_date(value, label, *, required=False):
	if value in (None, ""):
		if required:
			frappe.throw(_("{0} wajib diisi.").format(label))
		return None
	raw = str(value).strip()
	if not re.fullmatch(r"[0-9]{4}-[0-9]{2}-[0-9]{2}", raw):
		frappe.throw(_("{0} harus berformat YYYY-MM-DD.").format(label))
	try:
		return date.fromisoformat(raw).isoformat()
	except ValueError:
		frappe.throw(_("{0} tidak valid.").format(label))


def _item_uoms(item_code, extra_uom=None, extra_factor=None):
	item = frappe.get_cached_doc("Item", item_code)
	uoms = []
	seen = set()

	def add(uom, factor):
		if not uom or uom in seen:
			return
		factor = flt(factor)
		if not math.isfinite(factor) or factor <= 0:
			return
		seen.add(uom)
		uoms.append({"uom": uom, "conversion_factor": flt(factor, 6)})

	add(item.stock_uom, 1.0)
	conversions = list(item.uoms or [])
	if item.variant_of:
		try:
			conversions += list(frappe.get_cached_doc("Item", item.variant_of).uoms or [])
		except frappe.DoesNotExistError:
			pass
	for row in conversions:
		add(row.uom, row.conversion_factor)
	if extra_uom:
		add(extra_uom, extra_factor or 1.0)

	default_uom = (
		item.get("custom_default_inventory_unit_of_measure")
		or item.get("custom_default_uom")
		or item.stock_uom
	)
	barcodes = [
		{
			"barcode": (b.barcode or "").strip(),
			"barcode_type": b.barcode_type or "",
			"uom": b.uom or "",
		}
		for b in (item.barcodes or [])
		if (b.barcode or "").strip()
	]
	return {
		"item_name": item.item_name or item.name,
		"stock_uom": item.stock_uom,
		"shelf_life_in_days": cint(item.shelf_life_in_days),
		"default_inventory_uom": default_uom,
		"available_uoms": uoms,
		"barcodes": barcodes,
	}


def _batch_for_pr_row(row):
	batch_numbers = {row.batch_no} if row.batch_no else set()
	if row.serial_and_batch_bundle:
		batch_numbers.update(
			filter(
				None,
				frappe.get_all(
					"Serial and Batch Entry",
					filters={"parent": row.serial_and_batch_bundle},
					pluck="batch_no",
					limit_page_length=0,
				),
			)
		)
	if len(batch_numbers) > 1:
		frappe.throw(_("Baris {0} memiliki lebih dari satu Batch; label QR memerlukan satu Batch.").format(row.idx))
	batch_no = next(iter(batch_numbers), None)
	if not batch_no:
		return None
	batch = frappe.db.get_value(
		"Batch", batch_no, ["name", "item", "manufacturing_date", "expiry_date"], as_dict=True
	)
	if not batch or batch.item != row.item_code:
		frappe.throw(_("Batch {0} tidak cocok dengan Item pada baris {1}.").format(batch_no, row.idx))
	return batch


def _existing_top_level_serials_for_pr_row(pr_name, row_name):
	fields = [
		"name",
		"item_code",
		"batch_no",
		"serial_no",
		"qr_payload",
		"label_type",
		"status",
		"uom",
		"conversion_factor",
		"child_uom",
		"child_qty",
		"child_conversion_factor",
		"issued_child_qty",
		"remaining_child_qty",
		"parent_serial",
		"child_number",
		"receipt_date",
		"expiry_date",
		"creation",
	]
	direct = frappe.get_all(
		SERIAL_DOCTYPE,
		filters={
			"reference_doctype": "Purchase Receipt",
			"reference_name": pr_name,
			"reference_row": row_name,
			"parent_serial": ("is", "not set"),
		},
		fields=fields,
		order_by="creation asc, name asc",
		limit_page_length=0,
	)
	by_name = {doc.name: doc for doc in direct}
	if frappe.db.exists("DocType", PR_MAPPING_DOCTYPE) and frappe.db.table_exists(PR_MAPPING_DOCTYPE):
		mapped_names = frappe.get_all(
			PR_MAPPING_DOCTYPE,
			filters={"purchase_receipt": pr_name, "purchase_receipt_item": row_name},
			pluck="product_qr_serial",
			order_by="creation asc, name asc",
			limit_page_length=0,
		)
		missing = [name for name in mapped_names if name not in by_name]
		if missing:
			for doc in frappe.get_all(
				SERIAL_DOCTYPE,
				filters={"name": ("in", missing), "parent_serial": ("is", "not set")},
				fields=fields,
				order_by="creation asc, name asc",
				limit_page_length=0,
			):
				by_name[doc.name] = doc
	return sorted(by_name.values(), key=lambda doc: (str(doc.creation or ""), doc.name))


def _serialize_label_for_print(doc, item_meta=None):
	if item_meta is None:
		item = frappe.db.get_value("Item", doc.item_code, ["item_name", "stock_uom"], as_dict=True)
		item_name = item.item_name if item else doc.item_code
		stock_uom = item.stock_uom if item else None
	else:
		item_name = item_meta["item_name"]
		stock_uom = item_meta["stock_uom"]
	prefix, main = _split_dough_name(item_name)
	return {
		"name": doc.name,
		"sku": doc.item_code,
		"item_name": item_name,
		"item_name_prefix": prefix,
		"item_name_main": main,
		"stock_uom": stock_uom,
		"batch_no": doc.batch_no,
		"serial_no": doc.serial_no,
		"qr_value": doc.qr_payload,
		"qr_svg_base64": _qr_svg_base64(doc.qr_payload),
		"label_type": doc.label_type or "Unit",
		"status": doc.status or "Active",
		"uom": doc.uom,
		"conversion_factor": flt(doc.conversion_factor) if doc.conversion_factor else None,
		"child_uom": doc.child_uom,
		"child_qty": cint(doc.child_qty) if doc.label_type == "Mother" else None,
		"child_conversion_factor": flt(doc.child_conversion_factor) if doc.label_type == "Mother" else None,
		"issued_child_qty": cint(doc.issued_child_qty) if doc.label_type == "Mother" else None,
		"remaining_child_qty": cint(doc.remaining_child_qty) if doc.label_type == "Mother" else None,
		"parent_serial": doc.parent_serial,
		"child_number": cint(doc.child_number) if doc.parent_serial else None,
		"receipt_date": str(doc.receipt_date) if doc.receipt_date else None,
		"expiry_date": str(doc.expiry_date) if doc.expiry_date else None,
		"reference_doctype": doc.reference_doctype,
		"reference_name": doc.reference_name,
	}


def _link_pr_mapping_if_exists(pr_name, row_name, serial_name):
	if not pr_name or not row_name or not frappe.db.exists("DocType", PR_MAPPING_DOCTYPE) or not frappe.db.table_exists(PR_MAPPING_DOCTYPE):
		return
	if frappe.db.exists(PR_MAPPING_DOCTYPE, serial_name):
		return
	frappe.get_doc(
		{
			"doctype": PR_MAPPING_DOCTYPE,
			"purchase_receipt": pr_name,
			"purchase_receipt_item": row_name,
			"product_qr_serial": serial_name,
		}
	).insert(ignore_permissions=True)


def _get_submitted_pr(purchase_receipt_name):
	if not purchase_receipt_name:
		frappe.throw(_("Purchase Receipt wajib dipilih untuk mencetak label."))
	pr = frappe.get_doc("Purchase Receipt", purchase_receipt_name)
	pr.check_permission("read")
	if pr.docstatus != 1:
		frappe.throw(_("Submit Purchase Receipt sebelum mencetak label."))
	return pr


def _row_summary(pr, row):
	batch = _batch_for_pr_row(row)
	meta = _item_uoms(row.item_code, extra_uom=row.uom, extra_factor=row.conversion_factor)
	item_name = row.item_name or meta["item_name"]
	prefix, main = _split_dough_name(item_name)
	mfg = (batch.manufacturing_date if batch else None) or getdate(pr.posting_date)
	exp = (batch.expiry_date if batch else None) or (
		add_days(mfg, meta["shelf_life_in_days"]) if meta["shelf_life_in_days"] else None
	)
	stock_qty = flt(row.stock_qty) if flt(row.stock_qty) > 0 else flt(row.qty) * flt(row.conversion_factor or 1)
	if not math.isfinite(stock_qty) or stock_qty <= 0:
		frappe.throw(_("Quantity baris {0} harus lebih dari nol untuk mencetak label.").format(row.idx))

	existing_docs = _existing_top_level_serials_for_pr_row(pr.name, row.name)
	legacy_factor = flt(row.conversion_factor) or 1.0
	allocated_stock_qty = flt(
		sum(flt(doc.conversion_factor) if flt(doc.conversion_factor) > 0 else legacy_factor for doc in existing_docs),
		6,
	)
	remaining_stock_qty = flt(max(0.0, stock_qty - allocated_stock_qty), 6)

	existing_labels = [
		{
			"name": doc.name,
			"serial_no": doc.serial_no,
			"qr_value": doc.qr_payload,
			"label_type": doc.label_type or "Unit",
			"status": doc.status or "Active",
			"uom": doc.uom or row.uom,
			"conversion_factor": flt(doc.conversion_factor) if flt(doc.conversion_factor) > 0 else legacy_factor,
			"child_uom": doc.child_uom,
			"child_qty": cint(doc.child_qty) if doc.label_type == "Mother" else None,
			"issued_child_qty": cint(doc.issued_child_qty) if doc.label_type == "Mother" else None,
			"remaining_child_qty": cint(doc.remaining_child_qty) if doc.label_type == "Mother" else None,
			"expiry_date": str(doc.expiry_date) if doc.expiry_date else (str(exp) if exp else None),
		}
		for doc in existing_docs
	]

	return {
		"row": row.name,
		"idx": row.idx,
		"sku": row.item_code,
		"item_name": item_name,
		"item_name_prefix": prefix,
		"item_name_main": main,
		"batch_no": batch.name if batch else None,
		"receipt_date": str(getdate(pr.posting_date)),
		"expiry_date": str(exp) if exp else None,
		"po_uom": row.uom,
		"po_qty": flt(row.qty),
		"po_conversion_factor": flt(row.conversion_factor) or 1.0,
		"stock_uom": row.stock_uom or meta["stock_uom"],
		"stock_qty": flt(stock_qty, 6),
		"default_inventory_uom": meta["default_inventory_uom"],
		"available_uoms": meta["available_uoms"],
		"barcodes": meta["barcodes"],
		"allocated_stock_qty": allocated_stock_qty,
		"remaining_stock_qty": remaining_stock_qty,
		"existing_labels": existing_labels,
	}


@frappe.whitelist()
def get_item_uom_options(item_code):
	"""Return stock UOM and configured UOM conversions for standalone Desk dialogs."""
	if not frappe.has_permission(SERIAL_DOCTYPE, "read"):
		frappe.throw(_("Tidak ada izin membaca Product QR Serial."), frappe.PermissionError)
	if not item_code or not frappe.db.exists("Item", item_code):
		frappe.throw(_("Item {0} tidak ditemukan.").format(item_code or ""))
	return _item_uoms(item_code)


@frappe.whitelist()
def get_purchase_receipt_label_data(purchase_receipt_name):
	"""Return PR rows, stock quotas, UOM conversions, master UOMs, and already-issued labels."""
	pr = _get_submitted_pr(purchase_receipt_name)
	uom_filters = {"enabled": 1} if frappe.db.has_column("UOM", "enabled") else {}
	all_uoms = frappe.get_all("UOM", filters=uom_filters, pluck="name", order_by="name asc", limit_page_length=0)
	return {
		"purchase_receipt": pr.name,
		"posting_date": str(getdate(pr.posting_date)),
		"all_uoms": all_uoms,
		"items": [_row_summary(pr, row) for row in pr.items],
	}


@frappe.whitelist(methods=["POST"])
def issue_purchase_receipt_labels(purchase_receipt_name, plans):
	"""Issue Item Barcode (static), Mother, and/or Unit labels for submitted PR rows."""
	pr = _get_submitted_pr(purchase_receipt_name)

	if isinstance(plans, str):
		try:
			plans = json.loads(plans)
		except ValueError:
			frappe.throw(_("Daftar rencana kemasan label tidak valid."))
	if not isinstance(plans, list) or not plans:
		frappe.throw(_("Tambahkan minimal satu rencana label untuk dicetak."))

	needs_serial_create = any(
		str((plan or {}).get("label_type") or "Unit").strip() in ("Unit", "Mother")
		for plan in plans
		if isinstance(plan, dict)
	)
	if needs_serial_create and not frappe.has_permission(SERIAL_DOCTYPE, "create"):
		frappe.throw(_("Tidak ada izin membuat Product QR Serial."), frappe.PermissionError)

	# Serialize concurrent issuance for this Purchase Receipt.
	frappe.db.get_value("Purchase Receipt", pr.name, "name", for_update=True)
	row_map = {row.name: row for row in pr.items}
	summaries = {}
	row_planned_stock = {}
	validated_plans = []
	total_labels = 0

	for index, plan in enumerate(plans, start=1):
		if not isinstance(plan, dict) or plan.get("row") not in row_map:
			frappe.throw(_("Rencana label #{0} tidak merujuk baris Purchase Receipt yang valid.").format(index))
		row = row_map[plan["row"]]
		if row.name not in summaries:
			summaries[row.name] = _row_summary(pr, row)
		summary = summaries[row.name]

		label_type = str(plan.get("label_type") or "Unit").strip()
		if label_type not in ("Unit", "Mother", "Item Barcode"):
			frappe.throw(_("Jenis label baris #{0} harus Barcode Item, Unit, atau Parent.").format(index))

		if label_type == "Item Barcode":
			label_count = _parse_positive_int(plan.get("label_count"), _("Jumlah label baris #{0}").format(index), maximum=500)
			barcode_str = str(plan.get("barcode") or "").strip()
			matched = next((b for b in summary["barcodes"] if b["barcode"] == barcode_str), None)
			if not matched:
				frappe.throw(
					_("Barcode {0} pada baris #{1} tidak ditemukan di tabel Barcodes Item {2}.").format(
						barcode_str or "-", index, summary["sku"]
					)
				)
			uom = frappe.db.get_value("UOM", str(plan.get("uom") or matched["uom"] or "").strip(), "name") if (plan.get("uom") or matched["uom"]) else None
			cf = None
			if uom:
				hit = next((u for u in summary["available_uoms"] if u["uom"] == uom), None)
				cf = hit["conversion_factor"] if hit else None
			expiry_date = _parse_iso_date(
				plan.get("expiry_date") if plan.get("expiry_date") not in (None, "") else summary["expiry_date"],
				_("Tanggal EXP baris #{0}").format(index),
				required=False,
			)
			total_labels += label_count
			if total_labels > MAX_LABELS:
				frappe.throw(_("Total jumlah label melebihi batas {0} dalam satu cetakan.").format(MAX_LABELS))
			validated_plans.append(
				{
					"row": row,
					"summary": summary,
					"label_type": "Item Barcode",
					"label_count": label_count,
					"barcode": barcode_str,
					"uom": uom,
					"conversion_factor": cf,
					"expiry_date": expiry_date,
				}
			)
			continue

		label_count = _parse_positive_int(plan.get("label_count"), _("Jumlah label baris #{0}").format(index))
		uom = frappe.db.get_value("UOM", str(plan.get("uom") or "").strip(), "name")
		if not uom:
			frappe.throw(_("UOM label baris #{0} tidak valid.").format(index))

		expiry_date = _parse_iso_date(
			plan.get("expiry_date") if plan.get("expiry_date") not in (None, "") else summary["expiry_date"],
			_("Tanggal EXP baris #{0}").format(index),
			required=False,
		)

		if label_type == "Mother":
			child_uom = frappe.db.get_value("UOM", str(plan.get("child_uom") or "").strip(), "name")
			if not child_uom:
				frappe.throw(_("UOM Anak baris #{0} tidak valid.").format(index))
			child_qty = _parse_positive_int(plan.get("child_qty"), _("Isi per Barcode Parent baris #{0}").format(index))
			child_cf = _parse_positive_float(
				plan.get("child_conversion_factor"), _("Qty stock per anak baris #{0}").format(index)
			)
			conversion_factor = flt(child_qty * child_cf, 6)
		else:
			child_uom = None
			child_qty = 0
			child_cf = 0.0
			conversion_factor = _parse_positive_float(
				plan.get("conversion_factor"), _("Qty stock per label baris #{0}").format(index)
			)

		consumed = flt(label_count * conversion_factor, 6)
		row_planned_stock[row.name] = flt(row_planned_stock.get(row.name, 0.0) + consumed, 6)
		if row_planned_stock[row.name] > summary["remaining_stock_qty"] + 1e-4:
			frappe.throw(
				_(
					"Total alokasi baris {0} ({1} {2}) melebihi sisa quantity penerimaan ({3} {2})."
				).format(
					row.idx,
					row_planned_stock[row.name],
					summary["stock_uom"],
					summary["remaining_stock_qty"],
				)
			)

		total_labels += label_count
		if total_labels > MAX_LABELS:
			frappe.throw(_("Total jumlah label melebihi batas {0} dalam satu cetakan.").format(MAX_LABELS))

		validated_plans.append(
			{
				"row": row,
				"summary": summary,
				"label_type": label_type,
				"label_count": label_count,
				"uom": uom,
				"conversion_factor": conversion_factor,
				"child_uom": child_uom,
				"child_qty": child_qty,
				"child_conversion_factor": child_cf,
				"expiry_date": expiry_date,
			}
		)

	issued_labels = []
	for plan in validated_plans:
		summary = plan["summary"]
		if plan["label_type"] == "Item Barcode":
			svg_b64 = _qr_svg_base64(plan["barcode"])
			base_label = {
				"name": summary["sku"],
				"sku": summary["sku"],
				"item_name": summary["item_name"],
				"item_name_prefix": summary["item_name_prefix"],
				"item_name_main": summary["item_name_main"],
				"stock_uom": summary["stock_uom"],
				"batch_no": summary["batch_no"],
				"serial_no": plan["barcode"],
				"qr_value": plan["barcode"],
				"qr_svg_base64": svg_b64,
				"label_type": "Unit",
				"status": "Active",
				"uom": plan["uom"],
				"conversion_factor": plan["conversion_factor"],
				"is_static_barcode": True,
				"receipt_date": summary["receipt_date"],
				"expiry_date": plan["expiry_date"],
			}
			for _idx in range(plan["label_count"]):
				issued_labels.append(dict(base_label))
			continue

		item_meta = {"item_name": summary["item_name"], "stock_uom": summary["stock_uom"]}
		for _idx in range(plan["label_count"]):
			doc = frappe.get_doc(
				{
					"doctype": SERIAL_DOCTYPE,
					"item_code": summary["sku"],
					"batch_no": summary["batch_no"],
					"label_type": plan["label_type"],
					"uom": plan["uom"],
					"conversion_factor": plan["conversion_factor"],
					"child_uom": plan["child_uom"],
					"child_qty": plan["child_qty"],
					"child_conversion_factor": plan["child_conversion_factor"],
					"reference_doctype": "Purchase Receipt",
					"reference_name": pr.name,
					"reference_row": summary["row"],
					"receipt_date": summary["receipt_date"],
					"expiry_date": plan["expiry_date"],
				}
			).insert()
			_link_pr_mapping_if_exists(pr.name, summary["row"], doc.name)
			issued_labels.append(_serialize_label_for_print(doc, item_meta=item_meta))

	return {
		"source": "Purchase Receipt",
		"purchase_receipt": pr.name,
		"label_count": len(issued_labels),
		"layouts": get_normalized_layouts(),
		"labels": issued_labels,
	}


@frappe.whitelist(methods=["POST"])
def create_mother_labels(
	item_code,
	uom,
	child_uom,
	child_qty,
	child_conversion_factor,
	label_count=1,
	batch_no=None,
	receipt_date=None,
	expiry_date=None,
):
	"""Create standalone Mother Product QR Serials directly from Product QR Serial desk view."""
	if not frappe.has_permission(SERIAL_DOCTYPE, "create"):
		frappe.throw(_("Tidak ada izin membuat Product QR Serial."), frappe.PermissionError)
	if not item_code or not frappe.db.exists("Item", item_code):
		frappe.throw(_("Item {0} tidak ditemukan.").format(item_code or ""))
	if batch_no and frappe.db.get_value("Batch", batch_no, "item") != item_code:
		frappe.throw(_("Batch {0} tidak cocok dengan Item {1}.").format(batch_no, item_code))

	label_count = _parse_positive_int(label_count, _("Jumlah Barcode Parent"), maximum=500)
	child_qty = _parse_positive_int(child_qty, _("Isi per Barcode Parent"))
	child_cf = _parse_positive_float(child_conversion_factor, _("Qty stock per anak"))
	uom = frappe.db.get_value("UOM", str(uom or "").strip(), "name")
	if not uom:
		frappe.throw(_("UOM Barcode Parent tidak valid."))
	child_uom = frappe.db.get_value("UOM", str(child_uom or "").strip(), "name")
	if not child_uom:
		frappe.throw(_("UOM Anak tidak valid."))

	receipt_iso = _parse_iso_date(receipt_date, _("Tanggal Terima"), required=False)
	expiry_iso = _parse_iso_date(expiry_date, _("Tanggal EXP"), required=False)
	conversion_factor = flt(child_qty * child_cf, 6)
	item_meta = _item_uoms(item_code)

	labels = []
	for _idx in range(label_count):
		doc = frappe.get_doc(
			{
				"doctype": SERIAL_DOCTYPE,
				"item_code": item_code,
				"batch_no": batch_no or None,
				"label_type": "Mother",
				"uom": uom,
				"conversion_factor": conversion_factor,
				"child_uom": child_uom,
				"child_qty": child_qty,
				"child_conversion_factor": child_cf,
				"receipt_date": receipt_iso,
				"expiry_date": expiry_iso,
			}
		).insert()
		labels.append(_serialize_label_for_print(doc, item_meta=item_meta))

	return {
		"source": "Manual Mother",
		"label_count": len(labels),
		"layouts": get_normalized_layouts(),
		"labels": labels,
	}


@frappe.whitelist(methods=["POST"])
def create_unit_labels(
	item_code,
	uom=None,
	conversion_factor=None,
	label_count=1,
	batch_no=None,
	receipt_date=None,
	expiry_date=None,
):
	"""Create standalone serialized Unit (Barcode Item) Product QR Serials directly from Item form."""
	if not frappe.has_permission(SERIAL_DOCTYPE, "create"):
		frappe.throw(_("Tidak ada izin membuat Product QR Serial."), frappe.PermissionError)
	if not item_code or not frappe.db.exists("Item", item_code):
		frappe.throw(_("Item {0} tidak ditemukan.").format(item_code or ""))
	if batch_no and frappe.db.get_value("Batch", batch_no, "item") != item_code:
		frappe.throw(_("Batch {0} tidak cocok dengan Item {1}.").format(batch_no, item_code))

	label_count = _parse_positive_int(label_count, _("Jumlah Barcode Item"), maximum=500)
	item_meta = _item_uoms(item_code)
	uom_str = str(uom or item_meta["stock_uom"] or "").strip()
	resolved_uom = frappe.db.get_value("UOM", uom_str, "name")
	if not resolved_uom:
		frappe.throw(_("UOM Barcode Item tidak valid."))

	if conversion_factor is not None and str(conversion_factor).strip() != "":
		cf = _parse_positive_float(conversion_factor, _("Isi 1 Satuan dalam Stock UOM"))
	else:
		matched = next((u for u in item_meta["available_uoms"] if u["uom"] == resolved_uom), None)
		cf = flt(matched["conversion_factor"], 6) if matched else 1.0

	receipt_iso = _parse_iso_date(receipt_date, _("Tanggal Terima"), required=False)
	expiry_iso = _parse_iso_date(expiry_date, _("Tanggal EXP"), required=False)

	labels = []
	for _idx in range(label_count):
		doc = frappe.get_doc(
			{
				"doctype": SERIAL_DOCTYPE,
				"item_code": item_code,
				"batch_no": batch_no or None,
				"label_type": "Unit",
				"uom": resolved_uom,
				"conversion_factor": cf,
				"reference_doctype": "Item",
				"reference_name": item_code,
				"receipt_date": receipt_iso,
				"expiry_date": expiry_iso,
			}
		).insert()
		labels.append(_serialize_label_for_print(doc, item_meta=item_meta))

	return {
		"source": "Manual Unit",
		"item_code": item_code,
		"label_count": len(labels),
		"layouts": get_normalized_layouts(),
		"labels": labels,
	}


def _resolve_mother(mother_identifier, *, lock=False):
	raw = str(mother_identifier or "").strip()
	if not raw:
		frappe.throw(_("Masukkan atau scan Barcode Parent terlebih dahulu."))
	name = None
	if frappe.db.exists(SERIAL_DOCTYPE, raw):
		name = raw
	else:
		name = frappe.db.get_value(SERIAL_DOCTYPE, {"qr_payload": raw}, "name")
	if not name:
		frappe.throw(_("Barcode Parent {0} tidak ditemukan.").format(raw))
	if lock:
		frappe.db.get_value(SERIAL_DOCTYPE, name, "name", for_update=True)
	doc = frappe.get_doc(SERIAL_DOCTYPE, name)
	doc.check_permission("read")
	if doc.label_type != "Mother":
		frappe.throw(_("Label {0} bukan Barcode Parent (jenis: {1}).").format(doc.name, doc.label_type))
	return doc


def _mother_snapshot(mother):
	item = frappe.db.get_value("Item", mother.item_code, ["item_name", "stock_uom"], as_dict=True)
	children = frappe.get_all(
		SERIAL_DOCTYPE,
		filters={"parent_serial": mother.name},
		fields=["name", "child_number", "serial_no", "qr_payload", "uom", "conversion_factor", "creation", "owner"],
		order_by="child_number asc, creation asc, name asc",
		limit_page_length=0,
	)
	return {
		"name": mother.name,
		"serial_no": mother.serial_no,
		"qr_value": mother.qr_payload,
		"item_code": mother.item_code,
		"item_name": item.item_name if item else mother.item_code,
		"stock_uom": item.stock_uom if item else None,
		"batch_no": mother.batch_no,
		"status": mother.status,
		"uom": mother.uom,
		"conversion_factor": flt(mother.conversion_factor),
		"child_uom": mother.child_uom,
		"child_qty": cint(mother.child_qty),
		"child_conversion_factor": flt(mother.child_conversion_factor),
		"issued_child_qty": cint(mother.issued_child_qty),
		"remaining_child_qty": cint(mother.remaining_child_qty),
		"receipt_date": str(mother.receipt_date) if mother.receipt_date else None,
		"expiry_date": str(mother.expiry_date) if mother.expiry_date else None,
		"reference_doctype": mother.reference_doctype,
		"reference_name": mother.reference_name,
		"opened_by": mother.opened_by,
		"opened_at": str(mother.opened_at) if mother.opened_at else None,
		"children": [
			{
				"name": child.name,
				"child_number": cint(child.child_number),
				"serial_no": child.serial_no,
				"qr_value": child.qr_payload,
				"uom": child.uom,
				"conversion_factor": flt(child.conversion_factor),
				"creation": str(child.creation),
				"owner": child.owner,
			}
			for child in children
		],
	}


@frappe.whitelist()
def list_active_mothers(search=None):
	"""List recent Sealed/Partial Mother labels so Desk users can pick one in a single click."""
	if not frappe.has_permission(SERIAL_DOCTYPE, "read"):
		frappe.throw(_("Tidak ada izin membaca Product QR Serial."), frappe.PermissionError)
	search = str(search or "").strip()[:100]
	or_filters = (
		[
			[SERIAL_DOCTYPE, "name", "like", f"%{search}%"],
			[SERIAL_DOCTYPE, "item_code", "like", f"%{search}%"],
			[SERIAL_DOCTYPE, "qr_payload", "like", f"%{search}%"],
			[SERIAL_DOCTYPE, "batch_no", "like", f"%{search}%"],
		]
		if search
		else None
	)
	rows = frappe.get_list(
		SERIAL_DOCTYPE,
		filters={"label_type": "Mother", "status": ("in", ["Sealed", "Partial"])},
		or_filters=or_filters,
		fields=[
			"name",
			"item_code",
			"batch_no",
			"qr_payload",
			"status",
			"uom",
			"child_uom",
			"child_qty",
			"remaining_child_qty",
			"expiry_date",
		],
		order_by="modified desc",
		limit_page_length=12,
	)
	item_names = {}
	if rows:
		for item in frappe.get_all(
			"Item",
			filters={"name": ("in", list({r.item_code for r in rows}))},
			fields=["name", "item_name"],
			limit_page_length=0,
		):
			item_names[item.name] = item.item_name
	return [
		{
			"name": r.name,
			"item_code": r.item_code,
			"item_name": item_names.get(r.item_code, r.item_code),
			"batch_no": r.batch_no,
			"qr_value": r.qr_payload,
			"status": r.status,
			"uom": r.uom,
			"child_uom": r.child_uom,
			"child_qty": cint(r.child_qty),
			"remaining_child_qty": cint(r.remaining_child_qty),
			"expiry_date": str(r.expiry_date) if r.expiry_date else None,
		}
		for r in rows
	]


@frappe.whitelist()
def get_mother_status(mother_identifier):
	"""Read Mother Label remaining quota and issued child list (by docname or QR value)."""
	mother = _resolve_mother(mother_identifier, lock=False)
	return _mother_snapshot(mother)


@frappe.whitelist(methods=["POST"])
def unpack_mother_labels(mother_identifier, qty):
	"""Issue only the requested partial (or full remaining) child labels from a Mother Label."""
	if not frappe.has_permission(SERIAL_DOCTYPE, "create"):
		frappe.throw(_("Tidak ada izin menerbitkan label anak dari Barcode Parent."), frappe.PermissionError)

	qty = _parse_positive_int(qty, _("Jumlah yang dikeluarkan"))
	mother = _resolve_mother(mother_identifier, lock=True)

	existing_children = frappe.get_all(
		SERIAL_DOCTYPE,
		filters={"parent_serial": mother.name},
		fields=["name", "child_number"],
		order_by="child_number asc, creation asc",
		limit_page_length=0,
	)
	actual_issued = len(existing_children)
	remaining = cint(mother.child_qty) - actual_issued
	if remaining <= 0:
		frappe.throw(_("Barcode Parent {0} sudah habis (sisa 0 {1}).").format(mother.name, mother.child_uom or ""))
	if qty > remaining:
		frappe.throw(
			_("Jumlah keluar ({0}) melebihi sisa di Barcode Parent {1} ({2} {3}).").format(
				qty, mother.name, remaining, mother.child_uom or ""
			)
		)

	last_child_number = max((cint(row.child_number) for row in existing_children), default=0)
	item = frappe.db.get_value("Item", mother.item_code, ["item_name", "stock_uom"], as_dict=True)
	item_meta = {
		"item_name": item.item_name if item else mother.item_code,
		"stock_uom": item.stock_uom if item else None,
	}

	new_labels = []
	for _idx in range(qty):
		last_child_number += 1
		child = frappe.get_doc(
			{
				"doctype": SERIAL_DOCTYPE,
				"item_code": mother.item_code,
				"batch_no": mother.batch_no,
				"label_type": "Unit",
				"uom": mother.child_uom,
				"conversion_factor": mother.child_conversion_factor,
				"parent_serial": mother.name,
				"child_number": last_child_number,
				"reference_doctype": mother.reference_doctype,
				"reference_name": mother.reference_name,
				"reference_row": mother.reference_row,
				"receipt_date": mother.receipt_date,
				"expiry_date": mother.expiry_date,
			}
		).insert()
		if mother.reference_doctype == "Purchase Receipt" and mother.reference_name and mother.reference_row:
			_link_pr_mapping_if_exists(mother.reference_name, mother.reference_row, child.name)
		new_labels.append(_serialize_label_for_print(child, item_meta=item_meta))

	new_issued = actual_issued + qty
	new_remaining = cint(mother.child_qty) - new_issued
	with allow_mother_state_update():
		mother.issued_child_qty = new_issued
		mother.remaining_child_qty = new_remaining
		mother.status = "Empty" if new_remaining == 0 else "Partial"
		if not mother.opened_at:
			mother.opened_by = frappe.session.user
			mother.opened_at = now_datetime()
		mother.save(ignore_permissions=True)

	return {
		"source": "Mother Unpack",
		"mother": _mother_snapshot(mother),
		"label_count": len(new_labels),
		"layouts": get_normalized_layouts(),
		"labels": new_labels,
	}


@frappe.whitelist(methods=["POST"])
def reprint_labels(serial_names):
	"""Read-only reprint of existing Product QR Serials (Mother, Unit, or Child)."""
	if not frappe.has_permission(SERIAL_DOCTYPE, "read"):
		frappe.throw(_("Tidak ada izin membaca Product QR Serial."), frappe.PermissionError)
	if isinstance(serial_names, str):
		try:
			serial_names = json.loads(serial_names)
		except ValueError:
			frappe.throw(_("Daftar label cetak ulang tidak valid."))
	if not isinstance(serial_names, list) or not 1 <= len(serial_names) <= MAX_LABELS:
		frappe.throw(_("Pilih antara 1 sampai {0} label untuk dicetak ulang.").format(MAX_LABELS))
	if any(not isinstance(name, str) or not name.strip() for name in serial_names):
		frappe.throw(_("Daftar nama label tidak valid."))

	labels = []
	item_cache = {}
	for name in serial_names:
		doc = frappe.get_doc(SERIAL_DOCTYPE, name.strip())
		doc.check_permission("read")
		if doc.item_code not in item_cache:
			item = frappe.db.get_value("Item", doc.item_code, ["item_name", "stock_uom"], as_dict=True)
			item_cache[doc.item_code] = {
				"item_name": item.item_name if item else doc.item_code,
				"stock_uom": item.stock_uom if item else None,
			}
		labels.append(_serialize_label_for_print(doc, item_meta=item_cache[doc.item_code]))

	return {
		"source": "Reprint",
		"label_count": len(labels),
		"layouts": get_normalized_layouts(),
		"labels": labels,
	}


@frappe.whitelist()
def get_label_layouts():
	"""Return server-side normalized Unit and Mother layout settings."""
	if not frappe.has_permission(SERIAL_DOCTYPE, "read"):
		frappe.throw(_("Tidak ada izin membaca pengaturan label Product QR."), frappe.PermissionError)
	return get_normalized_layouts()


@frappe.whitelist(methods=["GET"])
def get_label_layout_settings():
	"""Return Product QR Settings layouts, defaults, and write permission for standalone SPAs."""
	if frappe.session.user == "Guest":
		frappe.throw(_("Silakan masuk untuk melihat pengaturan label."), frappe.PermissionError)
	if not frappe.db.exists("DocType", "Product QR Settings"):
		return {"available": False, "can_read": False, "can_write": False, "layouts": None, "defaults": None}
	if not frappe.has_permission("Product QR Settings", "read"):
		return {"available": True, "can_read": False, "can_write": False, "layouts": None, "defaults": None}
	from product_qr.product_qr.doctype.product_qr_settings import product_qr_settings as mod

	return {
		"available": True,
		"can_read": True,
		"can_write": bool(frappe.has_permission("Product QR Settings", "write")),
		"layouts": mod.get_normalized_layouts(),
		"defaults": {
			"unit": dict(mod.UNIT_DEFAULTS),
			"mother": dict(mod.MOTHER_DEFAULTS),
		},
	}


@frappe.whitelist(methods=["POST"])
def save_label_layout_settings(layouts):
	"""Save Product QR Settings layout fields (requires write permission on Product QR Settings)."""
	if frappe.session.user == "Guest":
		frappe.throw(_("Silakan masuk untuk menyimpan pengaturan label."), frappe.PermissionError)
	if not frappe.db.exists("DocType", "Product QR Settings"):
		frappe.throw(_("Product QR Settings tidak tersedia di site ini."))
	if not frappe.has_permission("Product QR Settings", "write"):
		frappe.throw(_("Hanya Stock Manager atau System Manager yang dapat mengubah layout label."), frappe.PermissionError)

	if isinstance(layouts, str):
		try:
			layouts = json.loads(layouts)
		except (TypeError, ValueError):
			frappe.throw(_("Data layout label tidak valid."))
	if not isinstance(layouts, dict):
		frappe.throw(_("Data layout label tidak valid."))

	from product_qr.product_qr.doctype.product_qr_settings import product_qr_settings as mod

	doc = frappe.get_single("Product QR Settings")
	for prefix, defaults in (("unit", mod.UNIT_DEFAULTS), ("mother", mod.MOTHER_DEFAULTS)):
		section = layouts.get(prefix)
		if not isinstance(section, dict):
			continue
		for key, default in defaults.items():
			if key not in section:
				continue
			val = section.get(key)
			field = f"{prefix}_{key}"
			if key == "footer":
				doc.set(field, str(val or "").strip()[:100])
			elif key == "code_format":
				s = str(val or "").strip()
				doc.set(field, s if s in ("Barcode 1D (Code 128)", "QR Code") else default)
			elif key == "dpi":
				doc.set(field, str(cint(val) or default))
			elif key == "columns":
				doc.set(field, cint(val))
			else:
				doc.set(field, flt(val))

	doc.save()
	return {
		"available": True,
		"can_read": True,
		"can_write": True,
		"layouts": mod.get_normalized_layouts(),
	}


@frappe.whitelist()
def get_test_label_payload(kind="Unit"):
	"""Return synthetic TEST label payload (never allocates any Product QR Serial)."""
	if not frappe.has_permission(SERIAL_DOCTYPE, "read"):
		frappe.throw(_("Tidak ada izin menguji cetak label Product QR."), frappe.PermissionError)
	kind = str(kind or "Unit").strip()
	if kind not in ("Unit", "Mother"):
		frappe.throw(_("Jenis TEST label harus Unit atau Parent."))
	today_iso = str(getdate())
	exp_iso = str(add_days(getdate(), 30))
	if kind == "Mother":
		qr_value = "TEST-MOTHER-NOT-A-PRODUCTION-SERIAL"
		labels = [
			{
				"name": "TEST-MOTHER",
				"sku": "SKU-TEST-001",
				"item_name": "Contoh Barang Kemasan Besar",
				"item_name_prefix": "",
				"item_name_main": "Contoh Barang Kemasan Besar",
				"stock_uom": "Pcs",
				"batch_no": "BATCH-TEST-01",
				"serial_no": "TEST-M01",
				"qr_value": qr_value,
				"qr_svg_base64": _qr_svg_base64(qr_value),
				"label_type": "Mother",
				"status": "Sealed",
				"uom": "Kemasan",
				"conversion_factor": 100.0,
				"child_uom": "Pack",
				"child_qty": 10,
				"child_conversion_factor": 10.0,
				"issued_child_qty": 0,
				"remaining_child_qty": 10,
				"parent_serial": None,
				"child_number": None,
				"receipt_date": today_iso,
				"expiry_date": exp_iso,
			}
		]
	else:
		labels = []
		for idx in (1, 2):
			qr_value = f"TEST-UNIT-NOT-A-PRODUCTION-SERIAL-{idx}"
			labels.append(
				{
					"name": f"TEST-UNIT-{idx}",
					"sku": "SKU-TEST-001",
					"item_name": "Contoh Barang Satuan",
					"item_name_prefix": "",
					"item_name_main": "Contoh Barang Satuan",
					"stock_uom": "Pcs",
					"batch_no": "BATCH-TEST-01",
					"serial_no": f"TEST-0{idx}",
					"qr_value": qr_value,
					"qr_svg_base64": _qr_svg_base64(qr_value),
					"label_type": "Unit",
					"status": "Active",
					"uom": "Pack",
					"conversion_factor": 10.0,
					"child_uom": None,
					"child_qty": None,
					"child_conversion_factor": None,
					"issued_child_qty": None,
					"remaining_child_qty": None,
					"parent_serial": None,
					"child_number": idx,
					"receipt_date": today_iso,
					"expiry_date": exp_iso,
				}
			)
	return {
		"source": "Test Print",
		"label_count": len(labels),
		"layouts": get_normalized_layouts(),
		"labels": labels,
	}


@frappe.whitelist(methods=["POST"])
def get_item_barcode_label_payload(item_code, barcode, qty=1):
	"""Return static QR label payload directly from an Item's native Barcodes table (no serial writes)."""
	if frappe.session.user == "Guest":
		frappe.throw(_("Silakan masuk untuk mencetak label."), frappe.PermissionError)
	if not item_code or not frappe.db.exists("Item", item_code):
		frappe.throw(_("Item {0} tidak ditemukan.").format(item_code or ""))
	item = frappe.get_doc("Item", item_code)
	item.check_permission("read")

	barcode_str = str(barcode or "").strip()
	if not barcode_str:
		frappe.throw(_("Pilih barcode dari tabel Barcodes terlebih dahulu."))
	matched = next((row for row in (item.barcodes or []) if (row.barcode or "").strip() == barcode_str), None)
	if not matched:
		frappe.throw(_("Barcode {0} tidak ditemukan pada tabel Barcodes Item {1}.").format(barcode_str, item.name))

	count = _parse_positive_int(qty, _("Jumlah label"), maximum=500)
	meta = _item_uoms(item.name)
	uom = matched.uom or None
	cf = None
	if uom:
		hit = next((u for u in meta["available_uoms"] if u["uom"] == uom), None)
		cf = hit["conversion_factor"] if hit else None

	prefix, main = _split_dough_name(item.item_name or item.name)
	svg_b64 = _qr_svg_base64(barcode_str)
	base_label = {
		"name": item.name,
		"sku": item.name,
		"item_name": item.item_name or item.name,
		"item_name_prefix": prefix,
		"item_name_main": main,
		"stock_uom": item.stock_uom,
		"batch_no": None,
		"serial_no": barcode_str,
		"qr_value": barcode_str,
		"qr_svg_base64": svg_b64,
		"label_type": "Unit",
		"status": "Active",
		"uom": uom,
		"conversion_factor": cf,
		"is_static_barcode": True,
		"receipt_date": None,
		"expiry_date": None,
	}
	labels = [dict(base_label) for _idx in range(count)]
	return {
		"source": "Item Barcode",
		"item_code": item.name,
		"barcode": barcode_str,
		"label_count": len(labels),
		"layouts": get_normalized_layouts(),
		"labels": labels,
	}


@frappe.whitelist(methods=["GET"])
def get_pick_list_label_data(pick_list_name):
	"""Return Pick List rows, batch expiry, and already-issued Unit (Barcode Item) labels."""
	if frappe.session.user == "Guest":
		frappe.throw(_("Silakan masuk untuk mencetak label."), frappe.PermissionError)
	if not frappe.has_permission("Pick List", "read"):
		frappe.throw(_("Tidak ada izin membaca Pick List."), frappe.PermissionError)
	if not frappe.has_permission(SERIAL_DOCTYPE, "read"):
		frappe.throw(_("Tidak ada izin membaca Product QR Serial."), frappe.PermissionError)

	pick_list_name = str(pick_list_name or "").strip()
	if not pick_list_name or not frappe.db.exists("Pick List", pick_list_name):
		frappe.throw(_("Pick List {0} tidak ditemukan.").format(pick_list_name or ""))
	pl = frappe.get_doc("Pick List", pick_list_name)
	pl.check_permission("read")
	if pl.docstatus == 2:
		frappe.throw(_("Pick List {0} sudah dibatalkan.").format(pl.name))

	locations = list(pl.get("locations") or [])
	batch_names = sorted({r.batch_no for r in locations if r.batch_no})
	expiry_by_batch = {}
	if batch_names:
		for b in frappe.get_all("Batch", filters={"name": ("in", batch_names)}, fields=["name", "expiry_date"], limit_page_length=0):
			if b.expiry_date:
				expiry_by_batch[b.name] = str(b.expiry_date)

	issued = frappe.get_all(
		SERIAL_DOCTYPE,
		filters={
			"reference_doctype": "Pick List",
			"reference_name": pl.name,
			"label_type": "Unit",
		},
		fields=["name", "reference_row", "item_code", "batch_no", "uom", "qr_payload", "creation"],
		order_by="creation asc, name asc",
		limit_page_length=0,
	)
	issued_count_by_row = {}
	for s in issued:
		if s.reference_row:
			issued_count_by_row[s.reference_row] = issued_count_by_row.get(s.reference_row, 0) + 1

	rows = []
	for row in locations:
		if not row.item_code:
			continue
		qty = flt(row.qty)
		default_count = max(1, int(math.ceil(qty))) if qty > 0 else 1
		rows.append(
			{
				"row_name": row.name,
				"idx": cint(row.idx),
				"item_code": row.item_code,
				"item_name": row.item_name or row.item_code,
				"warehouse": row.warehouse or "",
				"uom": row.uom or row.stock_uom or "",
				"stock_uom": row.stock_uom or row.uom or "",
				"conversion_factor": flt(row.conversion_factor) or 1.0,
				"qty": qty,
				"default_label_count": min(default_count, 500),
				"batch_no": row.batch_no or "",
				"expiry_date": expiry_by_batch.get(row.batch_no or "", ""),
				"issued_count": issued_count_by_row.get(row.name, 0),
			}
		)

	return {
		"pick_list": pl.name,
		"company": pl.company or "",
		"purpose": pl.purpose or "",
		"fulfillment_group": getattr(pl, "custom_fulfillment_group", None) or "",
		"docstatus": cint(pl.docstatus),
		"can_create": bool(frappe.has_permission(SERIAL_DOCTYPE, "create")),
		"layouts": get_normalized_layouts(),
		"rows": rows,
		"issued_serial_names": [s.name for s in issued],
		"issued_count": len(issued),
	}


@frappe.whitelist(methods=["POST"])
def issue_pick_list_unit_labels(pick_list_name, plans):
	"""Issue serialized Unit (Barcode Item) Product QR Serials for selected Pick List rows."""
	if not frappe.has_permission("Pick List", "read"):
		frappe.throw(_("Tidak ada izin membaca Pick List."), frappe.PermissionError)
	if not frappe.has_permission(SERIAL_DOCTYPE, "create"):
		frappe.throw(_("Tidak ada izin membuat Product QR Serial."), frappe.PermissionError)

	pick_list_name = str(pick_list_name or "").strip()
	if not pick_list_name or not frappe.db.exists("Pick List", pick_list_name):
		frappe.throw(_("Pick List {0} tidak ditemukan.").format(pick_list_name or ""))
	pl = frappe.get_doc("Pick List", pick_list_name)
	pl.check_permission("read")
	if pl.docstatus == 2:
		frappe.throw(_("Pick List {0} sudah dibatalkan.").format(pl.name))

	if isinstance(plans, str):
		try:
			plans = json.loads(plans)
		except (TypeError, ValueError):
			frappe.throw(_("Format rencana cetak tidak valid."))
	if not isinstance(plans, list) or not plans:
		frappe.throw(_("Pilih minimal satu baris item untuk dicetak."))

	row_map = {r.name: r for r in (pl.get("locations") or [])}
	parsed = []
	total_count = 0
	for entry in plans:
		if not isinstance(entry, dict):
			continue
		row_name = str(entry.get("row_name") or "").strip()
		if row_name not in row_map:
			frappe.throw(_("Baris Pick List {0} tidak ditemukan.").format(row_name or "-"))
		count = _parse_positive_int(entry.get("label_count"), _("Jumlah Barcode Item"), maximum=500)
		total_count += count
		if total_count > 500:
			frappe.throw(_("Maksimal 500 label dalam satu kali cetak."))
		parsed.append((row_map[row_name], count))

	if not parsed:
		frappe.throw(_("Pilih minimal satu baris item untuk dicetak."))

	batch_names = sorted({r.batch_no for r, _c in parsed if r.batch_no})
	expiry_by_batch = {}
	if batch_names:
		for b in frappe.get_all("Batch", filters={"name": ("in", batch_names)}, fields=["name", "expiry_date"], limit_page_length=0):
			if b.expiry_date:
				expiry_by_batch[b.name] = str(b.expiry_date)

	item_meta_cache = {}
	labels = []
	for row, count in parsed:
		if row.item_code not in item_meta_cache:
			item_meta_cache[row.item_code] = _item_uoms(row.item_code)
		item_meta = item_meta_cache[row.item_code]
		uom_str = str(row.uom or item_meta["stock_uom"] or "").strip()
		resolved_uom = frappe.db.get_value("UOM", uom_str, "name") or item_meta["stock_uom"]
		cf = flt(row.conversion_factor, 6)
		if cf <= 0:
			matched = next((u for u in item_meta["available_uoms"] if u["uom"] == resolved_uom), None)
			cf = flt(matched["conversion_factor"], 6) if matched else 1.0
		expiry_iso = expiry_by_batch.get(row.batch_no or "", None)

		for _idx in range(count):
			doc = frappe.get_doc(
				{
					"doctype": SERIAL_DOCTYPE,
					"item_code": row.item_code,
					"batch_no": row.batch_no or None,
					"label_type": "Unit",
					"uom": resolved_uom,
					"conversion_factor": cf,
					"reference_doctype": "Pick List",
					"reference_name": pl.name,
					"reference_row": row.name,
					"expiry_date": expiry_iso,
				}
			).insert()
			labels.append(_serialize_label_for_print(doc, item_meta=item_meta))

	return {
		"source": "Pick List",
		"pick_list": pl.name,
		"label_count": len(labels),
		"layouts": get_normalized_layouts(),
		"labels": labels,
	}
