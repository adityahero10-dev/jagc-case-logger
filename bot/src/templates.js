const CATEGORY_CONFIG = {
  corruption_report: {
    id: "corruption_report",
    badge: "Corruption Report",
    divisionHeader: "CRIMINAL INVESTIGATION DIVISION",
    docSubtitle: "Investigation Report",
    docTitlePrefix: "Corruption Report",
    filePrefix: "Corruption_Report",
    detailsRowLabel: "Case Background",
    evidenceRowLabel: "Direct Messages Screenshots",
    subjectSectionTitle: "Accused Information →",
    requiredFields: [
      "caseNumber",
      "primaryAgent",
      "agentsParticipated",
      "loggedBy",
      "suspectName",
      "profileLink",
      "branch",
      "offense",
      "offenseNumber",
      "verdict",
      "transcriptLink",
      "caseDetails"
    ]
  },
  ban_appeal: {
    id: "ban_appeal",
    badge: "Ban Appeal",
    divisionHeader: "NATIONAL SECURITY DIVISION",
    docSubtitle: "Ban Appeal Log",
    docTitlePrefix: "Ban Appeal",
    filePrefix: "Ban_Appeal",
    detailsRowLabel: "Case Details",
    evidenceRowLabel: "Screenshot of the Appeal",
    subjectSectionTitle: "Appealer Information →",
    requiredFields: [
      "caseNumber",
      "agentsParticipated",
      "loggedBy",
      "appellantName",
      "profileLink",
      "bannedFrom",
      "banReason",
      "outcome",
      "transcriptLink",
      "caseDetails"
    ]
  },
  corruption_appeal: {
    id: "corruption_appeal",
    badge: "Corruption Appeal",
    divisionHeader: "CRIMINAL INVESTIGATION DIVISION",
    docSubtitle: "Corruption Appeal Log",
    docTitlePrefix: "Corruption Appeal",
    filePrefix: "Corruption_Appeal",
    detailsRowLabel: "Case Details",
    evidenceRowLabel: "Screenshot of the Appeal",
    subjectSectionTitle: "Appealer Information →",
    requiredFields: [
      "caseNumber",
      "agentsParticipated",
      "loggedBy",
      "appellantName",
      "profileLink",
      "punishmentType",
      "originalOffense",
      "outcome",
      "transcriptLink",
      "caseDetails"
    ]
  }
};

function sanitizeStr(val, fallback = "") {
  if (val === undefined || val === null) return fallback;
  const s = String(val).trim();
  return s || fallback;
}

function sanitizeSafeUrl(val) {
  const s = sanitizeStr(val);
  return /^https?:\/\/\S+$/i.test(s) ? s : "";
}

function validateSubmission(category, data) {
  const cfg = CATEGORY_CONFIG[category];
  if (!cfg) {
    return { valid: false, error: `Unknown category "${category}".` };
  }
  if (!data || typeof data !== "object") {
    return { valid: false, error: "Invalid form payload." };
  }

  for (const key of cfg.requiredFields) {
    if (!sanitizeStr(data[key])) {
      return { valid: false, error: `Missing required field: ${key}` };
    }
  }

  if (!sanitizeSafeUrl(data.profileLink)) {
    return { valid: false, error: "Profile Link must be a valid http(s) URL." };
  }
  if (!sanitizeSafeUrl(data.transcriptLink)) {
    return { valid: false, error: "Transcript Link must be a valid http(s) URL." };
  }

  return { valid: true, config: cfg };
}

function buildSafeFileName(category, caseNumber) {
  const cfg = CATEGORY_CONFIG[category];
  const cleanNum = sanitizeStr(caseNumber, "case").replace(/[^a-zA-Z0-9_-]/g, "_");
  return `${cfg.filePrefix}_${cleanNum}.pdf`;
}

module.exports = {
  CATEGORY_CONFIG,
  sanitizeStr,
  sanitizeSafeUrl,
  validateSubmission,
  buildSafeFileName
};
