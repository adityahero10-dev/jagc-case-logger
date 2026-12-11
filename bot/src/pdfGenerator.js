const path = require("path");
const fs = require("fs");
const PDFDocument = require("pdfkit");
const { CATEGORY_CONFIG, sanitizeStr, sanitizeSafeUrl } = require("./templates");

const ASSETS_DIR = path.join(__dirname, "..", "assets");
const SEAL_PATH = path.join(ASSETS_DIR, "seal.png");
const WATERMARK_PATH = path.join(ASSETS_DIR, "watermark.png");

const COLORS = {
  tableFill: "#CFE2F3",
  border: "#000000",
  text: "#111111",
  link: "#1155CC",
  muted: "#444444",
  restricted: "#E06666",
  confidential: "#D97706",
  unclassified: "#2E7D32",
  classificationLabel: "#B42318"
};

const PAGE_W = 612;
const PAGE_H = 792;
const MARGIN = 54;
const CONTENT_W = PAGE_W - MARGIN * 2; // 504
const KEY_COL_W = 152;
const VAL_COL_W = CONTENT_W - KEY_COL_W; // 352
const FOOTER_TEXT = "PROPERTY OF JAGC - LEAKING WILL RESULT IN CONSEQUENCES";

function drawWatermark(doc) {
  if (!fs.existsSync(WATERMARK_PATH)) return;
  try {
    const wmSize = 370;
    const x = (PAGE_W - wmSize) / 2;
    const y = (PAGE_H - wmSize) / 2;
    doc.save();
    doc.opacity(0.65);
    doc.image(WATERMARK_PATH, x, y, { width: wmSize, height: wmSize });
    doc.restore();
  } catch {
    // Skip watermark if custom asset is unreadable
  }
}

function drawFooter(doc, pageNum) {
  doc.save();
  doc
    .font("Helvetica")
    .fontSize(8)
    .fillColor(COLORS.muted)
    .text(`PAGE ${pageNum}   |   ${FOOTER_TEXT}`, MARGIN, PAGE_H - 38, {
      width: CONTENT_W,
      align: "center",
      lineBreak: false
    });
  doc.restore();
}

function drawSectionLabel(doc, text, y) {
  doc
    .font("Helvetica")
    .fontSize(9.5)
    .fillColor("#222222")
    .text(text, MARGIN, y, { width: CONTENT_W, align: "left" });
  return y + 14;
}

/**
 * Draws a 2-column table row with light-blue fill and black border.
 * Supports plain text, clickable hyperlinks, or left-aligned multi-line blocks.
 */
function drawTableRow(doc, y, keyText, valueSpec) {
  const padX = 8;
  const padY = 5;
  const keyTextW = KEY_COL_W - padX * 2;
  const valTextW = VAL_COL_W - padX * 2;

  doc.font("Helvetica").fontSize(9.5);
  const keyH = doc.heightOfString(keyText, { width: keyTextW, align: "center" });

  const displayText = sanitizeStr(valueSpec.text, "—");
  const align = valueSpec.leftAlign ? "left" : "center";

  doc.font("Helvetica").fontSize(9.5);
  const valH = doc.heightOfString(displayText, { width: valTextW, align });

  const rowH = Math.max(22, Math.max(keyH, valH) + padY * 2);

  // Cell backgrounds & borders
  doc.save();
  doc.fillColor(COLORS.tableFill).strokeColor(COLORS.border).lineWidth(0.8);
  doc.rect(MARGIN, y, KEY_COL_W, rowH).fillAndStroke();
  doc.rect(MARGIN + KEY_COL_W, y, VAL_COL_W, rowH).fillAndStroke();
  doc.restore();

  // Key text vertically centered
  const keyY = y + (rowH - keyH) / 2;
  doc
    .font("Helvetica")
    .fontSize(9.5)
    .fillColor(COLORS.text)
    .text(keyText, MARGIN + padX, keyY, { width: keyTextW, align: "center" });

  // Value text
  const valY = valueSpec.leftAlign ? y + padY : y + (rowH - valH) / 2;
  if (valueSpec.url) {
    doc
      .font("Helvetica")
      .fontSize(9.5)
      .fillColor(COLORS.link)
      .text(displayText, MARGIN + KEY_COL_W + padX, valY, {
        width: valTextW,
        align,
        link: valueSpec.url,
        underline: true
      });
  } else {
    doc
      .font("Helvetica")
      .fontSize(9.5)
      .fillColor(COLORS.text)
      .text(displayText, MARGIN + KEY_COL_W + padX, valY, {
        width: valTextW,
        align
      });
  }

  return y + rowH;
}

function drawTable(doc, startY, rows) {
  let y = startY;
  for (const [key, spec] of rows) {
    y = drawTableRow(doc, y, key, spec);
  }
  return y;
}

function getTableRows(category, data) {
  const caseNumber = sanitizeStr(data.caseNumber, "0000");
  const transcriptUrl = sanitizeSafeUrl(data.transcriptLink);
  const profileUrl = sanitizeSafeUrl(data.profileLink);

  if (category === "corruption_report") {
    const suspect = sanitizeStr(data.suspectName, "Unknown");
    return {
      outlines: [
        ["Case Number", { text: caseNumber }],
        ["Primary Agent", { text: sanitizeStr(data.primaryAgent) }],
        ["Agents Participated", { text: sanitizeStr(data.agentsParticipated) }],
        ["Transcript Link", { text: transcriptUrl || sanitizeStr(data.transcriptLink), url: transcriptUrl }]
      ],
      subject: [
        ["Accused Username", { text: suspect }],
        ["Roblox Profile Link", { text: profileUrl ? `${suspect} — Profile` : "—", url: profileUrl }],
        ["Branch", { text: sanitizeStr(data.branch) }],
        ["Offense", { text: sanitizeStr(data.offense) }],
        ["Offense Number", { text: sanitizeStr(data.offenseNumber) }]
      ],
      info: [["Verdict", { text: sanitizeStr(data.verdict) }]]
    };
  }

  if (category === "ban_appeal") {
    const appellant = sanitizeStr(data.appellantName, "Unknown");
    return {
      outlines: [
        ["Case Number", { text: caseNumber }],
        ["Agents Participated", { text: sanitizeStr(data.agentsParticipated) }],
        ["Transcript Link", { text: transcriptUrl || sanitizeStr(data.transcriptLink), url: transcriptUrl }]
      ],
      subject: [
        ["Appealer Username", { text: appellant }],
        ["Roblox Profile Link", { text: profileUrl ? `${appellant} — Profile` : "—", url: profileUrl }],
        ["Banned From", { text: sanitizeStr(data.bannedFrom) }],
        ["Ban Reason", { text: sanitizeStr(data.banReason) }]
      ],
      info: [["Outcome", { text: sanitizeStr(data.outcome) }]]
    };
  }

  // corruption_appeal
  const appellant = sanitizeStr(data.appellantName, "Unknown");
  return {
    outlines: [
      ["Case Number", { text: caseNumber }],
      ["Agents Participated", { text: sanitizeStr(data.agentsParticipated) }],
      ["Transcript Link", { text: transcriptUrl || sanitizeStr(data.transcriptLink), url: transcriptUrl }]
    ],
    subject: [
      ["Appealer Username", { text: appellant }],
      ["Roblox Profile Link", { text: profileUrl ? `${appellant} — Profile` : "—", url: profileUrl }],
      ["Punishment Appealed", { text: sanitizeStr(data.punishmentType) }],
      ["Original Offense", { text: sanitizeStr(data.originalOffense) }]
    ],
    info: [["Outcome", { text: sanitizeStr(data.outcome) }]]
  };
}

function drawPageOneHeader(doc, cfg, data) {
  let y = 36;

  // Division title
  doc
    .font("Helvetica-Bold")
    .fontSize(10.5)
    .fillColor(COLORS.text)
    .text(cfg.divisionHeader, MARGIN, y, { width: CONTENT_W, align: "center" });

  y += 18;

  // Seals (left & right)
  const sealSize = 60;
  if (fs.existsSync(SEAL_PATH)) {
    try {
      doc.image(SEAL_PATH, MARGIN + 6, y, { width: sealSize, height: sealSize });
      doc.image(SEAL_PATH, PAGE_W - MARGIN - sealSize - 6, y, { width: sealSize, height: sealSize });
    } catch {
      // Ignore if seal fails
    }
  }

  // Center corps header
  doc
    .font("Helvetica")
    .fontSize(13)
    .fillColor(COLORS.text)
    .text("JUDGE ADVOCATE\nGENERAL'S CORPS", MARGIN + 80, y + 6, {
      width: CONTENT_W - 160,
      align: "center"
    });

  doc
    .font("Helvetica-Bold")
    .fontSize(12)
    .fillColor(COLORS.text)
    .text(cfg.docSubtitle, MARGIN + 80, y + 46, {
      width: CONTENT_W - 160,
      align: "center"
    });

  y += 78;

  // Organization & Report Title
  const caseNumber = sanitizeStr(data.caseNumber, "0000");
  doc
    .font("Helvetica-Bold")
    .fontSize(11)
    .fillColor(COLORS.text)
    .text("United States Armed Forces", MARGIN, y, { width: CONTENT_W, align: "center" });
  y += 15;

  doc
    .font("Helvetica-Bold")
    .fontSize(11)
    .fillColor(COLORS.text)
    .text(`${cfg.docTitlePrefix} #${caseNumber}`, MARGIN, y, { width: CONTENT_W, align: "center" });
  y += 18;

  // Classification Level + Colored Pill
  const classification = sanitizeStr(data.classification, "Restricted");
  const badgeColor =
    classification === "Confidential"
      ? COLORS.confidential
      : classification === "Unclassified"
      ? COLORS.unclassified
      : COLORS.restricted;

  const labelText = "CLASSIFICATION LEVEL:";
  doc.font("Helvetica-Bold").fontSize(10);
  const labelW = doc.widthOfString(labelText);
  doc.font("Helvetica-Bold").fontSize(9.5);
  const badgeW = doc.widthOfString(classification) + 18;
  const totalW = labelW + 6 + badgeW;
  const startX = (PAGE_W - totalW) / 2;

  doc
    .font("Helvetica-Bold")
    .fontSize(10)
    .fillColor(COLORS.classificationLabel)
    .text(labelText, startX, y + 2, { lineBreak: false });

  doc.save();
  doc.roundedRect(startX + labelW + 6, y, badgeW, 16, 7).fill(badgeColor);
  doc
    .font("Helvetica-Bold")
    .fontSize(9)
    .fillColor("#FFFFFF")
    .text(classification, startX + labelW + 6, y + 3.5, {
      width: badgeW,
      align: "center",
      lineBreak: false
    });
  doc.restore();

  return y + 32;
}

function drawEvidencePages(doc, cfg, data, screenshots, startPageNum) {
  let pageNum = startPageNum;
  let y = 52;

  // Top details table on Page 2
  const detailsText = sanitizeStr(data.caseDetails, "—");
  const commentsText = sanitizeStr(data.additionalComments, "N/A");

  y = drawTable(doc, y, [
    [cfg.detailsRowLabel, { text: detailsText, leftAlign: true }],
    ["Additional Comments", { text: commentsText }]
  ]);

  y += 22;
  y = drawSectionLabel(doc, "Proof and Evidence →", y);

  const extraLinks = Array.isArray(data.extraLinks) ? data.extraLinks : [];
  const hasAnyEvidence = screenshots.length > 0 || extraLinks.length > 0;

  if (!hasAnyEvidence) {
    drawTableRow(doc, y, cfg.evidenceRowLabel, { text: "No screenshots attached" });
    drawFooter(doc, pageNum);
    return;
  }

  // Render extra links table first if provided
  if (extraLinks.length > 0) {
    const padX = 8;
    const padY = 6;
    const valTextW = VAL_COL_W - padX * 2;
    doc.font("Helvetica").fontSize(9);
    const linksHeight = extraLinks.reduce(
      (sum, lnk) => sum + doc.heightOfString(lnk, { width: valTextW }) + 3,
      0
    );
    const rowH = Math.max(28, linksHeight + padY * 2);

    doc.save();
    doc.fillColor(COLORS.tableFill).strokeColor(COLORS.border).lineWidth(0.8);
    doc.rect(MARGIN, y, KEY_COL_W, rowH).fillAndStroke();
    doc.rect(MARGIN + KEY_COL_W, y, VAL_COL_W, rowH).fillAndStroke();
    doc.restore();

    doc
      .font("Helvetica")
      .fontSize(9.5)
      .fillColor(COLORS.text)
      .text("Evidence Links", MARGIN + padX, y + 8, { width: KEY_COL_W - padX * 2, align: "center" });

    let linkY = y + padY;
    for (const lnk of extraLinks) {
      const safe = sanitizeSafeUrl(lnk);
      const h = doc.heightOfString(lnk, { width: valTextW });
      doc
        .font("Helvetica")
        .fontSize(9)
        .fillColor(safe ? COLORS.link : COLORS.text)
        .text(lnk, MARGIN + KEY_COL_W + padX, linkY, {
          width: valTextW,
          align: "left",
          link: safe || undefined,
          underline: Boolean(safe)
        });
      linkY += h + 3;
    }
    y += rowH;
  }

  // Render uploaded screenshots inside Proof and Evidence table cells
  const maxY = PAGE_H - 60;
  for (let i = 0; i < screenshots.length; i++) {
    const file = screenshots[i];
    const maxImgW = VAL_COL_W - 20;
    const maxImgH = 260;

    let imgObj = null;
    let drawW = maxImgW;
    let drawH = 120;

    try {
      imgObj = doc.openImage(file.buffer);
      const scale = Math.min(maxImgW / imgObj.width, maxImgH / imgObj.height, 1);
      drawW = Math.round(imgObj.width * scale);
      drawH = Math.round(imgObj.height * scale);
    } catch {
      imgObj = null;
    }

    const caption = `Attachment ${i + 1}: ${file.originalname || `evidence_${i + 1}.jpg`}`;
    const cellH = (imgObj ? drawH + 26 : 30) + 12;

    if (y + cellH > maxY) {
      drawFooter(doc, pageNum);
      doc.addPage();
      pageNum += 1;
      drawWatermark(doc);
      y = 52;
      y = drawSectionLabel(doc, "Proof and Evidence (Continued) →", y);
    }

    doc.save();
    doc.fillColor(COLORS.tableFill).strokeColor(COLORS.border).lineWidth(0.8);
    doc.rect(MARGIN, y, KEY_COL_W, cellH).fillAndStroke();
    doc.rect(MARGIN + KEY_COL_W, y, VAL_COL_W, cellH).fillAndStroke();
    doc.restore();

    const rowLabel = i === 0 ? cfg.evidenceRowLabel : `Evidence #${i + 1}`;
    doc
      .font("Helvetica")
      .fontSize(9.5)
      .fillColor(COLORS.text)
      .text(rowLabel, MARGIN + 8, y + 12, { width: KEY_COL_W - 16, align: "center" });

    doc
      .font("Helvetica")
      .fontSize(8.5)
      .fillColor(COLORS.muted)
      .text(caption, MARGIN + KEY_COL_W + 8, y + 6, { width: VAL_COL_W - 16, align: "center" });

    if (imgObj) {
      const imgX = MARGIN + KEY_COL_W + (VAL_COL_W - drawW) / 2;
      const imgY = y + 22;
      doc.image(imgObj, imgX, imgY, { width: drawW, height: drawH });
    }

    y += cellH;
  }

  drawFooter(doc, pageNum);
}

/**
 * Generates the JAGC PDF report and returns a Node Buffer.
 */
function generateCasePdf({ category, data, screenshots = [] }) {
  const cfg = CATEGORY_CONFIG[category];
  if (!cfg) {
    throw new Error(`Unsupported category: ${category}`);
  }

  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({
      size: "LETTER",
      margin: MARGIN,
      autoFirstPage: true,
      info: {
        Title: `${cfg.docTitlePrefix} #${sanitizeStr(data.caseNumber, "0000")}`,
        Author: sanitizeStr(data.loggedBy, "JAGC Case Logger"),
        Subject: cfg.docSubtitle
      }
    });

    const chunks = [];
    doc.on("data", (c) => chunks.push(c));
    doc.on("end", () => resolve(Buffer.concat(chunks)));
    doc.on("error", reject);

    // Page 1
    drawWatermark(doc);
    let y = drawPageOneHeader(doc, cfg, data);

    const tables = getTableRows(category, data);

    y = drawSectionLabel(doc, "Case Outlines →", y);
    y = drawTable(doc, y, tables.outlines);

    y += 16;
    y = drawSectionLabel(doc, cfg.subjectSectionTitle, y);
    y = drawTable(doc, y, tables.subject);

    y += 16;
    y = drawSectionLabel(doc, "Case Information →", y);
    y = drawTable(doc, y, tables.info);

    drawFooter(doc, 1);

    // Page 2+
    doc.addPage();
    drawWatermark(doc);
    drawEvidencePages(doc, cfg, data, screenshots, 2);

    doc.end();
  });
}

module.exports = {
  generateCasePdf
};
