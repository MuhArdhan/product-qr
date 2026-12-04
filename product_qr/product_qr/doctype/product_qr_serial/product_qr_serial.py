from contextlib import contextmanager
from contextvars import ContextVar
import hashlib
import math
import re

import frappe
from frappe import _
from frappe.model.document import Document
from frappe.model.naming import getseries
from frappe.utils import cint, flt

_mother_state_mutation = ContextVar("product_qr_mother_state_mutation", default=False)

IMMUTABLE_FIELDS = (
	"item_code",
	"batch_no",
	"serial_no",
	"qr_payload",
	"label_type",
	"uom",
	"conversion_factor",
	"child_uom",
	"child_qty",
	"child_conversion_factor",
	"parent_serial",
	"child_number",
	"reference_doctype",
	"reference_name",
	"reference_row",
	"receipt_date",
	"expiry_date",
)

MOTHER_STATE_FIELDS = (
	"status",
	"issued_child_qty",
	"remaining_child_qty",
	"opened_by",
	"opened_at",
)


@contextmanager
def allow_mother_state_update():
	"""Internal context manager for controlled Mother partial-unpack state transitions."""
	token = _mother_state_mutation.set(True)
	try:
		yield
	finally:
		_mother_state_mutation.reset(token)


def _same_value(field, current, original):
	if field in ("conversion_factor", "child_conversion_factor"):
		return abs(flt(current) - flt(original)) <= 1e-6
	if field in ("child_qty", "child_number", "issued_child_qty", "remaining_child_qty"):
		return cint(current) == cint(original)
	if field in ("receipt_date", "expiry_date"):
		return (str(current) if current else None) == (str(original) if original else None)
	return (current or None) == (original or None)


def _next_batch_serial(item_code, batch_no):
	"""Allocate S001, S002, ... per Item and Batch (or per Item without Batch)."""
	# Lock a stable native row while initializing the counter from existing labels.
	lock_doctype, lock_name = ("Batch", batch_no) if batch_no else ("Item", item_code)
	if not frappe.db.get_value(lock_doctype, lock_name, "name", for_update=True):
		frappe.throw(_("{0} {1} does not exist").format(lock_doctype, lock_name))
	key = "PQR-BATCH-" + hashlib.sha256(f"{item_code}\0{batch_no or 'NOBATCH'}".encode()).hexdigest()[:32]
	if not frappe.db.sql("SELECT `current` FROM `tabSeries` WHERE `name` = %s", (key,)):
		prior = frappe.get_all(
			"Product QR Serial",
			filters={"item_code": item_code, "batch_no": batch_no if batch_no else ("is", "not set"), "serial_no": ("like", "S%")},
			pluck="serial_no",
			limit_page_length=0,
		)
		last = max((int(match.group(1)) for value in prior if (match := re.fullmatch(r"S([0-9]+)", value))), default=0)
		if last:
			frappe.db.sql("INSERT INTO `tabSeries` (`name`, `current`) VALUES (%s, %s)", (key, last))
	return "S" + getseries(key, 3)


class ProductQRSerial(Document):
	def before_validate(self):
		# The document name remains globally unique; QR serial numbers restart per Batch.
		self.label_type = self.label_type or "Unit"
		if self.is_new():
			self.serial_no = _next_batch_serial(self.item_code, self.batch_no)
			self.qr_payload = f"{self.item_code}-{self.batch_no or 'NOBATCH'}-{self.serial_no}"
			if self.label_type == "Mother":
				self.child_qty = cint(self.child_qty)
				self.child_conversion_factor = flt(self.child_conversion_factor)
				if self.child_qty > 0 and self.child_conversion_factor > 0 and not flt(self.conversion_factor):
					self.conversion_factor = flt(self.child_qty * self.child_conversion_factor, 6)
				self.status = "Sealed"
				self.issued_child_qty = 0
				self.remaining_child_qty = self.child_qty
				self.opened_by = None
				self.opened_at = None
			else:
				self.status = "Active"
				self.child_uom = None
				self.child_qty = 0
				self.child_conversion_factor = 0
				self.issued_child_qty = 0
				self.remaining_child_qty = 0
				self.opened_by = None
				self.opened_at = None

	def validate(self):
		if not frappe.db.exists("Item", self.item_code):
			frappe.throw(_("Item {0} does not exist").format(self.item_code))

		if self.batch_no:
			batch_item = frappe.db.get_value("Batch", self.batch_no, "item")
			if not batch_item:
				frappe.throw(_("Batch {0} does not exist").format(self.batch_no))
			if batch_item != self.item_code:
				frappe.throw(_("Batch {0} belongs to Item {1}").format(self.batch_no, batch_item))

		if self.qr_payload != f"{self.item_code}-{self.batch_no or 'NOBATCH'}-{self.serial_no}":
			frappe.throw(_("QR Value does not match Item, Batch, and Product Serial"))

		if self.label_type not in ("Unit", "Mother"):
			frappe.throw(_("Label Type must be Unit or Mother"))

		if self.uom:
			if not frappe.db.exists("UOM", self.uom):
				frappe.throw(_("UOM {0} does not exist").format(self.uom))
			factor = flt(self.conversion_factor)
			if not math.isfinite(factor) or factor <= 0:
				frappe.throw(_("Stock Qty per Label must be greater than zero"))

		if self.label_type == "Mother":
			if self.parent_serial:
				frappe.throw(_("Mother label cannot have a parent Mother label"))
			if not self.uom or not self.child_uom:
				frappe.throw(_("Mother label requires both Label UOM and Child UOM"))
			if not frappe.db.exists("UOM", self.child_uom):
				frappe.throw(_("Child UOM {0} does not exist").format(self.child_uom))
			if cint(self.child_qty) < 1:
				frappe.throw(_("Mother label Child Capacity must be at least 1"))
			child_cf = flt(self.child_conversion_factor)
			if not math.isfinite(child_cf) or child_cf <= 0:
				frappe.throw(_("Stock Qty per Child must be greater than zero"))
			expected_cf = flt(cint(self.child_qty) * child_cf, 6)
			if abs(flt(self.conversion_factor) - expected_cf) > 1e-4:
				frappe.throw(_("Mother Stock Qty per Label must equal Child Capacity x Stock Qty per Child"))
			issued = cint(self.issued_child_qty)
			remaining = cint(self.remaining_child_qty)
			if issued < 0 or remaining < 0 or issued + remaining != cint(self.child_qty):
				frappe.throw(_("Mother issued and remaining child quantities do not match capacity"))
			expected_status = "Sealed" if issued == 0 else ("Empty" if remaining == 0 else "Partial")
			if self.status != expected_status:
				frappe.throw(_("Mother status does not match remaining child quantity"))
		else:
			if self.status != "Active":
				frappe.throw(_("Unit label status must be Active"))
			if self.parent_serial:
				parent = frappe.db.get_value(
					self.doctype,
					self.parent_serial,
					["item_code", "batch_no", "label_type", "child_qty"],
					as_dict=True,
				)
				if not parent or parent.label_type != "Mother":
					frappe.throw(_("Parent label must be an existing Mother label"))
				if parent.item_code != self.item_code or (parent.batch_no or None) != (self.batch_no or None):
					frappe.throw(_("Child label Item and Batch must match its Mother label"))
				child_no = cint(self.child_number)
				if child_no < 1 or child_no > cint(parent.child_qty):
					frappe.throw(_("Child Number must be between 1 and {0}").format(cint(parent.child_qty)))

		if not self.is_new():
			original = frappe.db.get_value(
				self.doctype,
				self.name,
				list(IMMUTABLE_FIELDS + MOTHER_STATE_FIELDS),
				as_dict=True,
			)
			if original:
				if any(not _same_value(field, self.get(field), original[field]) for field in IMMUTABLE_FIELDS):
					frappe.throw(_("Product QR Serial fields cannot be changed after creation"))
				state_changed = any(
					not _same_value(field, self.get(field), original[field]) for field in MOTHER_STATE_FIELDS
				)
				if state_changed and not _mother_state_mutation.get():
					frappe.throw(_("Mother label status can only be updated through unpack actions"))
