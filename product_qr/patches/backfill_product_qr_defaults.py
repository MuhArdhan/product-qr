"""Backfill Unit/Active defaults on pre-existing Product QR Serial records."""

import frappe


def execute():
	doctype = "Product QR Serial"
	if not frappe.db.table_exists(doctype):
		return

	frappe.db.sql(
		"""
		UPDATE `tabProduct QR Serial`
		SET `label_type` = 'Unit'
		WHERE IFNULL(`label_type`, '') = ''
		"""
	)
	frappe.db.sql(
		"""
		UPDATE `tabProduct QR Serial`
		SET `status` = CASE
			WHEN `label_type` = 'Mother' THEN
				CASE
					WHEN IFNULL(`issued_child_qty`, 0) <= 0 THEN 'Sealed'
					WHEN IFNULL(`remaining_child_qty`, 0) <= 0 THEN 'Empty'
					ELSE 'Partial'
				END
			ELSE 'Active'
		END
		WHERE IFNULL(`status`, '') = ''
		"""
	)
