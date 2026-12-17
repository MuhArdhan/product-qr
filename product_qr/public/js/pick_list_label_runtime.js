// Standalone runtime injected into warehouse_app /gudang Pick List slots.
// Owns all Pick List Barcode Item UI, API calls, and printing via product_qr_printer.

const SLOT_SELECTOR = '[data-product-qr-slot="pick-list-labels"]';
const SETTINGS_SLOT_SELECTOR = '[data-product-qr-slot="pick-list-label-settings"]';
const STYLE_ID = "pqr-pl-runtime-style";
const PRINTER_SCRIPT_URL = "/assets/product_qr/js/pr_label_printer.js?v=20261217-1";
const METHOD_STORAGE_KEY = "product_qr_pl_print_method_v1";
const RAWBT_LANG_STORAGE_KEY = "product_qr_pl_rawbt_lang_v1";
const RAWBT_METHOD_OPTIONS =
	'<option value="qz">QZ Tray (Thermal)</option><option value="rawbt">RawBT Android</option><option value="browser">Browser Print / PDF</option>';
const RAWBT_LANG_OPTIONS =
	'<option value="zpl">ZPL (Standar / 1:1)</option><option value="tspl">TSPL</option>';

function encodeUtf8Base64(text) {
	const bytes = new TextEncoder().encode(String(text ?? ""));
	let binary = "";
	for (let i = 0; i < bytes.length; i += 0x8000) {
		binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
	}
	return btoa(binary);
}

function tsplEscape(value) {
	return String(value ?? "").replace(/["\\\r\n]+/g, " ").trim();
}

function buildUnitTspl(labels, layout) {
	const wMm = Number(layout?.width_mm) || 50;
	const hMm = Number(layout?.height_mm) || 20;
	const cols = Number(layout?.columns) === 1 ? 1 : 2;
	const gapMm = Math.max(0, Number(layout?.gap_mm) || 0);
	const dpi = Number(layout?.dpi) === 300 ? 300 : 203;
	const dpm = dpi / 25.4;
	const totalW = Math.round(cols * wMm + (cols - 1) * gapMm);
	const colW = Math.round(wMm * dpm);
	const colStep = Math.round((wMm + gapMm) * dpm);
	const hDots = Math.round(hMm * dpm);
	const narrow = dpi === 300 ? 3 : 2;
	const bcH = Math.max(36, Math.round(hDots * 0.42));
	const chunks = [];
	for (let i = 0; i < labels.length; i += cols) {
		const lines = [`SIZE ${totalW} mm,${Math.round(hMm)} mm`, "GAP 2 mm,0 mm", "DIRECTION 1", "CLS"];
		for (let c = 0; c < cols; c++) {
			const lbl = labels[i + c];
			if (!lbl) continue;
			const ox = c * colStep;
			const codeVal = tsplEscape(lbl.qr_value || lbl.sku || "");
			const nameStr = tsplEscape(lbl.item_name || lbl.sku || "").slice(0, 22);
			const skuStr = tsplEscape(lbl.sku || codeVal).slice(0, 22);
			const pad = Math.max(8, Math.round(colW * 0.06));
			lines.push(`TEXT ${ox + pad},10,"2",0,1,1,"${nameStr}"`);
			if (layout?.code_format === "QR Code") {
				const cell = Math.max(3, Math.min(6, Math.round((Number(layout?.qr_size_mm) || 14) / 3.5)));
				lines.push(`QRCODE ${ox + pad},36,M,${cell},A,0,M2,S7,"${codeVal}"`);
			} else {
				lines.push(`BARCODE ${ox + pad},38,"128",${bcH},0,0,${narrow},${narrow},"${codeVal}"`);
			}
			lines.push(`TEXT ${ox + pad},${38 + bcH + 8},"2",0,1,1,"${skuStr}"`);
		}
		lines.push("PRINT 1,1", "");
		chunks.push(lines.join("\r\n"));
	}
	return chunks.join("");
}

function sendViaRawBt(payload, lang, lib, layoutsOverride) {
	const labels = Array.isArray(payload) ? payload : payload?.labels || [];
	if (!labels.length) throw new Error("Tidak ada label untuk dicetak.");
	const layouts = lib.normalizeLayouts(layoutsOverride || payload?.layouts);
	const rawCmd =
		lang === "tspl"
			? buildUnitTspl(labels, layouts.unit)
			: lib.buildZplJobsForGroup(labels, "Unit", layouts.unit).join("");
	if (!rawCmd || !rawCmd.trim()) throw new Error("Perintah cetak RawBT kosong.");
	const url = `intent:base64,${encodeUtf8Base64(rawCmd)}#Intent;scheme=rawbt;package=ru.a402d.rawbtprinter;end;`;
	const link = document.createElement("a");
	link.href = url;
	link.style.display = "none";
	document.body.appendChild(link);
	try {
		link.click();
	} finally {
		link.remove();
	}
	return { rawbtPrint: true, lang, url };
}

function loadSavedMethod() {
	try {
		const v = localStorage.getItem(METHOD_STORAGE_KEY);
		if (v === "qz" || v === "rawbt" || v === "browser") return v;
	} catch {}
	return "qz";
}

function loadSavedRawBtLang() {
	try {
		const v = localStorage.getItem(RAWBT_LANG_STORAGE_KEY);
		if (v === "zpl" || v === "tspl") return v;
	} catch {}
	return "zpl";
}
const UNIT_FIELDS = [
	{ key: "code_format", label: "Format Kode", type: "select", options: ["Barcode 1D (Code 128)", "QR Code"] },
	{ key: "width_mm", label: "Lebar Label (mm)", type: "number", step: "0.5" },
	{ key: "height_mm", label: "Tinggi Label (mm)", type: "number", step: "0.5" },
	{ key: "columns", label: "Kolom per Baris", type: "select", options: ["1", "2"] },
	{ key: "gap_mm", label: "Jarak / Gap (mm)", type: "number", step: "0.5" },
	{ key: "dpi", label: "DPI Printer", type: "select", options: ["203", "300"] },
	{ key: "margin_mm", label: "Margin (mm)", type: "number", step: "0.5" },
	{ key: "qr_size_mm", label: "Ukuran QR (mm)", type: "number", step: "0.5" },
	{ key: "qr_x_mm", label: "Offset QR X (mm)", type: "number", step: "0.5" },
	{ key: "qr_y_mm", label: "Offset QR Y (mm)", type: "number", step: "0.5" },
	{ key: "text_x_mm", label: "Offset Teks X (mm)", type: "number", step: "0.5" },
	{ key: "text_y_mm", label: "Offset Teks Y (mm)", type: "number", step: "0.5" },
	{ key: "product_font_pt", label: "Font Nama (pt)", type: "number", step: "0.1" },
	{ key: "detail_font_pt", label: "Font Detail (pt)", type: "number", step: "0.1" },
	{ key: "footer", label: "Catatan Bawah", type: "text" },
];

let started = false;
let printerLoading = null;
let activeModal = null;

function csrfToken() {
	return window.frappe?.csrf_token || window.csrf_token || "";
}

async function apiCall(method, args = {}, post = false) {
	const url = `/api/method/product_qr.pr_labels.labels.${method}`;
	let response;
	if (post) {
		const body = new URLSearchParams();
		for (const [k, v] of Object.entries(args)) {
			body.set(k, typeof v === "object" ? JSON.stringify(v) : String(v ?? ""));
		}
		response = await fetch(url, {
			method: "POST",
			credentials: "same-origin",
			headers: {
				Accept: "application/json",
				"Content-Type": "application/x-www-form-urlencoded",
				"X-Frappe-CSRF-Token": csrfToken(),
			},
			body,
		});
	} else {
		const qs = new URLSearchParams();
		for (const [k, v] of Object.entries(args)) {
			qs.set(k, String(v ?? ""));
		}
		response = await fetch(`${url}?${qs}`, {
			method: "GET",
			credentials: "same-origin",
			headers: { Accept: "application/json" },
		});
	}
	const raw = await response.text();
	let data = {};
	try {
		data = raw ? JSON.parse(raw) : {};
	} catch {
		throw new Error(`Respons server tidak valid (HTTP ${response.status}).`);
	}
	if (!response.ok) {
		let msg = data.message || data.exc_type || `Gagal memuat (${response.status})`;
		try {
			const msgs = JSON.parse(data._server_messages || "[]").map((m) => JSON.parse(m));
			const err = msgs.filter((m) => m.raise_exception).pop() || msgs.at(-1);
			if (err?.message) msg = err.message;
		} catch {}
		throw new Error(String(msg).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim());
	}
	return data.message;
}

function loadPrinterLib() {
	if (window.product_qr_printer?.printLabels) return Promise.resolve(window.product_qr_printer);
	if (!printerLoading) {
		printerLoading = new Promise((resolve, reject) => {
			const s = document.createElement("script");
			s.src = PRINTER_SCRIPT_URL;
			s.onload = () =>
				window.product_qr_printer?.printLabels
					? resolve(window.product_qr_printer)
					: reject(new Error("Library cetak Product QR gagal termuat."));
			s.onerror = () => reject(new Error("File pr_label_printer.js tidak dapat diakses."));
			document.head.appendChild(s);
		}).catch((err) => {
			printerLoading = null;
			throw err;
		});
	}
	return printerLoading;
}

function ensureStyles() {
	if (document.getElementById(STYLE_ID)) return;
	const style = document.createElement("style");
	style.id = STYLE_ID;
	style.textContent = `
.pqr-pl-trigger{
  display:inline-flex;align-items:center;gap:6px;height:30px;padding:0 10px;
  border-radius:7px;border:1px solid #cbd5e1;background:#ffffff;color:#0f172a;
  font-size:12px;font-weight:600;cursor:pointer;line-height:1;white-space:nowrap;
  transition:background .15s,border-color .15s,color .15s;
}
.pqr-pl-trigger:hover{background:#eff6ff;border-color:#2563eb;color:#1d4ed8}
.pqr-pl-trigger svg{width:14px;height:14px;flex:none}
.pqr-pl-backdrop{
  position:fixed;inset:0;z-index:10050;background:rgba(15,23,42,.52);
  display:flex;align-items:center;justify-content:center;padding:16px;
}
.pqr-pl-dialog{
  width:min(760px,100%);max-height:90vh;display:flex;flex-direction:column;
  background:#ffffff;color:#0f172a;border-radius:12px;border:1px solid #e2e8f0;
  box-shadow:0 20px 50px rgba(15,23,42,.22);overflow:hidden;font-family:inherit;
}
.pqr-pl-head{
  display:flex;align-items:center;justify-content:space-between;gap:12px;
  padding:14px 18px;border-bottom:1px solid #e2e8f0;background:#f8fafc;
}
.pqr-pl-head h3{margin:0;font-size:16px;font-weight:700;color:#0f172a}
.pqr-pl-sub{margin:2px 0 0;font-size:12px;color:#475569}
.pqr-pl-close{
  width:32px;height:32px;border-radius:8px;border:1px solid #cbd5e1;background:#fff;
  color:#334155;cursor:pointer;display:grid;place-items:center;
}
.pqr-pl-close:hover{background:#f1f5f9;color:#0f172a}
.pqr-pl-body{padding:14px 18px;overflow:auto;flex:1}
.pqr-pl-printer-bar{
  display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:12px;
  padding:10px 12px;border-radius:8px;background:#f8fafc;border:1px solid #e2e8f0;font-size:12.5px;
}
.pqr-pl-printer-bar label{font-weight:600;color:#334155}
.pqr-pl-printer-bar select{
  height:32px;padding:0 8px;border-radius:6px;border:1px solid #cbd5e1;background:#fff;
  color:#0f172a;font-size:12.5px;min-width:140px;
}
.pqr-pl-btn{
  display:inline-flex;align-items:center;justify-content:center;gap:6px;
  height:34px;padding:0 12px;border-radius:8px;font-size:13px;font-weight:600;
  cursor:pointer;border:1px solid #cbd5e1;background:#fff;color:#0f172a;
}
.pqr-pl-btn:hover:not(:disabled){background:#f1f5f9}
.pqr-pl-btn:disabled{opacity:.5;cursor:not-allowed}
.pqr-pl-btn.primary{background:#1d4ed8;border-color:#1d4ed8;color:#fff}
.pqr-pl-btn.primary:hover:not(:disabled){background:#1e40af}
.pqr-pl-btn.sm{height:30px;padding:0 9px;font-size:12px}
.pqr-pl-table{width:100%;border-collapse:collapse;font-size:13px}
.pqr-pl-table th,.pqr-pl-table td{padding:9px 8px;border-bottom:1px solid #e2e8f0;text-align:left;vertical-align:middle}
.pqr-pl-table th{font-size:11.5px;text-transform:uppercase;letter-spacing:.03em;color:#475569;background:#f8fafc}
.pqr-pl-code{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;color:#475569}
.pqr-pl-name{font-weight:600;color:#0f172a}
.pqr-pl-qty-input{
  width:76px;height:32px;padding:0 8px;border-radius:6px;border:1px solid #cbd5e1;
  font-size:13px;font-weight:600;text-align:right;font-variant-numeric:tabular-nums;
}
.pqr-pl-pill{
  display:inline-block;padding:2px 7px;border-radius:999px;font-size:11px;font-weight:700;
  background:#dcfce7;color:#166534;
}
.pqr-pl-status{
  margin-top:10px;padding:9px 12px;border-radius:8px;font-size:12.5px;display:none;
}
.pqr-pl-status.show{display:block}
.pqr-pl-status.ok{background:#ecfdf5;color:#065f46;border:1px solid #a7f3d0}
.pqr-pl-status.err{background:#fef2f2;color:#991b1b;border:1px solid #fecaca}
.pqr-pl-status.info{background:#eff6ff;color:#1e40af;border:1px solid #bfdbfe}
.pqr-pl-foot{
  display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;
  padding:12px 18px;border-top:1px solid #e2e8f0;background:#f8fafc;
}
.pqr-pl-foot-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.pqr-st-card{
  background:#fff;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;
}
.pqr-st-head{
  display:flex;align-items:center;justify-content:space-between;gap:12px;
  padding:15px 20px;border-bottom:1px solid #e2e8f0;
}
.pqr-st-head h2{margin:0;font-size:15px;font-weight:700;color:#0f172a}
.pqr-st-head p{margin:2px 0 0;font-size:12.5px;color:#64748b}
.pqr-st-body{padding:18px 20px}
.pqr-st-grid{
  display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:12px;margin-top:12px;
}
.pqr-st-field{display:flex;flex-direction:column;gap:5px;min-width:0}
.pqr-st-field label{font-size:12px;font-weight:600;color:#334155}
.pqr-st-field input,.pqr-st-field select{
  height:34px;padding:0 10px;border-radius:7px;border:1px solid #cbd5e1;
  background:#fff;color:#0f172a;font-size:13px;width:100%;box-sizing:border-box;
}
.pqr-st-field input:disabled,.pqr-st-field select:disabled{background:#f8fafc;color:#64748b}
.pqr-st-foot{
  display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;
  padding:12px 20px;border-top:1px solid #e2e8f0;background:#f8fafc;
}
`;
	document.head.appendChild(style);
}

function closeModal() {
	if (!activeModal) return;
	document.removeEventListener("keydown", activeModal.onKeyDown);
	activeModal.backdrop.remove();
	activeModal = null;
}

async function openPickListLabelDialog(pickListName) {
	closeModal();
	ensureStyles();

	const backdrop = document.createElement("div");
	backdrop.className = "pqr-pl-backdrop";
	backdrop.setAttribute("role", "dialog");
	backdrop.setAttribute("aria-modal", "true");

	const dialog = document.createElement("div");
	dialog.className = "pqr-pl-dialog";

	const head = document.createElement("div");
	head.className = "pqr-pl-head";
	const headLeft = document.createElement("div");
	const title = document.createElement("h3");
	title.textContent = "Cetak Barcode Item";
	const sub = document.createElement("p");
	sub.className = "pqr-pl-sub";
	sub.textContent = `Pick List ${pickListName}`;
	headLeft.append(title, sub);
	const closeBtn = document.createElement("button");
	closeBtn.type = "button";
	closeBtn.className = "pqr-pl-close";
	closeBtn.setAttribute("aria-label", "Tutup dialog cetak");
	closeBtn.innerHTML =
		'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>';
	head.append(headLeft, closeBtn);

	const body = document.createElement("div");
	body.className = "pqr-pl-body";

	const printerBar = document.createElement("div");
	printerBar.className = "pqr-pl-printer-bar";
	const methodLabel = document.createElement("label");
	methodLabel.textContent = "Metode:";
	const methodSelect = document.createElement("select");
	methodSelect.innerHTML = RAWBT_METHOD_OPTIONS;
	methodSelect.value = loadSavedMethod();

	const langSelect = document.createElement("select");
	langSelect.innerHTML = RAWBT_LANG_OPTIONS;
	langSelect.value = loadSavedRawBtLang();

	const printerSelect = document.createElement("select");
	printerSelect.innerHTML = '<option value="">Printer default QZ</option>';
	const detectBtn = document.createElement("button");
	detectBtn.type = "button";
	detectBtn.className = "pqr-pl-btn sm";
	detectBtn.textContent = "Cari Printer";
	printerBar.append(methodLabel, methodSelect, langSelect, printerSelect, detectBtn);

	const contentWrap = document.createElement("div");
	contentWrap.textContent = "Memuat daftar item Pick List...";

	const statusEl = document.createElement("div");
	statusEl.className = "pqr-pl-status";
	statusEl.setAttribute("role", "status");

	body.append(printerBar, contentWrap, statusEl);

	const foot = document.createElement("div");
	foot.className = "pqr-pl-foot";
	const summaryEl = document.createElement("span");
	summaryEl.className = "pqr-pl-sub";
	const footActions = document.createElement("div");
	footActions.className = "pqr-pl-foot-actions";
	const reprintBtn = document.createElement("button");
	reprintBtn.type = "button";
	reprintBtn.className = "pqr-pl-btn";
	reprintBtn.style.display = "none";
	const printBtn = document.createElement("button");
	printBtn.type = "button";
	printBtn.className = "pqr-pl-btn primary";
	printBtn.disabled = true;
	printBtn.textContent = "Terbitkan & Cetak";
	footActions.append(reprintBtn, printBtn);
	foot.append(summaryEl, footActions);

	dialog.append(head, body, foot);
	backdrop.append(dialog);
	document.body.append(backdrop);

	const onKeyDown = (e) => {
		if (e.key === "Escape") closeModal();
	};
	document.addEventListener("keydown", onKeyDown);
	closeBtn.addEventListener("click", closeModal);
	backdrop.addEventListener("click", (e) => {
		if (e.target === backdrop) closeModal();
	});
	activeModal = { backdrop, onKeyDown };

	function setStatus(text, kind = "info") {
		statusEl.textContent = text || "";
		statusEl.className = text ? `pqr-pl-status show ${kind}` : "pqr-pl-status";
	}

	function syncMethodUI() {
		const isQz = methodSelect.value === "qz";
		const isRawBt = methodSelect.value === "rawbt";
		printerSelect.style.display = isQz ? "" : "none";
		detectBtn.style.display = isQz ? "" : "none";
		langSelect.style.display = isRawBt ? "" : "none";
		try {
			localStorage.setItem(METHOD_STORAGE_KEY, methodSelect.value);
		} catch {}
	}
	methodSelect.addEventListener("change", syncMethodUI);
	langSelect.addEventListener("change", () => {
		try {
			localStorage.setItem(RAWBT_LANG_STORAGE_KEY, langSelect.value);
		} catch {}
	});
	syncMethodUI();

	let state = null;
	let rowStates = [];
	let busy = false;

	function syncSummary() {
		const selected = rowStates.filter((r) => r.checked && r.count > 0);
		const total = selected.reduce((sum, r) => sum + r.count, 0);
		summaryEl.textContent = selected.length
			? `${selected.length} baris dipilih · Total ${total} Barcode Item`
			: "Pilih minimal 1 baris item.";
		printBtn.disabled = busy || !state?.can_create || total <= 0 || total > 500;
		printBtn.textContent = busy
			? "Memproses..."
			: total > 500
				? "Maksimal 500 label"
				: `Terbitkan & Cetak (${total} Label)`;
		if (state?.issued_count > 0) {
			reprintBtn.style.display = "";
			reprintBtn.disabled = busy;
			reprintBtn.textContent = `Cetak Ulang (${state.issued_count})`;
		} else {
			reprintBtn.style.display = "none";
		}
	}

	function renderTable() {
		contentWrap.replaceChildren();
		if (!state?.rows?.length) {
			const p = document.createElement("p");
			p.className = "pqr-pl-sub";
			p.textContent = "Pick List tidak memiliki baris item.";
			contentWrap.append(p);
			syncSummary();
			return;
		}
		const table = document.createElement("table");
		table.className = "pqr-pl-table";
		table.innerHTML =
			'<thead><tr><th style="width:32px"></th><th>Item</th><th>Qty</th><th>Batch / EXP</th><th style="width:110px">Jml Label</th></tr></thead>';
		const tbody = document.createElement("tbody");
		rowStates = state.rows.map((row) => ({
			row,
			checked: true,
			count: Number(row.default_label_count) || 1,
		}));

		for (const item of rowStates) {
			const tr = document.createElement("tr");

			const tdCheck = document.createElement("td");
			const cb = document.createElement("input");
			cb.type = "checkbox";
			cb.checked = item.checked;
			cb.addEventListener("change", () => {
				item.checked = cb.checked;
				qtyInput.disabled = !cb.checked;
				syncSummary();
			});
			tdCheck.append(cb);

			const tdItem = document.createElement("td");
			const nm = document.createElement("div");
			nm.className = "pqr-pl-name";
			nm.textContent = item.row.item_name || item.row.item_code;
			const cd = document.createElement("div");
			cd.className = "pqr-pl-code";
			cd.textContent = item.row.item_code;
			tdItem.append(nm, cd);
			if (item.row.issued_count > 0) {
				const pill = document.createElement("span");
				pill.className = "pqr-pl-pill";
				pill.textContent = `Sudah cetak: ${item.row.issued_count}`;
				tdItem.append(pill);
			}

			const tdQty = document.createElement("td");
			tdQty.textContent = `${item.row.qty} ${item.row.uom || item.row.stock_uom || ""}`.trim();

			const tdBatch = document.createElement("td");
			tdBatch.textContent = [item.row.batch_no, item.row.expiry_date ? `EXP ${item.row.expiry_date}` : ""]
				.filter(Boolean)
				.join(" · ") || "-";

			const tdCount = document.createElement("td");
			const qtyInput = document.createElement("input");
			qtyInput.type = "number";
			qtyInput.min = "1";
			qtyInput.max = "500";
			qtyInput.step = "1";
			qtyInput.className = "pqr-pl-qty-input";
			qtyInput.value = String(item.count);
			qtyInput.addEventListener("input", () => {
				const n = Math.floor(Number(qtyInput.value));
				item.count = Number.isFinite(n) && n >= 1 ? Math.min(n, 500) : 0;
				syncSummary();
			});
			tdCount.append(qtyInput);

			tr.append(tdCheck, tdItem, tdQty, tdBatch, tdCount);
			tbody.append(tr);
		}
		table.append(tbody);
		contentWrap.append(table);
		syncSummary();
	}

	async function loadPrinters(silent = false) {
		try {
			const lib = await loadPrinterLib();
			const prefs = lib.loadPrinterPrefs();
			if (prefs.unitPrinter && ![...printerSelect.options].some((o) => o.value === prefs.unitPrinter)) {
				const opt = document.createElement("option");
				opt.value = opt.textContent = prefs.unitPrinter;
				printerSelect.append(opt);
				printerSelect.value = prefs.unitPrinter;
			}
			if (silent) return;
			detectBtn.disabled = true;
			detectBtn.textContent = "Mencari...";
			const { printers, defaultPrinter } = await lib.inspectQzPrinters(prefs.qzTimeout || 5);
			printerSelect.replaceChildren();
			const defOpt = document.createElement("option");
			defOpt.value = "";
			defOpt.textContent = defaultPrinter ? `Default QZ (${defaultPrinter})` : "Printer default QZ";
			printerSelect.append(defOpt);
			for (const name of printers) {
				const opt = document.createElement("option");
				opt.value = opt.textContent = name;
				printerSelect.append(opt);
			}
			if (prefs.unitPrinter && printers.includes(prefs.unitPrinter)) {
				printerSelect.value = prefs.unitPrinter;
			}
			setStatus(`Terhubung ke QZ Tray (${printers.length} printer ditemukan).`, "ok");
		} catch (err) {
			if (!silent) setStatus(`QZ Tray tidak terhubung: ${err.message || err}. Bisa gunakan Browser Print / PDF.`, "err");
		} finally {
			detectBtn.disabled = false;
			detectBtn.textContent = "Cari Printer";
		}
	}

	detectBtn.addEventListener("click", () => loadPrinters(false));
	printerSelect.addEventListener("change", async () => {
		try {
			const lib = await loadPrinterLib();
			const prefs = lib.loadPrinterPrefs();
			lib.savePrinterPrefs({ ...prefs, unitPrinter: printerSelect.value });
		} catch {}
	});

	async function executePrint(payload) {
		const lib = await loadPrinterLib();
		if (methodSelect.value === "rawbt") {
			const res = sendViaRawBt(payload, langSelect.value, lib);
			setStatus(`Dikirim ke RawBT Android (${res.lang.toUpperCase()}) untuk ${payload.labels?.length || 0} Barcode Item.`, "ok");
			return;
		}
		const forceBrowser = methodSelect.value === "browser";
		const result = await lib.printLabels(payload, {
			forceBrowser,
			unitPrinter: printerSelect.value || undefined,
		});
		if (result?.qzPrint) {
			setStatus(`Berhasil dikirim ke printer QZ: ${(result.destinations || []).join(" | ")}`, "ok");
		} else {
			setStatus(`Dialog cetak browser dibuka untuk ${payload.labels?.length || 0} Barcode Item.`, "info");
		}
	}

	printBtn.addEventListener("click", async () => {
		if (busy || !state) return;
		const plans = rowStates
			.filter((r) => r.checked && r.count > 0)
			.map((r) => ({ row_name: r.row.row_name, label_count: r.count }));
		if (!plans.length) return;
		busy = true;
		syncSummary();
		setStatus("Menerbitkan Product QR Serial & mengirim ke printer...", "info");
		try {
			const res = await apiCall("issue_pick_list_unit_labels", { pick_list_name: pickListName, plans }, true);
			await executePrint(res);
			state = await apiCall("get_pick_list_label_data", { pick_list_name: pickListName }, false);
			renderTable();
		} catch (err) {
			setStatus(err.message || String(err), "err");
		} finally {
			busy = false;
			syncSummary();
		}
	});

	reprintBtn.addEventListener("click", async () => {
		if (busy || !state?.issued_serial_names?.length) return;
		busy = true;
		syncSummary();
		setStatus("Memuat ulang label tersimpan...", "info");
		try {
			const res = await apiCall("reprint_labels", { serial_names: state.issued_serial_names }, true);
			await executePrint(res);
		} catch (err) {
			setStatus(err.message || String(err), "err");
		} finally {
			busy = false;
			syncSummary();
		}
	});

	try {
		await loadPrinters(true);
		state = await apiCall("get_pick_list_label_data", { pick_list_name: pickListName }, false);
		sub.textContent = [
			`Pick List ${state.pick_list}`,
			state.fulfillment_group || "",
			`${state.rows.length} baris item`,
		]
			.filter(Boolean)
			.join(" · ");
		renderTable();
	} catch (err) {
		contentWrap.textContent = "";
		setStatus(err.message || String(err), "err");
		syncSummary();
	}
}

function mountSlot(slot) {
	const plName = String(slot.dataset.pickList || "").trim();
	if (!plName) {
		slot.replaceChildren();
		return;
	}
	if (slot.dataset.pqrMounted === plName && slot.firstElementChild) return;
	slot.dataset.pqrMounted = plName;
	const btn = document.createElement("button");
	btn.type = "button";
	btn.className = "pqr-pl-trigger";
	btn.title = "Cetak Barcode Item dari Pick List ini";
	btn.innerHTML =
		'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 5v14M7 5v14M11 5v14M16 5v14M20 5v14"/></svg><span>Cetak Barcode Item</span>';
	btn.addEventListener("click", () => openPickListLabelDialog(plName));
	slot.replaceChildren(btn);
}

function mountSettingsSlot(slot) {
	if (slot.dataset.pqrSettingsMounted === "1" && slot.firstElementChild) return;
	slot.dataset.pqrSettingsMounted = "1";

	const card = document.createElement("section");
	card.className = "pqr-st-card";

	const head = document.createElement("div");
	head.className = "pqr-st-head";
	const headLeft = document.createElement("div");
	const h2 = document.createElement("h2");
	h2.textContent = "Pengaturan Label Barcode Item";
	const sub = document.createElement("p");
	sub.textContent = "Atur printer dan ukuran/layout label Barcode Item dari Product QR Settings.";
	headLeft.append(h2, sub);
	head.append(headLeft);

	const body = document.createElement("div");
	body.className = "pqr-st-body";

	const printerBar = document.createElement("div");
	printerBar.className = "pqr-pl-printer-bar";
	const mLabel = document.createElement("label");
	mLabel.textContent = "Metode:";
	const methodSel = document.createElement("select");
	methodSel.innerHTML = RAWBT_METHOD_OPTIONS;
	methodSel.value = loadSavedMethod();
	const langSel = document.createElement("select");
	langSel.innerHTML = RAWBT_LANG_OPTIONS;
	langSel.value = loadSavedRawBtLang();
	const printerSel = document.createElement("select");
	printerSel.innerHTML = '<option value="">Printer default QZ</option>';
	const findBtn = document.createElement("button");
	findBtn.type = "button";
	findBtn.className = "pqr-pl-btn sm";
	findBtn.textContent = "Cari Printer";
	printerBar.append(mLabel, methodSel, langSel, printerSel, findBtn);

	const grid = document.createElement("div");
	grid.className = "pqr-st-grid";
	const inputs = {};
	for (const f of UNIT_FIELDS) {
		const wrap = document.createElement("div");
		wrap.className = "pqr-st-field";
		const lbl = document.createElement("label");
		lbl.textContent = f.label;
		let el;
		if (f.type === "select") {
			el = document.createElement("select");
			for (const optVal of f.options) {
				const opt = document.createElement("option");
				opt.value = opt.textContent = optVal;
				el.append(opt);
			}
		} else {
			el = document.createElement("input");
			el.type = f.type;
			if (f.step) el.step = f.step;
		}
		el.disabled = true;
		inputs[f.key] = el;
		wrap.append(lbl, el);
		grid.append(wrap);
	}

	const statusEl = document.createElement("div");
	statusEl.className = "pqr-pl-status";
	statusEl.setAttribute("role", "status");
	body.append(printerBar, grid, statusEl);

	const foot = document.createElement("div");
	foot.className = "pqr-st-foot";
	const leftActions = document.createElement("div");
	leftActions.className = "pqr-pl-foot-actions";
	const testBtn = document.createElement("button");
	testBtn.type = "button";
	testBtn.className = "pqr-pl-btn";
	testBtn.textContent = "Test Print";
	const resetBtn = document.createElement("button");
	resetBtn.type = "button";
	resetBtn.className = "pqr-pl-btn";
	resetBtn.textContent = "Reset Default";
	resetBtn.disabled = true;
	leftActions.append(testBtn, resetBtn);

	const saveBtn = document.createElement("button");
	saveBtn.type = "button";
	saveBtn.className = "pqr-pl-btn primary";
	saveBtn.textContent = "Simpan Layout";
	saveBtn.disabled = true;
	foot.append(leftActions, saveBtn);

	card.append(head, body, foot);
	slot.replaceChildren(card);

	let state = null;
	let busy = false;

	function setStatus(text, kind = "info") {
		statusEl.textContent = text || "";
		statusEl.className = text ? `pqr-pl-status show ${kind}` : "pqr-pl-status";
	}

	function syncMethod() {
		const isQz = methodSel.value === "qz";
		const isRawBt = methodSel.value === "rawbt";
		printerSel.style.display = isQz ? "" : "none";
		findBtn.style.display = isQz ? "" : "none";
		langSel.style.display = isRawBt ? "" : "none";
		try {
			localStorage.setItem(METHOD_STORAGE_KEY, methodSel.value);
		} catch {}
	}
	methodSel.addEventListener("change", syncMethod);
	langSel.addEventListener("change", () => {
		try {
			localStorage.setItem(RAWBT_LANG_STORAGE_KEY, langSel.value);
		} catch {}
	});
	syncMethod();

	function populate(unitData, writable) {
		const fallback = state?.defaults?.unit || {};
		for (const f of UNIT_FIELDS) {
			const val = unitData?.[f.key] ?? fallback[f.key] ?? "";
			inputs[f.key].value = String(val);
			inputs[f.key].disabled = !writable;
		}
		resetBtn.disabled = !writable || busy;
		saveBtn.disabled = !writable || busy;
	}

	function collectUnit() {
		const fallback = state?.defaults?.unit || {};
		const out = {};
		for (const f of UNIT_FIELDS) {
			const raw = inputs[f.key].value;
			if (f.key === "footer" || f.key === "code_format") out[f.key] = String(raw || "").trim();
			else if (f.key === "dpi" || f.key === "columns") out[f.key] = Math.round(Number(raw) || Number(fallback[f.key]) || 1);
			else {
				const n = Number(raw);
				out[f.key] = Number.isFinite(n) ? n : Number(fallback[f.key]) || 0;
			}
		}
		return out;
	}

	async function loadPrinters(silent = false) {
		try {
			const lib = await loadPrinterLib();
			const prefs = lib.loadPrinterPrefs();
			if (prefs.unitPrinter && ![...printerSel.options].some((o) => o.value === prefs.unitPrinter)) {
				const opt = document.createElement("option");
				opt.value = opt.textContent = prefs.unitPrinter;
				printerSel.append(opt);
				printerSel.value = prefs.unitPrinter;
			}
			if (silent) return;
			findBtn.disabled = true;
			findBtn.textContent = "Mencari...";
			const { printers, defaultPrinter } = await lib.inspectQzPrinters(prefs.qzTimeout || 5);
			printerSel.replaceChildren();
			const defOpt = document.createElement("option");
			defOpt.value = "";
			defOpt.textContent = defaultPrinter ? `Default QZ (${defaultPrinter})` : "Printer default QZ";
			printerSel.append(defOpt);
			for (const name of printers) {
				const opt = document.createElement("option");
				opt.value = opt.textContent = name;
				printerSel.append(opt);
			}
			if (prefs.unitPrinter && printers.includes(prefs.unitPrinter)) printerSel.value = prefs.unitPrinter;
			setStatus(`Terhubung ke QZ Tray (${printers.length} printer ditemukan).`, "ok");
		} catch (err) {
			if (!silent) setStatus(`QZ Tray tidak terhubung: ${err.message || err}.`, "err");
		} finally {
			findBtn.disabled = false;
			findBtn.textContent = "Cari Printer";
		}
	}

	findBtn.addEventListener("click", () => loadPrinters(false));
	printerSel.addEventListener("change", async () => {
		try {
			const lib = await loadPrinterLib();
			const prefs = lib.loadPrinterPrefs();
			lib.savePrinterPrefs({ ...prefs, unitPrinter: printerSel.value });
			setStatus("Printer default disimpan di browser ini.", "ok");
		} catch {}
	});

	resetBtn.addEventListener("click", () => {
		if (!state?.defaults?.unit || busy) return;
		populate(state.defaults.unit, !!state.can_write);
		setStatus("Nilai dikembalikan ke default. Klik Simpan Layout untuk menerapkan.", "info");
	});

	saveBtn.addEventListener("click", async () => {
		if (!state?.can_write || busy) return;
		busy = true;
		saveBtn.disabled = true;
		saveBtn.textContent = "Menyimpan...";
		try {
			const res = await apiCall("save_label_layout_settings", { layouts: { unit: collectUnit() } }, true);
			state.layouts = res.layouts;
			populate(res.layouts.unit, !!res.can_write);
			setStatus("Pengaturan layout Barcode Item tersimpan ke Product QR Settings.", "ok");
		} catch (err) {
			setStatus(err.message || String(err), "err");
		} finally {
			busy = false;
			saveBtn.textContent = "Simpan Layout";
			saveBtn.disabled = !state?.can_write;
			resetBtn.disabled = !state?.can_write;
		}
	});

	testBtn.addEventListener("click", async () => {
		if (busy) return;
		busy = true;
		testBtn.disabled = true;
		testBtn.textContent = "Mencetak...";
		try {
			const payload = await apiCall("get_test_label_payload", { kind: "Unit" }, false);
			const draftLayouts = {
				...(payload?.layouts || state?.layouts || {}),
				unit: collectUnit(),
			};
			const lib = await loadPrinterLib();
			if (methodSel.value === "rawbt") {
				const res = sendViaRawBt(payload, langSel.value, lib, draftLayouts);
				setStatus(`Test Print dikirim ke RawBT Android (${res.lang.toUpperCase()}).`, "ok");
			} else {
				const res = await lib.printLabels(payload, {
					layouts: draftLayouts,
					forceBrowser: methodSel.value === "browser",
					unitPrinter: printerSel.value || undefined,
				});
				setStatus(
					res?.qzPrint
						? `Test Print terkirim ke QZ: ${(res.destinations || []).join(" | ")}`
						: "Dialog cetak browser dibuka untuk Test Print Barcode Item.",
					res?.qzPrint ? "ok" : "info"
				);
			}
		} catch (err) {
			setStatus(err.message || String(err), "err");
		} finally {
			busy = false;
			testBtn.disabled = false;
			testBtn.textContent = "Test Print";
		}
	});

	(async () => {
		await loadPrinters(true);
		try {
			state = await apiCall("get_label_layout_settings", {}, false);
			if (!state?.available || !state?.can_read) {
				setStatus("Tidak memiliki izin membaca Product QR Settings.", "err");
				return;
			}
			populate(state.layouts?.unit, !!state.can_write);
			if (!state.can_write) {
				setStatus("Mode baca saja. Hanya Stock Manager atau System Manager yang dapat mengubah layout.", "info");
			}
		} catch (err) {
			setStatus(err.message || String(err), "err");
		}
	})();
}

export function start() {
	if (started) return;
	started = true;
	ensureStyles();
	const sync = () => {
		for (const slot of document.querySelectorAll(SLOT_SELECTOR)) {
			mountSlot(slot);
		}
		for (const slot of document.querySelectorAll(SETTINGS_SLOT_SELECTOR)) {
			mountSettingsSlot(slot);
		}
	};
	const observer = new MutationObserver(sync);
	observer.observe(document.body, {
		childList: true,
		subtree: true,
		attributes: true,
		attributeFilter: ["data-pick-list", "data-product-qr-slot"],
	});
	sync();
}
