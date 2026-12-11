"""Server-only QZ Tray signing for Purchase Receipt and Mother/Child Product QR labels."""

import frappe
from frappe import _

from product_qr.wo_labels.qz_signing import _read_certificate, _sign_request

SERIAL_DOCTYPE = "Product QR Serial"


def _check_label_print_permission():
	if frappe.session.user == "Guest" or not frappe.has_permission(SERIAL_DOCTYPE, "read"):
		frappe.throw(
			_("Silakan masuk dengan akun yang memiliki izin membaca Product QR Serial."),
			frappe.PermissionError,
		)


@frappe.whitelist()
def certificate():
	_check_label_print_permission()
	return _read_certificate()


@frappe.whitelist(methods=["POST"])
def sign(request):
	_check_label_print_permission()
	return _sign_request(request)
