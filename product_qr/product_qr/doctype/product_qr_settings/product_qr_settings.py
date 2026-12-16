"""Centralized server-side layout settings for Unit and Mother Product QR labels."""

import math

import frappe
from frappe import _
from frappe.model.document import Document
from frappe.utils import cint, flt

UNIT_DEFAULTS = {
	"width_mm": 50.0,
	"height_mm": 20.0,
	"columns": 2,
	"gap_mm": 0.0,
	"dpi": 203,
	"margin_mm": 0.0,
	"code_format": "Barcode 1D (Code 128)",
	"qr_size_mm": 16.0,
	"qr_x_mm": 0.0,
	"qr_y_mm": 0.0,
	"text_x_mm": 0.0,
	"text_y_mm": 0.0,
	"product_font_pt": 9.22,
	"detail_font_pt": 7.45,
	"footer": "",
}

MOTHER_DEFAULTS = {
	"width_mm": 60.0,
	"height_mm": 40.0,
	"columns": 1,
	"gap_mm": 0.0,
	"dpi": 203,
	"margin_mm": 2.0,
	"qr_size_mm": 22.0,
	"qr_x_mm": 0.0,
	"qr_y_mm": 0.0,
	"text_x_mm": 0.0,
	"text_y_mm": 0.0,
	"product_font_pt": 10.5,
	"detail_font_pt": 8.0,
	"footer": "",
}

BOUNDS = {
	"width_mm": (20.0, 150.0),
	"height_mm": (15.0, 200.0),
	"columns": (1, 3),
	"gap_mm": (0.0, 15.0),
	"margin_mm": (0.0, 15.0),
	"qr_size_mm": (8.0, 45.0),
	"qr_x_mm": (-50.0, 50.0),
	"qr_y_mm": (-50.0, 50.0),
	"text_x_mm": (-50.0, 50.0),
	"text_y_mm": (-50.0, 50.0),
	"product_font_pt": (6.0, 30.0),
	"detail_font_pt": (5.0, 24.0),
}


def _clamp_profile(doc, prefix, defaults):
	out = {}
	for key, default in defaults.items():
		field = f"{prefix}_{key}"
		raw = doc.get(field)
		if key == "footer":
			out[key] = str(raw or "").strip()[:100]
		elif key == "code_format":
			val = str(raw or "").strip()
			out[key] = val if val in ("Barcode 1D (Code 128)", "QR Code") else default
		elif key == "dpi":
			dpi = cint(raw)
			out[key] = dpi if dpi in (203, 300, 600) else default
		elif key == "columns":
			lo, hi = BOUNDS[key]
			val = cint(raw) if raw not in (None, "") else default
			out[key] = max(lo, min(hi, val))
		else:
			lo, hi = BOUNDS[key]
			val = flt(raw) if raw not in (None, "") else default
			if not math.isfinite(val):
				val = default
			out[key] = round(max(lo, min(hi, val)), 2)
	return out


class ProductQRSettings(Document):
	def validate(self):
		for prefix, label, defaults in (
			("unit", _("Barcode Item"), UNIT_DEFAULTS),
			("mother", _("Barcode Parent"), MOTHER_DEFAULTS),
		):
			for key, (lo, hi) in BOUNDS.items():
				field = f"{prefix}_{key}"
				raw = self.get(field)
				if raw in (None, ""):
					self.set(field, defaults[key])
					continue
				val = cint(raw) if key == "columns" else flt(raw)
				if not math.isfinite(val) or val < lo or val > hi:
					frappe.throw(
						_("{0}: {1} harus antara {2} dan {3}.").format(label, field, lo, hi)
					)
			dpi_field = f"{prefix}_dpi"
			if str(self.get(dpi_field) or "203") not in ("203", "300", "600"):
				frappe.throw(_("{0}: DPI harus 203, 300, atau 600.").format(label))


def get_normalized_layouts():
	"""Return server-side normalized layouts for both Unit and Mother labels."""
	if not frappe.db.exists("DocType", "Product QR Settings"):
		return {"unit": dict(UNIT_DEFAULTS), "mother": dict(MOTHER_DEFAULTS)}
	doc = frappe.get_single("Product QR Settings")
	return {
		"unit": _clamp_profile(doc, "unit", UNIT_DEFAULTS),
		"mother": _clamp_profile(doc, "mother", MOTHER_DEFAULTS),
	}
