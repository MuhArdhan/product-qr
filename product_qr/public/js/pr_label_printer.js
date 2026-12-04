/* Friendly QZ Tray ZPL + Browser Print Fallback + Mother Partial-Unpack UI for Product QR */
(function () {
	const LAYOUT_KEY = "product_qr:wo_label_layout:v1";
	let activeFrame = null;
	let qzLoading = null;
	let styleInjected = false;

	function ensureStyles() {
		if (styleInjected) return;
		styleInjected = true;
		const style = document.createElement("style");
		style.textContent = `
			.pqr-card {
				border: 1px solid var(--border-color, #e2e8f0);
				border-radius: 12px;
				background: var(--card-bg, #fff);
				padding: 16px;
				margin-bottom: 14px;
			}
			.pqr-soft {
				background: var(--subtle-fg, #f8fafc);
				border: 1px solid var(--border-color, #e2e8f0);
				border-radius: 10px;
				padding: 12px 14px;
			}
			.pqr-seg {
				display: inline-flex;
				background: var(--control-bg, #f1f5f9);
				border-radius: 10px;
				padding: 3px;
				gap: 4px;
			}
			.pqr-seg-btn {
				border: 0;
				background: transparent;
				padding: 6px 14px;
				border-radius: 8px;
				font-size: 13px;
				font-weight: 600;
				color: var(--text-muted, #64748b);
				cursor: pointer;
				transition: all 0.15s ease;
			}
			.pqr-seg-btn.active {
				background: var(--card-bg, #fff);
				color: var(--text-color, #0f172a);
				box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
			}
			.pqr-stepper {
				display: inline-flex;
				align-items: center;
				border: 1px solid var(--border-color, #cbd5e1);
				border-radius: 10px;
				overflow: hidden;
				background: var(--card-bg, #fff);
			}
			.pqr-stepper button {
				border: 0;
				background: var(--control-bg, #f8fafc);
				width: 34px;
				height: 36px;
				font-size: 16px;
				font-weight: 700;
				cursor: pointer;
				color: var(--text-color, #0f172a);
			}
			.pqr-stepper button:hover { background: var(--bg-light-gray, #e2e8f0); }
			.pqr-stepper input {
				border: 0;
				width: 58px;
				height: 36px;
				text-align: center;
				font-weight: 700;
				font-size: 15px;
				background: transparent;
				color: var(--text-color, #0f172a);
				outline: none;
			}
			.pqr-stepper input::-webkit-inner-spin-button,
			.pqr-stepper input::-webkit-outer-spin-button { -webkit-appearance: none; margin: 0; }
			.pqr-field-label {
				display: block;
				font-size: 11px;
				font-weight: 600;
				color: var(--text-muted, #64748b);
				margin-bottom: 4px;
				text-transform: uppercase;
				letter-spacing: 0.02em;
			}
			.pqr-pill-btn {
				border: 1px solid var(--border-color, #cbd5e1);
				background: var(--card-bg, #fff);
				border-radius: 999px;
				padding: 5px 12px;
				font-size: 12px;
				font-weight: 600;
				cursor: pointer;
				color: var(--text-color, #1e293b);
			}
			.pqr-pill-btn:hover { background: var(--control-bg, #f1f5f9); }
			.pqr-pill-btn.primary {
				border-color: var(--primary, #2563eb);
				color: var(--primary, #2563eb);
				background: rgba(37, 99, 235, 0.06);
			}
			.pqr-mother-row {
				display: flex;
				justify-content: space-between;
				align-items: center;
				gap: 10px;
				padding: 10px 12px;
				border: 1px solid var(--border-color, #e2e8f0);
				border-radius: 10px;
				margin-bottom: 8px;
				cursor: pointer;
				background: var(--card-bg, #fff);
				transition: border-color 0.15s ease, background 0.15s ease;
			}
			.pqr-mother-row:hover {
				border-color: var(--primary, #2563eb);
				background: var(--subtle-fg, #f8fafc);
			}
			.pqr-big-count {
				font-size: 32px;
				font-weight: 800;
				line-height: 1;
				color: var(--text-color, #0f172a);
			}
			.pqr-plan-box {
				border: 1px solid var(--border-color, #e2e8f0);
				border-radius: 10px;
				padding: 12px 14px;
				margin-top: 10px;
				background: var(--subtle-fg, #f8fafc);
			}
			.pqr-plan-row {
				display: flex;
				flex-wrap: wrap;
				align-items: flex-end;
				gap: 12px;
				margin-top: 10px;
			}
			.pqr-select {
				height: 36px;
				border-radius: 10px !important;
				font-weight: 600;
			}
			.pqr-link-btn {
				border: 0;
				background: transparent;
				padding: 0;
				font-size: 12px;
				color: var(--text-muted, #64748b);
				text-decoration: underline;
				cursor: pointer;
			}
			.pqr-link-btn:hover { color: var(--text-color, #0f172a); }
		`;
		document.head.appendChild(style);
	}

	function escapeHtml(value) {
		return frappe.utils.escape_html(String(value ?? ""));
	}

	function formatShortDate(value) {
		if (!value) return "-";
		const parts = String(value).slice(0, 10).split("-");
		if (parts.length !== 3) return String(value);
		return `${parts[2]}-${parts[1]}-${parts[0].slice(-2)}`;
	}

	function formatNumber(value) {
		const n = Number(value);
		if (!Number.isFinite(n)) return "";
		return Number.isInteger(n) ? String(n) : String(Number(n.toFixed(4)));
	}

	function statusLabel(status) {
		if (status === "Sealed") return "Utuh";
		if (status === "Partial") return "Terbuka";
		if (status === "Empty") return "Habis";
		return "Aktif";
	}

	function statusBadgeHtml(status) {
		const color =
			status === "Sealed" ? "blue" : status === "Partial" ? "orange" : status === "Empty" ? "gray" : "green";
		return `<span class="indicator-pill ${color}">${escapeHtml(statusLabel(status))}</span>`;
	}

	function zplEscape(value) {
		return String(value ?? "").replace(/[_^~\\]/g, (c) => ({ _: "_5F", "^": "_5E", "~": "_7E", "\\": "_5C" }[c]));
	}

	function zplField(value) {
		const raw = String(value ?? "");
		const escaped = zplEscape(raw);
		return `${escaped === raw ? "" : "^FH_"}^FD${escaped}^FS\n`;
	}

	function loadPrinterPrefs() {
		try {
			const raw = window.localStorage?.getItem(LAYOUT_KEY);
			if (!raw) return { printer: "", qzTimeout: 8 };
			const parsed = JSON.parse(raw);
			const timeout = Number(parsed?.qzTimeout);
			return {
				printer: String(parsed?.printer || "").slice(0, 200),
				qzTimeout: Number.isFinite(timeout) && timeout >= 1 && timeout <= 60 ? Math.round(timeout) : 8,
			};
		} catch (_err) {
			return { printer: "", qzTimeout: 8 };
		}
	}

	function packagingLine(label) {
		if (label.label_type === "Mother") {
			const uom = label.uom || "Mother";
			const childUom = label.child_uom || "";
			const childQty = label.child_qty || 0;
			const stockPart =
				label.conversion_factor && label.stock_uom
					? ` (${formatNumber(label.conversion_factor)} ${label.stock_uom})`
					: "";
			return `ISI: ${childQty} ${childUom}${stockPart}`.trim() || uom;
		}
		if (label.uom) {
			const stockPart =
				label.conversion_factor && label.stock_uom && label.uom !== label.stock_uom
					? ` (${formatNumber(label.conversion_factor)} ${label.stock_uom})`
					: "";
			return `1 ${label.uom}${stockPart}`;
		}
		return "";
	}

	function singleLabelZpl(label, offsetX, sequence) {
		const x = offsetX;
		const bold = (px, py, h, w, text, fb = "") =>
			`^FO${px},${py}^A0N,${h},${w}${fb}${zplField(text)}` +
			`^FO${px + 1},${py}^A0N,${h},${w}${fb}${zplField(text)}`;

		let zpl = "";
		const isMother = label.label_type === "Mother";
		const seqText = label.child_number ? `#${label.child_number}` : String(sequence);
		zpl += bold(x + 340, 14, 16, 16, seqText, "^FB52,1,0,R");

		if (isMother) {
			zpl += `^FO${x + 12},12^GB168,22,2^FS\n`;
			zpl += bold(x + 16, 16, 16, 16, `MOTHER ${(label.uom || "").toUpperCase()}`, "^FB160,1,0,C");
			zpl += `^FO${x + 48},38^BQN,2,3${zplField(`QA,${label.qr_value}`)}`;
		} else {
			zpl += `^FO${x + 48},28^BQN,2,4${zplField(`QA,${label.qr_value}`)}`;
		}

		let y = 18;
		if (label.item_name_prefix) {
			zpl += bold(x + 188, y, 16, 16, label.item_name_prefix);
			y += 18;
			zpl += bold(x + 188, y, 22, 22, label.item_name_main || label.item_name || "");
			y += 24;
		} else {
			zpl += bold(x + 188, y, 22, 22, label.item_name_main || label.item_name || "");
			y += 26;
		}

		const pack = packagingLine(label);
		if (pack) {
			zpl += bold(x + 188, y, 18, 18, pack);
			y += 22;
		}
		zpl += bold(x + 188, y, 18, 18, `SKU : ${label.sku || ""}`);
		y += 21;
		zpl += bold(x + 188, y, 18, 18, `RCP : ${formatShortDate(label.receipt_date)}`);
		y += 21;
		zpl += bold(x + 188, y, 18, 18, `EXP : ${formatShortDate(label.expiry_date)}`);
		return zpl;
	}

	function buildZplJobs(labels) {
		const jobs = [];
		for (let i = 0; i < labels.length; i += 2) {
			let job = "^XA\n^PW800\n^LL160\n";
			job += singleLabelZpl(labels[i], 0, i + 1);
			if (i + 1 < labels.length) {
				job += singleLabelZpl(labels[i + 1], 400, i + 2);
			}
			jobs.push(job + "^XZ\n");
		}
		return jobs;
	}

	function buildBrowserHtml(labels) {
		const rows = [];
		for (let i = 0; i < labels.length; i += 2) {
			const pair = labels.slice(i, i + 2).map((label, offset) => {
				const isMother = label.label_type === "Mother";
				const seq = label.child_number ? `#${label.child_number}` : String(i + offset + 1);
				const pack = packagingLine(label);
				const qrImg = label.qr_svg_base64
					? `<img src="data:image/svg+xml;base64,${label.qr_svg_base64}" alt="QR ${escapeHtml(label.qr_value)}">`
					: "";
				const badge = isMother
					? `<div class="badge-mother">MOTHER ${escapeHtml((label.uom || "").toUpperCase())}</div>`
					: "";
				const nameHtml = label.item_name_prefix
					? `<div class="item-prefix">${escapeHtml(label.item_name_prefix)}</div><div class="item-main">${escapeHtml(label.item_name_main || "")}</div>`
					: `<div class="item-main">${escapeHtml(label.item_name_main || label.item_name || "")}</div>`;
				return `<article class="lbl ${isMother ? "lbl-mother" : ""}">
					<div class="seq">${escapeHtml(seq)}</div>
					<div class="col-left">${badge}<div class="qr">${qrImg}</div><div class="serial-small">${escapeHtml(label.serial_no || "")}</div></div>
					<div class="col-right">
						${nameHtml}
						${pack ? `<div class="pack-line">${escapeHtml(pack)}</div>` : ""}
						<div class="meta">SKU : ${escapeHtml(label.sku || "")}</div>
						<div class="meta">RCP : ${escapeHtml(formatShortDate(label.receipt_date))}</div>
						<div class="meta">EXP : ${escapeHtml(formatShortDate(label.expiry_date))}</div>
					</div>
				</article>`;
			});
			rows.push(`<section class="row">${pair.join("")}</section>`);
		}
		return `<!doctype html><html lang="id"><head><meta charset="utf-8"><title>Product QR Labels</title><style>
			@page { size: 100mm 20mm; margin: 0; }
			* { box-sizing: border-box; }
			html, body { margin: 0; padding: 0; font-family: Arial, Helvetica, sans-serif; color: #000; }
			.row { width: 100mm; height: 20mm; display: flex; break-after: page; page-break-after: always; }
			.row:last-child { break-after: auto; page-break-after: auto; }
			.lbl { width: 50mm; height: 20mm; position: relative; display: flex; align-items: center; gap: 1.5mm; padding: 1mm 1.5mm; overflow: hidden; background: #fff; }
			.lbl-mother { border: 0.35mm solid #000; }
			.seq { position: absolute; top: 0.8mm; right: 1.4mm; font-size: 5.5pt; font-weight: 700; }
			.col-left { width: 16mm; flex-shrink: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; }
			.badge-mother { font-size: 5pt; font-weight: 900; border: 0.3mm solid #000; padding: 0.2mm 0.8mm; margin-bottom: 0.4mm; text-align: center; line-height: 1; white-space: nowrap; }
			.qr img { width: 13mm; height: 13mm; display: block; }
			.lbl-mother .qr img { width: 11mm; height: 11mm; }
			.serial-small { font-size: 4.8pt; font-weight: 700; margin-top: 0.3mm; line-height: 1; }
			.col-right { flex: 1; min-width: 0; padding-right: 3mm; }
			.item-prefix { font-size: 5.5pt; font-weight: 700; line-height: 1.05; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
			.item-main { font-size: 7.5pt; font-weight: 900; line-height: 1.05; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
			.pack-line { font-size: 6pt; font-weight: 800; line-height: 1.1; margin-top: 0.4mm; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
			.meta { font-size: 5.8pt; font-weight: 700; line-height: 1.1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
			@media screen { body { background: #eee; padding: 8px; } .row { margin-bottom: 6px; box-shadow: 0 1px 3px rgba(0,0,0,.15); } }
		</style></head><body>${rows.join("")}</body></html>`;
	}

	async function printViaBrowser(labels) {
		const html = buildBrowserHtml(labels);
		if (activeFrame) activeFrame.remove();
		const frame = document.createElement("iframe");
		activeFrame = frame;
		frame.title = "Cetak Label Product QR";
		frame.setAttribute("aria-hidden", "true");
		frame.style.cssText = "position:fixed;left:-10000px;top:0;width:1px;height:1px;border:0";
		try {
			await new Promise((resolve, reject) => {
				const timer = setTimeout(() => reject(new Error("Halaman cetak browser tidak selesai dimuat.")), 15000);
				frame.onload = () => {
					clearTimeout(timer);
					resolve();
				};
				frame.onerror = () => {
					clearTimeout(timer);
					reject(new Error("Gagal memuat halaman cetak browser."));
				};
				frame.srcdoc = html;
				document.body.appendChild(frame);
			});
			frame.contentWindow.addEventListener("afterprint", () => frame.remove(), { once: true });
			frame.contentWindow.focus();
			frame.contentWindow.print();
		} catch (error) {
			frame.remove();
			throw error;
		}
	}

	function loadQzTray() {
		if (window.qz) return Promise.resolve(window.qz);
		if (!qzLoading) {
			qzLoading = new Promise((resolve, reject) => {
				const script = document.createElement("script");
				script.src = "/assets/product_qr/js/qz-tray.js";
				script.onload = () => (window.qz ? resolve(window.qz) : reject(new Error("QZ Tray tidak termuat")));
				script.onerror = () => reject(new Error("Pustaka QZ Tray tidak tersedia"));
				document.head.appendChild(script);
			}).catch((error) => {
				qzLoading = null;
				throw error;
			});
		}
		return qzLoading;
	}

	async function connectQzWithTimeout(timeoutSeconds) {
		const qz = await loadQzTray();
		qz.security.setCertificatePromise(
			async () => {
				const response = await fetch("/api/method/product_qr.pr_labels.qz_signing.certificate", {
					credentials: "same-origin",
					cache: "no-store",
				});
				if (!response.ok) throw new Error("Sertifikat QZ Tray belum tersedia atau akses ditolak");
				return (await response.json()).message;
			},
			{ rejectOnFailure: true }
		);
		qz.security.setSignatureAlgorithm("SHA512");
		qz.security.setSignaturePromise(async (request) => {
			const response = await fetch("/api/method/product_qr.pr_labels.qz_signing.sign", {
				method: "POST",
				credentials: "same-origin",
				cache: "no-store",
				headers: {
					"Content-Type": "application/json",
					"X-Frappe-CSRF-Token": frappe.csrf_token || window.csrf_token || "",
				},
				body: JSON.stringify({ request }),
			});
			if (!response.ok) throw new Error("Gagal menandatangani permintaan QZ Tray");
			return (await response.json()).message;
		});

		if (!qz.websocket.isActive()) {
			let timer;
			try {
				await Promise.race([
					qz.websocket.connect({ retries: 0 }),
					new Promise((_, reject) => {
						timer = setTimeout(() => {
							try {
								Promise.resolve(qz.websocket.disconnect()).catch(() => {});
							} catch (_e) {
								/* best effort */
							}
							reject(new Error(`QZ Tray tidak merespons dalam ${timeoutSeconds} detik.`));
						}, timeoutSeconds * 1000);
					}),
				]);
			} finally {
				clearTimeout(timer);
			}
		}
		return qz;
	}

	async function printLabels(payload) {
		const labels = Array.isArray(payload) ? payload : payload?.labels || [];
		if (!labels.length) {
			throw new Error("Tidak ada label untuk dicetak.");
		}
		const prefs = loadPrinterPrefs();
		try {
			const qz = await connectQzWithTimeout(prefs.qzTimeout);
			const printer = prefs.printer || (await qz.printers.getDefault());
			const config = qz.configs.create(printer, { encoding: "UTF-8" });
			await qz.print(config, buildZplJobs(labels));
			frappe.show_alert({
				message: __("{0} label dikirim ke printer {1}.", [labels.length, escapeHtml(printer)]),
				indicator: "green",
			});
			return { qzPrint: true, printer };
		} catch (qzError) {
			console.warn("Product QR QZ print failed, falling back to browser print:", qzError);
			await printViaBrowser(labels);
			frappe.show_alert({
				message: __("Dialog cetak browser dibuka untuk {0} label (pilih printer atau Save as PDF).", [labels.length]),
				indicator: "blue",
			});
			return { browserFallback: true, qzError: qzError?.message || String(qzError) };
		}
	}

	function openMotherUnpackDialog(initialMotherIdentifier, options = {}) {
		ensureStyles();
		let currentMother = null;
		let activeMothers = [];
		let unpackQty = 1;

		const dialog = new frappe.ui.Dialog({
			title: __("Buka Mother Label"),
			size: "large",
			fields: [{ fieldname: "mother_body", fieldtype: "HTML" }],
		});

		const wrapper = dialog.get_field("mother_body").$wrapper;

		async function loadActiveList(search = "") {
			try {
				const res = await frappe.call({
					method: "product_qr.pr_labels.labels.list_active_mothers",
					args: search ? { search } : {},
				});
				activeMothers = res.message || [];
			} catch (_err) {
				activeMothers = [];
			}
			renderPicker(search);
		}

		async function loadMother(identifier) {
			const query = String(identifier || "").trim();
			if (!query) {
				currentMother = null;
				await loadActiveList();
				return;
			}
			wrapper.html(`<div class="p-4 text-center text-muted">${__("Membuka data Mother Label…")}</div>`);
			try {
				const res = await frappe.call({
					method: "product_qr.pr_labels.labels.get_mother_status",
					args: { mother_identifier: query },
				});
				currentMother = res.message;
				unpackQty = Math.min(1, currentMother.remaining_child_qty || 0) || 1;
				renderMother();
			} catch (err) {
				currentMother = null;
				frappe.show_alert({
					message: escapeHtml(err?.message || __("Mother Label tidak ditemukan.")),
					indicator: "red",
				});
				await loadActiveList(query);
			}
		}

		function renderPicker(search = "") {
			const listHtml = activeMothers.length
				? activeMothers
						.map(
							(m) => `<div class="pqr-mother-row" data-pick="${escapeHtml(m.name)}">
								<div>
									<div style="font-weight:700;font-size:14px;">${escapeHtml(m.item_name)}</div>
									<div class="text-muted small">
										${escapeHtml(m.name)} · ${escapeHtml(m.item_code)}
										${m.batch_no ? ` · Batch ${escapeHtml(m.batch_no)}` : ""}
										${m.expiry_date ? ` · EXP ${escapeHtml(formatShortDate(m.expiry_date))}` : ""}
									</div>
								</div>
								<div class="text-right">
									<div>${statusBadgeHtml(m.status)}</div>
									<div class="small mt-1"><strong>Sisa ${m.remaining_child_qty}/${m.child_qty} ${escapeHtml(m.child_uom || "")}</strong> · ${escapeHtml(m.uom || "")}</div>
								</div>
							</div>`
						)
						.join("")
				: `<div class="pqr-soft text-center text-muted small">${__("Belum ada Mother Label aktif yang tersedia.")}</div>`;

			wrapper.html(`
				<div class="d-flex mb-3" style="gap:8px;">
					<input type="text" class="form-control pqr-search-input" value="${escapeHtml(search)}" placeholder="${__("Scan QR Mother atau ketik kode item / PQR-...")}" style="border-radius:10px;height:40px;">
					<button type="button" class="btn btn-primary pqr-search-btn" style="border-radius:10px;padding:0 18px;">${__("Cari")}</button>
				</div>
				<div class="pqr-field-label mb-2">${__("Pilih Mother Label Aktif")}</div>
				${listHtml}
			`);

			const input = wrapper.find(".pqr-search-input");
			const triggerSearch = () => {
				const q = String(input.val() || "").trim();
				if (!q) return loadActiveList("");
				// If exact PQR ID or QR payload, open directly; otherwise filter list.
				if (/^PQR-/i.test(q) || /-S[0-9]+$/i.test(q)) {
					loadMother(q);
				} else {
					loadActiveList(q);
				}
			};
			wrapper.find(".pqr-search-btn").on("click", triggerSearch);
			input.on("keydown", (e) => {
				if (e.key === "Enter") {
					e.preventDefault();
					triggerSearch();
				}
			});
			wrapper.find(".pqr-mother-row").on("click", function () {
				loadMother(this.dataset.pick);
			});
			setTimeout(() => input.focus(), 100);
		}

		function renderMother() {
			const m = currentMother;
			if (!m) return renderPicker();
			const pct = m.child_qty > 0 ? Math.round((m.remaining_child_qty / m.child_qty) * 100) : 0;
			const canUnpack = m.remaining_child_qty > 0;
			const childUom = m.child_uom || "unit";
			unpackQty = canUnpack ? Math.max(1, Math.min(m.remaining_child_qty, unpackQty)) : 0;

			const quickValues = [...new Set([1, 2, 5, m.remaining_child_qty].filter((v) => v >= 1 && v <= m.remaining_child_qty))];

			const historyRows = (m.children || [])
				.map(
					(c) => `<tr>
						<td class="text-center"><input type="checkbox" class="pqr-reprint-child" data-name="${escapeHtml(c.name)}"></td>
						<td><strong>#${c.child_number}</strong></td>
						<td><a href="/app/product-qr-serial/${encodeURIComponent(c.name)}" target="_blank">${escapeHtml(c.name)}</a></td>
						<td class="text-muted small">${escapeHtml(c.creation?.slice(0, 16) || "")}</td>
					</tr>`
				)
				.join("");

			wrapper.html(`
				${
					!initialMotherIdentifier
						? `<div class="mb-2"><button type="button" class="pqr-link-btn pqr-back-list">← ${__("Pilih Mother lain")}</button></div>`
						: ""
				}
				<div class="pqr-card">
					<div class="d-flex justify-content-between align-items-start flex-wrap" style="gap:10px;">
						<div>
							<div style="font-size:17px;font-weight:800;">${escapeHtml(m.item_name)}</div>
							<div class="text-muted small mt-1">
								<strong>${escapeHtml(m.name)}</strong> · ${escapeHtml(m.uom || "Mother")} · ${escapeHtml(m.item_code)}
								${m.batch_no ? ` · Batch <strong>${escapeHtml(m.batch_no)}</strong>` : ""}
								${m.expiry_date ? ` · EXP <strong>${escapeHtml(formatShortDate(m.expiry_date))}</strong>` : ""}
							</div>
						</div>
						<div class="d-flex align-items-center" style="gap:8px;">
							${statusBadgeHtml(m.status)}
							<button type="button" class="pqr-pill-btn pqr-reprint-mother">${__("Cetak Ulang Mother")}</button>
						</div>
					</div>

					<div class="pqr-soft mt-3">
						<div class="d-flex justify-content-between align-items-baseline flex-wrap" style="gap:8px;">
							<div>
								<span class="pqr-big-count">${m.remaining_child_qty}</span>
								<span class="text-muted" style="font-size:14px;font-weight:600;"> / ${m.child_qty} ${escapeHtml(childUom)} tersisa</span>
							</div>
							<div class="text-muted small">
								${__("Sudah keluar")}: <strong>${m.issued_child_qty} ${escapeHtml(childUom)}</strong>
							</div>
						</div>
						<div class="progress mt-2" style="height:8px;border-radius:999px;">
							<div class="progress-bar" role="progressbar" style="width:${pct}%"></div>
						</div>
					</div>

					${
						canUnpack
							? `<div class="mt-3 pt-2">
								<div style="font-weight:700;font-size:14px;margin-bottom:8px;">${__("Mau keluarkan berapa {0}?", [escapeHtml(childUom)])}</div>
								<div class="d-flex align-items-center flex-wrap" style="gap:12px;">
									<div class="pqr-stepper">
										<button type="button" class="pqr-qty-dec">−</button>
										<input type="number" class="pqr-unpack-qty" min="1" max="${m.remaining_child_qty}" step="1" value="${unpackQty}">
										<button type="button" class="pqr-qty-inc">+</button>
									</div>
									<div class="d-flex flex-wrap" style="gap:6px;">
										${quickValues
											.map(
												(v) =>
													`<button type="button" class="pqr-pill-btn ${v === m.remaining_child_qty && v > 1 ? "primary" : ""} pqr-quick-qty" data-qty="${v}">${
														v === m.remaining_child_qty && v > 1 ? __("Semua ({0})", [v]) : v
													}</button>`
											)
											.join("")}
									</div>
									<button type="button" class="btn btn-primary pqr-do-unpack ml-auto" style="border-radius:10px;padding:8px 18px;font-weight:700;">
										${__("Keluarkan & Cetak {0} Label", [unpackQty])}
									</button>
								</div>
								<div class="text-muted small mt-2">${__("Hanya mencetak label untuk jumlah yang dikeluarkan sekarang. Sisa isi otomatis diperbarui.")}</div>
							</div>`
							: `<div class="alert alert-secondary mt-3 mb-0">${__("Isi Mother Label ini sudah habis dikeluarkan.")}</div>`
					}
				</div>

				${
					m.children && m.children.length
						? `<details class="pqr-card" style="padding:12px 16px;">
							<summary style="cursor:pointer;font-weight:700;font-size:13px;">
								${__("Riwayat & Cetak Ulang Label Keluar")} (${m.children.length} ${escapeHtml(childUom)})
							</summary>
							<div class="mt-3">
								<div class="d-flex justify-content-between align-items-center mb-2">
									<span class="text-muted small">${__("Cetak ulang tidak mengurangi sisa Mother Label.")}</span>
									<div>
										<button type="button" class="btn btn-xs btn-default pqr-select-all-children">${__("Pilih Semua")}</button>
										<button type="button" class="btn btn-xs btn-primary pqr-do-reprint-children">${__("Cetak Ulang")}</button>
									</div>
								</div>
								<div class="table-responsive" style="max-height:200px;overflow:auto;">
									<table class="table table-bordered table-sm mb-0">
										<thead><tr><th style="width:32px;"></th><th style="width:55px;">#</th><th>Kode Label</th><th>Waktu Keluar</th></tr></thead>
										<tbody>${historyRows}</tbody>
									</table>
								</div>
							</div>
						</details>`
						: ""
				}
			`);

			function syncUnpackBtn() {
				wrapper.find(".pqr-unpack-qty").val(unpackQty);
				wrapper.find(".pqr-do-unpack").text(__("Keluarkan & Cetak {0} Label", [unpackQty]));
			}

			wrapper.find(".pqr-back-list").on("click", () => {
				currentMother = null;
				loadActiveList("");
			});
			wrapper.find(".pqr-qty-dec").on("click", () => {
				if (unpackQty > 1) {
					unpackQty -= 1;
					syncUnpackBtn();
				}
			});
			wrapper.find(".pqr-qty-inc").on("click", () => {
				if (unpackQty < m.remaining_child_qty) {
					unpackQty += 1;
					syncUnpackBtn();
				}
			});
			wrapper.find(".pqr-unpack-qty").on("input change", function () {
				const v = Math.round(Number(this.value) || 1);
				unpackQty = Math.max(1, Math.min(m.remaining_child_qty, v));
				syncUnpackBtn();
			});
			wrapper.find(".pqr-quick-qty").on("click", function () {
				unpackQty = Number(this.dataset.qty);
				syncUnpackBtn();
			});

			wrapper.find(".pqr-do-unpack").on("click", async function () {
				const btn = $(this);
				if (!Number.isInteger(unpackQty) || unpackQty < 1 || unpackQty > m.remaining_child_qty) {
					frappe.msgprint(__("Masukkan jumlah antara 1 dan {0}.", [m.remaining_child_qty]));
					return;
				}
				btn.prop("disabled", true).text(__("Memproses…"));
				try {
					const res = await frappe.call({
						method: "product_qr.pr_labels.labels.unpack_mother_labels",
						args: { mother_identifier: m.name, qty: unpackQty },
					});
					const result = res.message;
					currentMother = result.mother;
					unpackQty = Math.min(1, currentMother.remaining_child_qty || 0) || 1;
					renderMother();
					if (typeof options.onUnpacked === "function") options.onUnpacked(result);
					await printLabels(result);
				} catch (err) {
					frappe.msgprint({
						title: __("Gagal Mengeluarkan Label"),
						message: escapeHtml(err?.message || String(err)),
						indicator: "red",
					});
					btn.prop("disabled", false);
					syncUnpackBtn();
				}
			});

			wrapper.find(".pqr-reprint-mother").on("click", async function () {
				const btn = $(this);
				btn.prop("disabled", true);
				try {
					const res = await frappe.call({
						method: "product_qr.pr_labels.labels.reprint_labels",
						args: { serial_names: [m.name] },
					});
					await printLabels(res.message);
				} finally {
					btn.prop("disabled", false);
				}
			});

			wrapper.find(".pqr-select-all-children").on("click", () => {
				const boxes = wrapper.find(".pqr-reprint-child");
				const allChecked = boxes.length && boxes.filter(":checked").length === boxes.length;
				boxes.prop("checked", !allChecked);
			});

			wrapper.find(".pqr-do-reprint-children").on("click", async function () {
				const names = wrapper
					.find(".pqr-reprint-child:checked")
					.map((_, el) => el.dataset.name)
					.get();
				if (!names.length) {
					frappe.msgprint(__("Pilih minimal satu label untuk dicetak ulang."));
					return;
				}
				const btn = $(this);
				btn.prop("disabled", true);
				try {
					const res = await frappe.call({
						method: "product_qr.pr_labels.labels.reprint_labels",
						args: { serial_names: names },
					});
					await printLabels(res.message);
				} finally {
					btn.prop("disabled", false);
				}
			});
		}

		dialog.show();
		if (initialMotherIdentifier) {
			loadMother(initialMotherIdentifier);
		} else {
			loadActiveList("");
		}
		return dialog;
	}

	window.product_qr_printer = {
		version: "20261204-3",
		ensureStyles,
		printLabels,
		openMotherUnpackDialog,
		formatShortDate,
		formatNumber,
		statusBadgeHtml,
		statusLabel,
	};
})();
