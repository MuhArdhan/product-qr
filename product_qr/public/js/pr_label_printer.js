/* Poka-Yoke QZ Tray ZPL + Browser Print Fallback + Mother Partial-Unpack + Local Printer Dialog */
(function () {
	const WO_LAYOUT_KEY = "product_qr:wo_label_layout:v1";
	const DESK_PRINTER_KEY = "product_qr:desk_printers:v1";

	const DEFAULT_LAYOUTS = {
		unit: {
			width_mm: 50,
			height_mm: 20,
			columns: 2,
			gap_mm: 0,
			dpi: 203,
			margin_mm: 0,
			code_format: "Barcode 1D (Code 128)",
			qr_size_mm: 16,
			qr_x_mm: 0,
			qr_y_mm: 0,
			text_x_mm: 0,
			text_y_mm: 0,
			product_font_pt: 9.22,
			detail_font_pt: 7.45,
			footer: "",
		},
		mother: {
			width_mm: 60,
			height_mm: 40,
			columns: 1,
			gap_mm: 0,
			dpi: 203,
			margin_mm: 2,
			qr_size_mm: 22,
			qr_x_mm: 0,
			qr_y_mm: 0,
			text_x_mm: 0,
			text_y_mm: 0,
			product_font_pt: 10.5,
			detail_font_pt: 8,
			footer: "",
		},
	};

	let activeFrame = null;
	let qzLoading = null;

	function ensureStyles() {
		// All dialogs now use native ERPNext / Frappe UI styling.
	}

	function escapeHtml(value) {
		const raw = String(value ?? "");
		if (window.frappe?.utils?.escape_html) return window.frappe.utils.escape_html(raw);
		return raw
			.replace(/&/g, "&amp;")
			.replace(/</g, "&lt;")
			.replace(/>/g, "&gt;")
			.replace(/"/g, "&quot;")
			.replace(/'/g, "&#39;");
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

	function mmToDots(mm, dpi) {
		return Math.round((Number(mm) * Number(dpi)) / 25.4);
	}

	function ptToDots(pt, dpi) {
		return Math.max(8, Math.round((Number(pt) * Number(dpi)) / 72));
	}

	function normalizeProfile(raw, defaults) {
		const c = { ...defaults };
		if (!raw || typeof raw !== "object") return c;
		for (const key of Object.keys(defaults)) {
			if (key === "footer") {
				c.footer = String(raw.footer || "").slice(0, 100);
			} else if (key === "code_format") {
				const v = String(raw.code_format || "").trim();
				c.code_format = v === "QR Code" || v === "Barcode 1D (Code 128)" ? v : defaults.code_format;
			} else if (key === "dpi") {
				const d = Number(raw.dpi);
				c.dpi = [203, 300, 600].includes(d) ? d : defaults.dpi;
			} else if (key === "columns") {
				const n = Math.round(Number(raw.columns));
				if (Number.isFinite(n) && n >= 1 && n <= 3) c.columns = n;
			} else {
				const n = Number(raw[key]);
				if (raw[key] !== "" && raw[key] != null && Number.isFinite(n)) c[key] = n;
			}
		}
		return c;
	}

	function normalizeLayouts(raw) {
		return {
			unit: normalizeProfile(raw?.unit, DEFAULT_LAYOUTS.unit),
			mother: normalizeProfile(raw?.mother, DEFAULT_LAYOUTS.mother),
		};
	}

	function loadPrinterPrefs() {
		let woPrinter = "";
		let woTimeout = 8;
		try {
			const woRaw = window.localStorage?.getItem(WO_LAYOUT_KEY);
			if (woRaw) {
				const parsed = JSON.parse(woRaw);
				woPrinter = String(parsed?.printer || "").slice(0, 200);
				const t = Number(parsed?.qzTimeout);
				if (Number.isFinite(t) && t >= 1 && t <= 60) woTimeout = Math.round(t);
			}
		} catch (_err) {
			/* ignore */
		}
		try {
			const raw = window.localStorage?.getItem(DESK_PRINTER_KEY);
			if (raw) {
				const parsed = JSON.parse(raw);
				const t = Number(parsed?.qzTimeout);
				return {
					unitPrinter: String(parsed?.unitPrinter || woPrinter || "").slice(0, 200),
					motherPrinter: String(parsed?.motherPrinter || "").slice(0, 200),
					qzTimeout: Number.isFinite(t) && t >= 1 && t <= 60 ? Math.round(t) : woTimeout,
				};
			}
		} catch (_err) {
			/* ignore */
		}
		return { unitPrinter: woPrinter, motherPrinter: "", qzTimeout: woTimeout };
	}

	function savePrinterPrefs(prefs) {
		const t = Math.round(Number(prefs?.qzTimeout));
		const normalized = {
			unitPrinter: String(prefs?.unitPrinter || "").slice(0, 200),
			motherPrinter: String(prefs?.motherPrinter || "").slice(0, 200),
			qzTimeout: Number.isFinite(t) && t >= 1 && t <= 60 ? t : 8,
		};
		window.localStorage?.setItem(DESK_PRINTER_KEY, JSON.stringify(normalized));
		return normalized;
	}

	function packagingLine(label) {
		if (label.label_type === "Mother") {
			const childUom = label.child_uom || "";
			const childQty = label.child_qty || 0;
			const stockPart =
				label.conversion_factor && label.stock_uom
					? ` (${formatNumber(label.conversion_factor)} ${label.stock_uom})`
					: "";
			return `ISI: ${childQty} ${childUom}${stockPart}`.trim() || (label.uom || "");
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

	// ISO/IEC 15417 Code 128 patterns (0..105 = 11 modules each, 106 Stop = 13 modules)
	const CODE128_PATTERNS = [
		"212222", "222122", "222221", "121223", "121322", "131222", "122213", "122312", "132212", "221213",
		"221312", "231212", "112232", "122132", "122231", "113222", "123122", "123221", "223211", "221132",
		"221231", "213212", "223112", "312131", "311222", "321122", "321221", "312212", "322112", "322211",
		"212123", "212321", "232121", "111323", "131123", "131321", "112313", "132113", "132311", "211313",
		"231113", "231311", "112133", "112331", "132131", "113123", "113321", "133121", "313121", "211331",
		"231131", "213113", "213311", "213131", "311123", "311321", "331121", "312113", "312311", "332111",
		"314111", "221411", "431111", "111224", "111422", "121124", "121421", "141122", "141221", "112214",
		"112412", "122114", "122411", "142112", "142211", "241211", "221114", "413111", "241112", "134111",
		"111242", "121142", "121241", "114212", "124112", "124211", "411212", "421112", "421211", "212141",
		"214121", "412121", "111143", "111341", "131141", "114113", "114311", "411113", "411311", "113141",
		"114131", "311141", "411131", "211412", "211214", "211232", "2331112",
	];

	function encodeCode128(text) {
		const raw = String(text ?? "").trim() || "0";
		const codes = [];
		const useC = /^[0-9]{4,}$/.test(raw) && raw.length % 2 === 0;
		if (useC) {
			codes.push(105);
			for (let i = 0; i < raw.length; i += 2) {
				codes.push(parseInt(raw.slice(i, i + 2), 10));
			}
		} else {
			codes.push(104);
			for (let i = 0; i < raw.length; i++) {
				const ch = raw.charCodeAt(i);
				codes.push(ch >= 32 && ch <= 126 ? ch - 32 : 0);
			}
		}
		let checksum = codes[0];
		for (let i = 1; i < codes.length; i++) {
			checksum += i * codes[i];
		}
		codes.push(checksum % 103);
		codes.push(106);

		const rects = [];
		let x = 0;
		for (const code of codes) {
			const pat = CODE128_PATTERNS[code];
			for (let j = 0; j < pat.length; j++) {
				const w = Number(pat[j]);
				if (j % 2 === 0) rects.push({ x, w });
				x += w;
			}
		}
		return { totalModules: x, rects, useC, raw };
	}

	function code128Svg(text, maxWidthMm) {
		const { totalModules, rects } = encodeCode128(text);
		const quiet = 10;
		const fullW = totalModules + quiet * 2;
		const bars = rects.map((r) => `<rect x="${r.x + quiet}" y="0" width="${r.w}" height="100"/>`).join("");
		const naturalMm = fullW * 0.375;
		const widthStyle = maxWidthMm && naturalMm < maxWidthMm ? `width:${naturalMm.toFixed(2)}mm;` : "width:100%;";
		return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${fullW} 100" preserveAspectRatio="none" shape-rendering="crispEdges" style="${widthStyle}height:100%;margin:0 auto;display:block;"><g fill="#000">${bars}</g></svg>`;
	}

	function isUnitBarcode1D(cfg) {
		return cfg.code_format === "Barcode 1D (Code 128)";
	}

	function unitBarcodeMetaLines(label, cfg) {
		const sku = String(label.sku || label.item_code || label.qr_value || "");
		const line1 = sku;
		const dateParts = [];
		if (label.receipt_date) {
			dateParts.push(`RCP : ${formatShortDate(label.receipt_date)}`);
		}
		if (label.expiry_date) {
			dateParts.push(`EXP : ${formatShortDate(label.expiry_date)}`);
		}
		const line2 = dateParts.join("   ") || (cfg.footer || "");
		return { line1, line2 };
	}

	function unitBarcode1DZpl(label, offsetX, cfg) {
		const dpi = cfg.dpi;
		const scale = dpi / 203;
		const u = (n) => Math.round(n * scale);
		const colW = mmToDots(cfg.width_mm, dpi);
		const colH = mmToDots(cfg.height_mm, dpi);
		const margin = Math.max(u(10), mmToDots(cfg.margin_mm, dpi));
		const innerW = Math.max(80, colW - margin * 2);
		const hRatio = Math.max(1, colH / u(160));
		const fontBoost = Math.min(1.25, 1 + (hRatio - 1) * 0.25);
		const prodDots = Math.min(u(34), Math.round(ptToDots(cfg.product_font_pt, dpi) * fontBoost));
		const detailDots = Math.min(
			u(24),
			Math.max(u(13), Math.round(ptToDots(cfg.detail_font_pt, dpi) * (hRatio > 1.3 ? 1.1 : 0.82)))
		);
		const codeVal = String(label.qr_value || label.sku || "0");
		const { line1, line2 } = unitBarcodeMetaLines(label, cfg);
		const hasLine2 = Boolean(line2);
		const nameStr = String(label.item_name || label.item_name_main || "");
		const nameLineSpacing = u(3);
		const nameLines = hRatio >= 1.4 && nameStr.length * prodDots * 0.48 > innerW ? 2 : 1;
		const nameH = nameLines * prodDots + (nameLines - 1) * nameLineSpacing;

		const textShiftX = mmToDots(cfg.text_x_mm, dpi);
		const textShiftY = mmToDots(cfg.text_y_mm, dpi);
		const bcShiftX = mmToDots(cfg.qr_x_mm, dpi);
		const bcShiftY = mmToDots(cfg.qr_y_mm, dpi);

		const bold = (px, py, size, text, lines = 1, spacing = 0) =>
			`^FO${px},${py}^A0N,${size},${size}^FB${innerW},${lines},${spacing},C${zplField(text)}` +
			`^FO${px + u(1)},${py}^A0N,${size},${size}^FB${innerW},${lines},${spacing},C${zplField(text)}`;

		const gapTop = Math.round(u(6) * Math.min(2.2, hRatio));
		const gapMid = Math.round(u(5) * Math.min(2.2, hRatio));
		const gapBot = Math.round(u(3) * Math.min(2.2, hRatio));
		const metaH = hasLine2 ? detailDots * 2 + gapBot : detailDots;
		const maxBarH = Math.round(colH * (hRatio > 1.3 ? 0.36 : 0.38));
		const minSidePad = Math.max(u(10), Math.round(margin * 0.8));
		const availBarH = colH - minSidePad * 2 - nameH - gapTop - gapMid - metaH;
		const barH = Math.max(u(32), Math.min(maxBarH, availBarH));

		const totalH = nameH + gapTop + barH + gapMid + metaH;
		const startY = Math.max(u(8), Math.round((colH - totalH) / 2));

		let zpl = "";
		// Top: centered full-width item name
		const nameY = Math.max(0, startY + textShiftY);
		zpl += bold(offsetX + margin + textShiftX, nameY, prodDots, nameStr, nameLines, nameLineSpacing);

		// Middle: centered Code 128 barcode with exact subset match (mode N) & ISO quiet zones
		const { totalModules, useC, raw: bcRaw } = encodeCode128(codeVal);
		const widthBudget = colW - u(8);
		const candidates = [Math.max(3, u(3)), Math.max(2, u(2)), Math.max(1, u(1))];
		const modW = candidates.find((w) => (totalModules + 20) * w <= widthBudget) || Math.max(1, u(1));
		const bcW = totalModules * modW;
		const bcX = Math.max(offsetX + u(4), offsetX + Math.round((colW - bcW) / 2) + bcShiftX);
		const bcY = Math.max(0, startY + nameH + gapTop + bcShiftY);
		const zplBarcodeData = useC ? `>;${bcRaw}` : `>:${bcRaw.replace(/>/g, ">0")}`;
		zpl += `^BY${modW},2,${barH}\n^FO${bcX},${bcY}^BCN,${barH},N,N,N,N${zplField(zplBarcodeData)}`;

		// Bottom: SKU - Serial + optional RCP / EXP
		const line1Y = Math.max(0, bcY + barH + gapMid);
		zpl += bold(offsetX + margin + textShiftX, line1Y, detailDots, line1);
		if (hasLine2) {
			const line2Y = Math.max(0, line1Y + detailDots + gapBot);
			zpl += bold(offsetX + margin + textShiftX, line2Y, detailDots, line2);
		}
		return zpl;
	}

	function unitLabelParts(label, cfg) {
		const dpi = cfg.dpi;
		const scale = dpi / 203;
		const u = (n) => Math.round(n * scale);
		const shift = mmToDots(cfg.margin_mm, dpi);
		const size = Math.round((cfg.detail_font_pt * dpi) / 72);
		const productSize = Math.round((cfg.product_font_pt * dpi) / 72);
		const fontRatio = size / 21;
		const productRatio = productSize / 26;
		const smallSize = Math.round(18 * fontRatio);
		const colW = mmToDots(cfg.width_mm, dpi);
		const qrX = Math.max(0, u(68) + shift + mmToDots(cfg.qr_x_mm, dpi));
		const qrY = Math.max(0, u(32) + shift + mmToDots(cfg.qr_y_mm, dpi));
		const qrScale = Math.min(10, Math.max(2, Math.round((4 * cfg.qr_size_mm * scale) / 16)));
		const textX = Math.max(0, u(192) + shift + mmToDots(cfg.text_x_mm, dpi));
		const textY = Math.max(0, u(32) + shift + mmToDots(cfg.text_y_mm, dpi));
		const maxTextW = Math.max(40, colW - textX - shift);

		const parts = [];
		let y = textY;
		const add = (text, fontSize) => parts.push({ x: textX, y, size: fontSize, text });

		if (label.item_name_prefix) {
			add(label.item_name_prefix, smallSize);
			y += Math.round((20 * smallSize) / 18);
			add(label.item_name_main || label.item_name || "", productSize);
			y += Math.round(28 * productRatio);
		} else {
			add(label.item_name_main || label.item_name || "", productSize);
			y += Math.round(30 * productRatio);
		}

		const rowStep = Math.round(24 * fontRatio);
		add(`SKU : ${label.sku || ""}`, size);
		y += rowStep;
		if (label.receipt_date) {
			add(`RCP : ${formatShortDate(label.receipt_date)}`, size);
			y += rowStep;
		}
		if (label.expiry_date) {
			add(`EXP : ${formatShortDate(label.expiry_date)}`, size);
			y += rowStep;
		}
		if (cfg.footer) {
			add(cfg.footer, size);
		}

		return { u, qrX, qrY, qrScale, maxTextW, parts };
	}

	function unitLabelZpl(label, offsetX, _sequence, cfg) {
		if (isUnitBarcode1D(cfg)) {
			return unitBarcode1DZpl(label, offsetX, cfg);
		}
		const g = unitLabelParts(label, cfg);
		const bold = (px, py, size, text) =>
			`^FO${px},${py}^A0N,${size},${size}^FB${g.maxTextW},1,0,L${zplField(text)}` +
			`^FO${px + g.u(1)},${py}^A0N,${size},${size}^FB${g.maxTextW},1,0,L${zplField(text)}`;

		let zpl = `^FO${offsetX + g.qrX},${g.qrY}^BQN,2,${g.qrScale}${zplField(`QA,${label.qr_value}`)}`;
		for (const part of g.parts) {
			zpl += bold(offsetX + part.x, part.y, part.size, part.text);
		}
		return zpl;
	}

	function motherLabelZpl(label, offsetX, cfg) {
		const dpi = cfg.dpi;
		const scale = dpi / 203;
		const u = (n) => Math.round(n * scale);
		const colW = mmToDots(cfg.width_mm, dpi);
		const colH = mmToDots(cfg.height_mm, dpi);
		const margin = Math.max(u(12), mmToDots(cfg.margin_mm, dpi));
		const prodDots = ptToDots(cfg.product_font_pt, dpi);
		const detailDots = ptToDots(cfg.detail_font_pt, dpi);
		const smallDots = Math.max(u(16), Math.round(detailDots * 0.95));

		const bold = (px, py, size, text, fb = "") =>
			`^FO${px},${py}^A0N,${size},${size}${fb}${zplField(text)}` +
			`^FO${px + u(1)},${py}^A0N,${size},${size}${fb}${zplField(text)}`;

		// Estimate QR module grid (Model 2, Q-level) so size, centering, and text gutter stay exact.
		const qrVal = String(label.qr_value || "");
		const qrModules = qrVal.length <= 29 ? 25 : qrVal.length <= 47 ? 29 : 33;
		const underQrText = String(label.sku || label.item_code || "");
		const skuGap = underQrText ? u(10) : 0;
		const skuH = underQrText ? smallDots : 0;

		const maxQrDots = Math.min(Math.round(colW * 0.40), Math.max(u(80), colH - margin * 2 - skuGap - skuH));
		const targetQrDots = Math.min(maxQrDots, mmToDots(cfg.qr_size_mm, dpi));
		const qrMag = Math.min(10, Math.max(3, Math.floor((targetQrDots - u(12)) / qrModules)));
		const qrBodyDots = qrModules * qrMag;
		// ZPL ^BQ adds ~10 dots of top quiet zone inside ^FO, while left starts flush at ^FO x.
		const qrTopQuiet = Math.round(qrMag * 1.6);

		const step = Math.round(detailDots * 1.4);
		const lineSpacing = u(4);
		const metaLines = [];
		const pack = packagingLine(label);
		if (pack) metaLines.push(pack);
		if (!underQrText && label.sku) metaLines.push(`SKU : ${label.sku}`);
		if (label.batch_no) metaLines.push(`BATCH : ${label.batch_no}`);
		if (label.receipt_date) metaLines.push(`RCP : ${formatShortDate(label.receipt_date)}`);
		if (label.expiry_date) metaLines.push(`EXP : ${formatShortDate(label.expiry_date)}`);

		const titleText = label.item_name_prefix
			? String(label.item_name_main || label.item_name || "")
			: String(label.item_name || label.item_name_main || "");

		// Center the combined 2-column content block horizontally inside the sticker.
		const gutter = u(24);
		const maxRightW = Math.max(80, colW - margin * 2 - qrBodyDots - gutter);
		const longestMetaW = metaLines.reduce((m, s) => Math.max(m, Math.ceil(s.length * detailDots * 0.52)), 0);
		const estTitleW = Math.ceil(Math.min(titleText.length, Math.ceil(titleText.length / 2) + 2) * prodDots * 0.52);
		const textW = Math.min(maxRightW, Math.max(u(190), longestMetaW + u(10), estTitleW + u(8)));
		const contentW = qrBodyDots + gutter + textW;
		const sideMargin = Math.max(margin, Math.round((colW - contentW) / 2));

		const leftVisualH = qrBodyDots + skuGap + skuH;
		const leftTop = Math.max(margin, Math.round((colH - leftVisualH) / 2)) + mmToDots(cfg.qr_y_mm, dpi);
		const qrX = Math.max(0, offsetX + sideMargin + mmToDots(cfg.qr_x_mm, dpi));
		const qrY = Math.max(0, leftTop - qrTopQuiet);

		let zpl = `^FO${qrX},${qrY}^BQN,2,${qrMag}${zplField(`QA,${qrVal}`)}`;
		if (underQrText) {
			const idY = Math.min(colH - smallDots - u(6), leftTop + qrBodyDots + skuGap);
			zpl += bold(qrX, idY, smallDots, underQrText, `^FB${qrBodyDots},1,0,C`);
		}

		// Right block: header + divider + metadata, vertically centered with zero line collisions.
		const textX = Math.max(0, qrX + qrBodyDots + gutter + mmToDots(cfg.text_x_mm, dpi));
		const titleLines = titleText.length * prodDots * 0.48 > textW ? 2 : 1;
		const prefixH = label.item_name_prefix ? Math.round(smallDots * 1.2) : 0;
		const titleH = titleLines * prodDots + (titleLines - 1) * lineSpacing + u(10);
		const dividerH = u(12);
		const metaH = metaLines.length ? (metaLines.length - 1) * step + detailDots : 0;
		const footerH = cfg.footer ? step : 0;
		const totalRightH = prefixH + titleH + dividerH + metaH + footerH;

		let y = Math.max(margin, Math.round((colH - totalRightH) / 2)) + mmToDots(cfg.text_y_mm, dpi);
		if (label.item_name_prefix) {
			zpl += bold(textX, y, smallDots, label.item_name_prefix, `^FB${textW},1,0,L`);
			y += prefixH;
		}
		zpl += bold(textX, y, prodDots, titleText, `^FB${textW},2,${lineSpacing},L`);
		y += titleH;
		zpl += `^FO${textX},${y}^GB${textW},${u(2)},${u(2)}^FS\n`;
		y += dividerH;

		for (let i = 0; i < metaLines.length; i++) {
			zpl += bold(textX, y, detailDots, metaLines[i], `^FB${textW},1,0,L`);
			if (i < metaLines.length - 1) y += step;
		}
		if (cfg.footer) {
			y += step;
			zpl += bold(textX, y, smallDots, cfg.footer, `^FB${textW},1,0,L`);
		}
		return zpl;
	}

	function buildZplJobsForGroup(labels, kind, cfg) {
		const dpi = cfg.dpi;
		const cols = cfg.columns;
		const colW = mmToDots(cfg.width_mm, dpi);
		const gap = mmToDots(cfg.gap_mm, dpi);
		const height = mmToDots(cfg.height_mm, dpi);
		const paperW = colW * cols + gap * (cols - 1);
		const jobs = [];
		for (let start = 0; start < labels.length; start += cols) {
			let job = `^XA\n^PW${paperW}\n^LL${height}\n`;
			for (let col = 0; col < cols && start + col < labels.length; col++) {
				const label = labels[start + col];
				const offsetX = col * (colW + gap);
				job += kind === "Mother"
					? motherLabelZpl(label, offsetX, cfg)
					: unitLabelZpl(label, offsetX, start + col + 1, cfg);
			}
			jobs.push(job + "^XZ\n");
		}
		return jobs;
	}

	function buildBrowserHtml(motherLabels, unitLabels, layouts) {
		const mCfg = layouts.mother;
		const uCfg = layouts.unit;
		const mPaperW = mCfg.width_mm * mCfg.columns + mCfg.gap_mm * (mCfg.columns - 1);
		const uPaperW = uCfg.width_mm * uCfg.columns + uCfg.gap_mm * (uCfg.columns - 1);

		const sections = [];

		// Render Mother labels: horizontal layout (large QR left, info right — matching production style)
		const mQrMm = Math.min(mCfg.qr_size_mm, mCfg.width_mm * 0.42, Math.max(12, mCfg.height_mm - mCfg.margin_mm * 2 - 4));
		for (let i = 0; i < motherLabels.length; i += mCfg.columns) {
			const cells = motherLabels.slice(i, i + mCfg.columns).map((label) => {
				const pack = packagingLine(label);
				const qrImg = label.qr_svg_base64
					? `<img src="data:image/svg+xml;base64,${label.qr_svg_base64}" alt="QR ${escapeHtml(label.qr_value)}">`
					: "";
				const underQrText = label.sku || label.item_code || "";
				const nameHtml = label.item_name_prefix
					? `<div class="m-prefix" style="font-size:${Math.max(5.5, mCfg.detail_font_pt - 1)}pt;">${escapeHtml(label.item_name_prefix)}</div><div class="m-name" style="font-size:${mCfg.product_font_pt}pt;">${escapeHtml(label.item_name_main || "")}</div>`
					: `<div class="m-name" style="font-size:${mCfg.product_font_pt}pt;">${escapeHtml(label.item_name || label.item_name_main || "")}</div>`;
				return `<article class="lbl-m">
					<div class="m-left" style="transform:translate(${mCfg.qr_x_mm}mm,${mCfg.qr_y_mm}mm);">
						<div class="m-qr" style="width:${mQrMm}mm;height:${mQrMm}mm;">${qrImg}</div>
						${underQrText ? `<div class="m-id" style="font-size:${Math.max(5.5, mCfg.detail_font_pt - 1.5)}pt;">${escapeHtml(underQrText)}</div>` : ""}
					</div>
					<div class="m-right" style="transform:translate(${mCfg.text_x_mm}mm,${mCfg.text_y_mm}mm);">
						${nameHtml}
						<div class="m-divider"></div>
						${pack ? `<div class="m-pack" style="font-size:${mCfg.detail_font_pt}pt;">${escapeHtml(pack)}</div>` : ""}
						${!underQrText && label.sku ? `<div class="m-meta" style="font-size:${mCfg.detail_font_pt}pt;">SKU : ${escapeHtml(label.sku)}</div>` : ""}
						${label.batch_no ? `<div class="m-meta" style="font-size:${mCfg.detail_font_pt}pt;">BATCH : ${escapeHtml(label.batch_no)}</div>` : ""}
						${label.receipt_date ? `<div class="m-meta" style="font-size:${mCfg.detail_font_pt}pt;">RCP : ${escapeHtml(formatShortDate(label.receipt_date))}</div>` : ""}
						${label.expiry_date ? `<div class="m-meta" style="font-size:${mCfg.detail_font_pt}pt;">EXP : ${escapeHtml(formatShortDate(label.expiry_date))}</div>` : ""}
						${mCfg.footer ? `<div class="m-footer" style="font-size:${Math.max(5.5, mCfg.detail_font_pt - 1)}pt;">${escapeHtml(mCfg.footer)}</div>` : ""}
					</div>
				</article>`;
			});
			sections.push(`<section class="row-m">${cells.join("")}</section>`);
		}

		// Render Unit labels: Barcode 1D (Code 128) stacked full-width OR QR matching production geometry
		const dotsToMm = (dots, dpi) => (dots * 25.4) / dpi;
		for (let i = 0; i < unitLabels.length; i += uCfg.columns) {
			const cells = unitLabels.slice(i, i + uCfg.columns).map((label) => {
				if (isUnitBarcode1D(uCfg)) {
					const codeVal = String(label.qr_value || label.sku || "0");
					const { line1, line2 } = unitBarcodeMetaLines(label, uCfg);
					const prodPt = Math.min(9.5, uCfg.product_font_pt);
					const detPt = Math.min(6.5, Math.max(5.2, uCfg.detail_font_pt * 0.8));
					const innerMm = Math.max(10, uCfg.width_mm - Math.max(1.5, uCfg.margin_mm) * 2);
					return `<article class="lbl-u lbl-u-1d">
						<div class="u1d-name" style="font-size:${prodPt}pt;transform:translate(${uCfg.text_x_mm}mm,${uCfg.text_y_mm}mm);">${escapeHtml(label.item_name || label.item_name_main || "")}</div>
						<div class="u1d-bars" style="transform:translate(${uCfg.qr_x_mm}mm,${uCfg.qr_y_mm}mm);">${code128Svg(codeVal, innerMm)}</div>
						<div class="u1d-meta" style="font-size:${detPt}pt;transform:translate(${uCfg.text_x_mm}mm,${uCfg.text_y_mm}mm);">${escapeHtml(line1)}</div>
						${line2 ? `<div class="u1d-meta" style="font-size:${detPt}pt;transform:translate(${uCfg.text_x_mm}mm,${uCfg.text_y_mm}mm);">${escapeHtml(line2)}</div>` : ""}
					</article>`;
				}
				const g = unitLabelParts(label, uCfg);
				const qrImg = label.qr_svg_base64
					? `<img src="data:image/svg+xml;base64,${label.qr_svg_base64}" alt="QR ${escapeHtml(label.qr_value)}">`
					: "";
				const qrMm = Math.min(uCfg.height_mm - 2, uCfg.qr_size_mm * 0.85);
				const textHtml = g.parts
					.map(
						(part) =>
							`<div class="u-text" style="left:${dotsToMm(part.x, uCfg.dpi)}mm;top:${dotsToMm(part.y, uCfg.dpi)}mm;font-size:${dotsToMm(part.size, uCfg.dpi)}mm;width:${dotsToMm(g.maxTextW, uCfg.dpi)}mm;">${escapeHtml(part.text)}</div>`
					)
					.join("");
				return `<article class="lbl-u">
					<div class="u-qr" style="left:${dotsToMm(g.qrX, uCfg.dpi)}mm;top:${dotsToMm(g.qrY, uCfg.dpi)}mm;width:${qrMm}mm;height:${qrMm}mm;">${qrImg}</div>
					${textHtml}
				</article>`;
			});
			sections.push(`<section class="row-u">${cells.join("")}</section>`);
		}

		const defaultPageCss = motherLabels.length && !unitLabels.length
			? `@page { size: ${mPaperW}mm ${mCfg.height_mm}mm; margin: 0; }`
			: `@page { size: ${uPaperW}mm ${uCfg.height_mm}mm; margin: 0; }`;

		return `<!doctype html><html lang="id"><head><meta charset="utf-8"><title>Product QR Labels</title><style>
			${defaultPageCss}
			@page mother_page { size: ${mPaperW}mm ${mCfg.height_mm}mm; margin: 0; }
			@page unit_page { size: ${uPaperW}mm ${uCfg.height_mm}mm; margin: 0; }
			* { box-sizing: border-box; }
			html, body { margin: 0; padding: 0; font-family: Arial, Helvetica, sans-serif; color: #000; }
			.row-m { page: mother_page; width: ${mPaperW}mm; height: ${mCfg.height_mm}mm; display: flex; gap: ${mCfg.gap_mm}mm; break-after: page; page-break-after: always; }
			.row-u { page: unit_page; width: ${uPaperW}mm; height: ${uCfg.height_mm}mm; display: flex; gap: ${uCfg.gap_mm}mm; break-after: page; page-break-after: always; }
			section:last-child { break-after: auto; page-break-after: auto; }
			.lbl-m { width: ${mCfg.width_mm}mm; height: ${mCfg.height_mm}mm; padding: ${mCfg.margin_mm}mm; display: flex; flex-direction: row; align-items: center; justify-content: center; gap: 3mm; overflow: hidden; flex-shrink: 0; background: #fff; }
			.m-left { flex-shrink: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; }
			.m-qr { flex-shrink: 0; }
			.m-qr img { width: 100%; height: 100%; display: block; }
			.m-id { font-weight: 700; color: #111; margin-top: 0.8mm; line-height: 1.05; text-align: center; white-space: nowrap; }
			.m-right { flex: 0 1 auto; min-width: 0; max-width: calc(100% - ${mQrMm}mm - 3mm); text-align: left; }
			.m-tag { font-weight: 900; line-height: 1.1; letter-spacing: 0.03em; margin-bottom: 0.6mm; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
			.m-prefix { font-weight: 700; line-height: 1.05; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
			.m-name { font-weight: 900; line-height: 1.12; max-height: 2.3em; overflow: hidden; margin-bottom: 1mm; }
			.m-divider { height: 0.3mm; background: #000; margin: 0 0 1.2mm 0; }
			.m-pack { font-weight: 800; line-height: 1.25; margin-bottom: 0.4mm; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
			.m-meta { font-weight: 700; line-height: 1.28; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
			.m-footer { font-weight: 700; margin-top: 0.5mm; line-height: 1.1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
			.lbl-u { width: ${uCfg.width_mm}mm; height: ${uCfg.height_mm}mm; position: relative; overflow: hidden; flex-shrink: 0; background: #fff; }
			.lbl-u-1d { display: flex; flex-direction: column; align-items: stretch; justify-content: space-between; padding: ${Math.max(2.6, uCfg.margin_mm + 2.6)}mm ${Math.max(1.5, uCfg.margin_mm)}mm ${Math.max(1.2, uCfg.margin_mm)}mm; }
			.u1d-name { font-weight: 900; text-align: center; line-height: 1.05; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; flex-shrink: 0; }
			.u1d-bars { flex: 1; min-height: 0; width: 100%; padding: 0.6mm 0; display: flex; align-items: stretch; justify-content: center; }
			.u1d-bars svg { height: 100%; display: block; }
			.u1d-meta { font-weight: 700; text-align: center; line-height: 1.1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; flex-shrink: 0; }
			.u-qr, .u-text { position: absolute; }
			.u-qr img { width: 100%; height: 100%; display: block; }
			.u-text { font-family: Arial, Helvetica, sans-serif; font-weight: 700; line-height: 1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
			@media screen { body { background: #eee; padding: 8px; } section { margin-bottom: 6px; box-shadow: 0 1px 3px rgba(0,0,0,.15); } }
		</style></head><body>${sections.join("")}</body></html>`;
	}

	async function printViaBrowser(motherLabels, unitLabels, layouts) {
		const html = buildBrowserHtml(motherLabels, unitLabels, layouts);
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
					"X-Frappe-CSRF-Token": window.frappe?.csrf_token || window.csrf_token || "",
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

	async function inspectQzPrinters(timeoutSeconds) {
		const qz = await connectQzWithTimeout(timeoutSeconds);
		const [found, sysDefault] = await Promise.allSettled([qz.printers.find(), qz.printers.getDefault()]);
		if (found.status === "rejected") throw found.reason;
		return {
			printers: Array.isArray(found.value) ? found.value : found.value ? [found.value] : [],
			defaultPrinter: sysDefault.status === "fulfilled" ? sysDefault.value || "" : "",
		};
	}

	async function printLabels(payload, options = {}) {
		const labels = Array.isArray(payload) ? payload : payload?.labels || [];
		if (!labels.length) {
			throw new Error("Tidak ada label untuk dicetak.");
		}
		const layouts = normalizeLayouts(options.layouts || payload?.layouts);
		const motherLabels = labels.filter((l) => l.label_type === "Mother");
		const unitLabels = labels.filter((l) => l.label_type !== "Mother");
		const prefs = loadPrinterPrefs();

		if (options.forceBrowser) {
			await printViaBrowser(motherLabels, unitLabels, layouts);
			if (typeof window.frappe?.show_alert === "function") {
				window.frappe.show_alert({
					message: __("Dialog cetak browser dibuka untuk {0} label (pilih printer atau Save as PDF).", [labels.length]),
					indicator: "blue",
				});
			}
			return { browserFallback: true, forcedBrowser: true };
		}

		try {
			const qz = await connectQzWithTimeout(prefs.qzTimeout);
			const defaultPrinter = await qz.printers.getDefault();
			const unitPrinter = options.unitPrinter || prefs.unitPrinter || defaultPrinter;
			const motherPrinter = options.motherPrinter || prefs.motherPrinter || unitPrinter;
			const printedDestinations = [];

			if (motherLabels.length) {
				const jobs = buildZplJobsForGroup(motherLabels, "Mother", layouts.mother);
				await qz.print(qz.configs.create(motherPrinter, { encoding: "UTF-8" }), jobs);
				printedDestinations.push(`${motherLabels.length} Barcode Parent → ${motherPrinter}`);
			}
			if (unitLabels.length) {
				const jobs = buildZplJobsForGroup(unitLabels, "Unit", layouts.unit);
				await qz.print(qz.configs.create(unitPrinter, { encoding: "UTF-8" }), jobs);
				printedDestinations.push(`${unitLabels.length} Barcode Item → ${unitPrinter}`);
			}
			if (typeof window.frappe?.show_alert === "function") {
				window.frappe.show_alert({
					message: __("Terkirim ke printer QZ: {0}", [escapeHtml(printedDestinations.join(" | "))]),
					indicator: "green",
				});
			}
			return { qzPrint: true, destinations: printedDestinations };
		} catch (qzError) {
			console.warn("Product QR QZ print failed, falling back to browser print:", qzError);
			await printViaBrowser(motherLabels, unitLabels, layouts);
			if (typeof window.frappe?.show_alert === "function") {
				window.frappe.show_alert({
					message: __("Dialog cetak browser dibuka untuk {0} label (pilih printer atau Save as PDF).", [labels.length]),
					indicator: "blue",
				});
			}
			return { browserFallback: true, qzError: qzError?.message || String(qzError) };
		}
	}

	function openPrinterSettingsDialog() {
		const initial = loadPrinterPrefs();
		let detected = [];
		let osDefault = "";
		let busy = false;
		const canOpenSettings = frappe.model?.can_read?.("Product QR Settings");

		const dialog = new frappe.ui.Dialog({
			title: __("Atur Printer Komputer Ini"),
			fields: [
				{
					fieldname: "qz_status",
					fieldtype: "HTML",
				},
				{
					fieldname: "unit_printer",
					fieldtype: "Select",
					label: __("Printer Barcode Item"),
					options: [{ label: __("Default sistem (otomatis)"), value: "" }],
					default: initial.unitPrinter,
				},
				{
					fieldname: "mother_printer",
					fieldtype: "Select",
					label: __("Printer Barcode Parent"),
					options: [{ label: __("Sama dengan Printer Barcode Item"), value: "" }],
					default: initial.motherPrinter,
					description: __("Bisa diarahkan ke printer berbeda bila stiker Barcode Parent terpisah."),
				},
				{
					fieldname: "qz_timeout",
					fieldtype: "Int",
					label: __("Timeout Koneksi QZ Tray (detik)"),
					default: initial.qzTimeout,
					reqd: 1,
					description: __("1–60 detik (default 8). Jika QZ tidak aktif, otomatis membuka dialog cetak browser."),
				},
				{
					fieldname: "refresh_printers",
					fieldtype: "Button",
					label: __("Muat Ulang Daftar Printer QZ"),
					click() {
						discover();
					},
				},
			],
			secondary_action_label: canOpenSettings ? __("Pengaturan Layout Label") : undefined,
			secondary_action: canOpenSettings
				? () => {
						dialog.hide();
						frappe.set_route("Form", "Product QR Settings");
				  }
				: undefined,
			primary_action_label: __("Simpan"),
			primary_action(values) {
				savePrinterPrefs({
					unitPrinter: values.unit_printer || "",
					motherPrinter: values.mother_printer || "",
					qzTimeout: values.qz_timeout || 8,
				});
				frappe.show_alert({
					message: __("Pengaturan printer disimpan di komputer ini."),
					indicator: "green",
				});
				dialog.hide();
			},
		});

		function setStatus(text, color) {
			dialog.get_field("qz_status").$wrapper.html(
				`<div class="mb-2"><span class="indicator-pill ${color}">${escapeHtml(text)}</span></div>`
			);
		}

		function syncOptions() {
			const curUnit = dialog.get_value("unit_printer") || initial.unitPrinter || "";
			const curMother = dialog.get_value("mother_printer") || initial.motherPrinter || "";
			const allPrinters = [...new Set([curUnit, curMother, ...detected].filter(Boolean))];
			const unitOpts = [
				{
					label: osDefault ? `Default sistem — ${osDefault}` : __("Default sistem (otomatis)"),
					value: "",
				},
				...allPrinters.map((p) => ({
					label: detected.length && !detected.includes(p) ? `${p} — belum terdeteksi` : p,
					value: p,
				})),
			];
			const motherOpts = [
				{ label: __("Sama dengan Printer Barcode Item"), value: "" },
				...allPrinters.map((p) => ({
					label: detected.length && !detected.includes(p) ? `${p} — belum terdeteksi` : p,
					value: p,
				})),
			];
			dialog.set_df_property("unit_printer", "options", unitOpts);
			dialog.set_df_property("mother_printer", "options", motherOpts);
			dialog.set_value("unit_printer", curUnit);
			dialog.set_value("mother_printer", curMother);
		}

		async function discover() {
			if (busy) return;
			busy = true;
			setStatus(__("Menghubungi QZ Tray…"), "blue");
			try {
				const timeout = Math.max(1, Math.min(60, Math.round(Number(dialog.get_value("qz_timeout")) || 8)));
				const res = await inspectQzPrinters(timeout);
				detected = res.printers;
				osDefault = res.defaultPrinter;
				setStatus(
					detected.length
						? __("QZ Tray aktif · {0} printer ditemukan", [detected.length])
						: __("QZ Tray aktif, belum ada printer terdeteksi"),
					detected.length ? "green" : "orange"
				);
			} catch (err) {
				detected = [];
				osDefault = "";
				setStatus(__("QZ Tray tidak terhubung ({0})", [err?.message || "offline"]), "orange");
			} finally {
				busy = false;
				syncOptions();
			}
		}

		syncOptions();
		dialog.show();
		discover();
		return dialog;
	}

	function openMotherUnpackDialog(initialMotherIdentifier, options = {}) {
		let currentMother = null;
		let syncingSelection = false;

		const dialog = new frappe.ui.Dialog({
			title: __("Buka Barcode Parent"),
			size: "large",
			fields: [
				{
					fieldname: "mother_serial",
					fieldtype: "Link",
					options: "Product QR Serial",
					label: __("Barcode Parent"),
					default: initialMotherIdentifier || "",
					get_query: () => ({
						filters: {
							label_type: "Mother",
							status: ["in", ["Sealed", "Partial"]],
						},
					}),
					onchange() {
						if (syncingSelection) return;
						const val = dialog.get_value("mother_serial");
						if (val) {
							loadMother(val);
						} else {
							currentMother = null;
							renderMother();
						}
					},
				},
				{ fieldtype: "Column Break" },
				{
					fieldname: "scan_qr",
					fieldtype: "Data",
					label: __("Scan Barcode Parent"),
					placeholder: __("Scan QR atau ketik kode lalu tekan Enter"),
				},
				{ fieldtype: "Section Break", fieldname: "info_section" },
				{ fieldname: "mother_info", fieldtype: "HTML" },
				{ fieldtype: "Section Break", fieldname: "unpack_section", label: __("Keluarkan Isi") },
				{
					fieldname: "unpack_qty",
					fieldtype: "Int",
					label: __("Jumlah Keluar"),
					default: 1,
					description: __("Hanya mencetak label sejumlah yang dikeluarkan sekarang. Sisa isi otomatis berkurang."),
				},
				{ fieldtype: "Column Break" },
				{
					fieldname: "fill_remaining",
					fieldtype: "Button",
					label: __("Isi Semua Sisa"),
					click() {
						if (currentMother && currentMother.remaining_child_qty > 0) {
							dialog.set_value("unpack_qty", currentMother.remaining_child_qty);
						}
					},
				},
				{
					fieldname: "history_section",
					fieldtype: "Section Break",
					label: __("Riwayat & Cetak Ulang Label Keluar"),
					collapsible: 1,
				},
				{ fieldname: "history_html", fieldtype: "HTML" },
			],
			secondary_action_label: __("Cetak Ulang Barcode Parent"),
			async secondary_action() {
				if (!currentMother) {
					frappe.msgprint(__("Pilih atau scan Barcode Parent terlebih dahulu."));
					return;
				}
				const btn = dialog.get_secondary_btn?.();
				btn?.prop("disabled", true);
				try {
					const res = await frappe.call({
						method: "product_qr.pr_labels.labels.reprint_labels",
						args: { serial_names: [currentMother.name] },
					});
					await printLabels(res.message);
				} finally {
					btn?.prop("disabled", false);
				}
			},
			primary_action_label: __("Keluarkan & Print"),
			async primary_action() {
				if (!currentMother) {
					frappe.msgprint(__("Pilih atau scan Barcode Parent terlebih dahulu."));
					return;
				}
				const qty = Math.round(Number(dialog.get_value("unpack_qty")));
				if (!Number.isInteger(qty) || qty < 1 || qty > currentMother.remaining_child_qty) {
					frappe.msgprint(__("Masukkan jumlah antara 1 dan {0}.", [currentMother.remaining_child_qty]));
					return;
				}
				dialog.get_primary_btn().prop("disabled", true);
				try {
					const res = await frappe.call({
						method: "product_qr.pr_labels.labels.unpack_mother_labels",
						args: { mother_identifier: currentMother.name, qty },
					});
					const result = res.message;
					currentMother = result.mother;
					renderMother();
					if (typeof options.onUnpacked === "function") options.onUnpacked(result);
					await printLabels(result);
				} catch (err) {
					frappe.msgprint({
						title: __("Gagal Mengeluarkan Label"),
						message: escapeHtml(err?.message || String(err)),
						indicator: "red",
					});
				} finally {
					syncButtons();
				}
			},
		});

		const $info = dialog.get_field("mother_info").$wrapper;
		const $history = dialog.get_field("history_html").$wrapper;

		function syncButtons() {
			const canUnpack = Boolean(currentMother && currentMother.remaining_child_qty > 0);
			dialog.get_primary_btn().prop("disabled", !canUnpack);
			dialog.get_secondary_btn?.()?.prop("disabled", !currentMother);
			dialog.set_df_property("unpack_qty", "read_only", canUnpack ? 0 : 1);
		}

		async function loadMother(identifier) {
			const query = String(identifier || "").trim();
			if (!query) {
				currentMother = null;
				renderMother();
				return;
			}
			$info.html(`<div class="text-muted small py-2">${__("Memuat data Barcode Parent…")}</div>`);
			try {
				const res = await frappe.call({
					method: "product_qr.pr_labels.labels.get_mother_status",
					args: { mother_identifier: query },
				});
				currentMother = res.message;
				syncingSelection = true;
				try {
					dialog.set_value("mother_serial", currentMother.name);
					dialog.set_value("scan_qr", "");
					dialog.set_value("unpack_qty", Math.min(1, currentMother.remaining_child_qty || 0) || 0);
				} finally {
					syncingSelection = false;
				}
				renderMother();
			} catch (err) {
				currentMother = null;
				renderMother();
				frappe.show_alert({
					message: escapeHtml(err?.message || __("Barcode Parent tidak ditemukan.")),
					indicator: "red",
				});
			}
		}

		function renderMother() {
			const m = currentMother;
			if (!m) {
				$info.html(
					`<div class="text-muted small">${__("Pilih Barcode Parent dari kolom di atas atau scan Barcode Parent untuk melihat sisa isi.")}</div>`
				);
				$history.html(`<div class="text-muted small">${__("Belum ada Barcode Parent yang dipilih.")}</div>`);
				syncButtons();
				return;
			}

			const childUom = m.child_uom || "unit";
			const pct = m.child_qty > 0 ? Math.round((m.remaining_child_qty / m.child_qty) * 100) : 0;

			$info.html(`
				<div class="d-flex justify-content-between align-items-start flex-wrap mb-2" style="gap:8px;">
					<div>
						<div><strong>${escapeHtml(m.item_name)}</strong> <span class="text-muted">(${escapeHtml(m.item_code)})</span></div>
						<div class="text-muted small">
							${escapeHtml(m.name)} · ${escapeHtml(m.uom || "Parent")}
							${m.batch_no ? ` · Batch ${escapeHtml(m.batch_no)}` : ""}
							${m.expiry_date ? ` · EXP ${escapeHtml(formatShortDate(m.expiry_date))}` : ""}
						</div>
					</div>
					<div>${statusBadgeHtml(m.status)}</div>
				</div>
				<div class="d-flex justify-content-between small mb-1">
					<span>${__("Sisa")}: <strong>${m.remaining_child_qty} / ${m.child_qty} ${escapeHtml(childUom)}</strong></span>
					<span class="text-muted">${__("Sudah keluar")}: ${m.issued_child_qty} ${escapeHtml(childUom)}</span>
				</div>
				<div class="progress" style="height:6px;">
					<div class="progress-bar" role="progressbar" style="width:${pct}%"></div>
				</div>
				${
					m.remaining_child_qty <= 0
						? `<div class="text-muted small mt-2">${__("Seluruh isi Barcode Parent ini sudah habis dikeluarkan.")}</div>`
						: ""
				}
			`);

			if (m.children && m.children.length) {
				const historyRows = m.children
					.map(
						(c) => `<tr>
							<td class="text-center"><input type="checkbox" class="pqr-reprint-child" data-name="${escapeHtml(c.name)}"></td>
							<td>#${c.child_number}</td>
							<td><a href="/app/product-qr-serial/${encodeURIComponent(c.name)}" target="_blank">${escapeHtml(c.name)}</a></td>
							<td class="text-muted small">${escapeHtml(c.creation?.slice(0, 16) || "")}</td>
						</tr>`
					)
					.join("");

				$history.html(`
					<div class="d-flex justify-content-between align-items-center mb-2">
						<span class="text-muted small">${__("Cetak ulang tidak mengurangi sisa Barcode Parent.")}</span>
						<div>
							<button type="button" class="btn btn-xs btn-default pqr-select-all-children">${__("Pilih Semua")}</button>
							<button type="button" class="btn btn-xs btn-default pqr-do-reprint-children ml-1">${__("Cetak Ulang Terpilih")}</button>
						</div>
					</div>
					<div class="table-responsive" style="max-height:200px;overflow:auto;">
						<table class="table table-bordered table-sm mb-0">
							<thead>
								<tr>
									<th style="width:32px;"></th>
									<th style="width:50px;">#</th>
									<th>${__("Serial")}</th>
									<th>${__("Waktu Keluar")}</th>
								</tr>
							</thead>
							<tbody>${historyRows}</tbody>
						</table>
					</div>
				`);

				$history.find(".pqr-select-all-children").on("click", () => {
					const boxes = $history.find(".pqr-reprint-child");
					const allChecked = boxes.length && boxes.filter(":checked").length === boxes.length;
					boxes.prop("checked", !allChecked);
				});

				$history.find(".pqr-do-reprint-children").on("click", async function () {
					const names = $history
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
			} else {
				$history.html(`<div class="text-muted small">${__("Belum ada label isi yang dikeluarkan.")}</div>`);
			}

			syncButtons();
		}

		const scanField = dialog.get_field("scan_qr");
		scanField?.$input?.on("keydown", (e) => {
			if (e.key === "Enter") {
				e.preventDefault();
				const q = String(dialog.get_value("scan_qr") || "").trim();
				if (q) loadMother(q);
			}
		});

		renderMother();
		dialog.show();
		if (initialMotherIdentifier) {
			loadMother(initialMotherIdentifier);
		}
		return dialog;
	}

	window.product_qr_printer = {
		version: "20261217-1",
		ensureStyles,
		printLabels,
		printViaBrowser,
		inspectQzPrinters,
		loadPrinterPrefs,
		savePrinterPrefs,
		openMotherUnpackDialog,
		openPrinterSettingsDialog,
		buildZplJobsForGroup,
		buildBrowserHtml,
		encodeCode128,
		code128Svg,
		normalizeLayouts,
		formatShortDate,
		formatNumber,
		statusBadgeHtml,
		statusLabel,
	};
})();
