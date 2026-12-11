(() => {
  const CATEGORY_DEFS = {
    corruption_report: {
      id: "corruption_report",
      label: "Corruption Report",
      formTitle: "New Corruption Report",
      formSubtitle:
        "Logs a Criminal Investigation Division corruption report, generates a PDF, and posts to Discord.",
      divisionHeader: "CRIMINAL INVESTIGATION DIVISION",
      docSubtitle: "Investigation Report",
      docTitlePrefix: "Corruption Report",
      evidenceRowLabel: "Direct Messages Screenshots",
      detailsRowLabel: "Case Background",
      fields: [
        { name: "caseNumber", label: "Case Number", type: "text", required: true, placeholder: "e.g. 1700" },
        {
          name: "classification",
          label: "Classification Level",
          type: "select",
          options: ["Restricted", "Confidential", "Unclassified"],
          defaultValue: "Restricted"
        },
        { name: "primaryAgent", label: "Primary Handling Agent", type: "text", required: true, placeholder: "e.g. iiPqpf" },
        { name: "loggedBy", label: "Logged By (Your Username)", type: "text", required: true, placeholder: "e.g. VVormate" },
        {
          name: "agentsParticipated",
          label: "Agents Participated",
          type: "text",
          required: true,
          fullWidth: true,
          placeholder: "Comma-separated usernames, e.g. VVormate, Shadow_GalaxyX, AGENCYAGENT4"
        },
        { name: "suspectName", label: "Accused / Suspect Username", type: "text", required: true, placeholder: "e.g. Jackfrosthoothless" },
        {
          name: "profileLink",
          label: "Roblox Profile Link",
          type: "url",
          required: true,
          placeholder: "https://www.roblox.com/users/98579825/profile"
        },
        {
          name: "branch",
          label: "Branch / Agency",
          type: "text",
          required: true,
          list: "branchOptions",
          placeholder: "e.g. Marine Corps"
        },
        { name: "offense", label: "Offense", type: "text", required: true, placeholder: "e.g. Bias/Free Ranking" },
        {
          name: "offenseNumber",
          label: "Offense Number",
          type: "text",
          required: true,
          list: "offenseNumberOptions",
          placeholder: "e.g. Not counted as an offense"
        },
        {
          name: "verdict",
          label: "Verdict",
          type: "text",
          required: true,
          list: "verdictOptions",
          placeholder: "e.g. Case Closed"
        },
        {
          name: "transcriptLink",
          label: "Transcript Link (Discord Message URL)",
          type: "url",
          required: true,
          fullWidth: true,
          placeholder: "https://discord.com/channels/..."
        },
        {
          name: "caseDetails",
          label: "Case Background",
          type: "textarea",
          required: true,
          fullWidth: true,
          placeholder: "Summarize the investigation findings..."
        },
        {
          name: "additionalComments",
          label: "Additional Comments",
          type: "textarea",
          required: false,
          fullWidth: true,
          defaultValue: "N/A",
          placeholder: "N/A"
        }
      ]
    },

    ban_appeal: {
      id: "ban_appeal",
      label: "Ban Appeal",
      formTitle: "New Ban Appeal Log",
      formSubtitle:
        "Logs a National Security Division ban appeal, generates a PDF, and posts to Discord.",
      divisionHeader: "NATIONAL SECURITY DIVISION",
      docSubtitle: "Ban Appeal Log",
      docTitlePrefix: "Ban Appeal",
      evidenceRowLabel: "Screenshot of the Appeal",
      detailsRowLabel: "Case Details",
      fields: [
        { name: "caseNumber", label: "Case Number", type: "text", required: true, placeholder: "e.g. 5479" },
        {
          name: "classification",
          label: "Classification Level",
          type: "select",
          options: ["Restricted", "Confidential", "Unclassified"],
          defaultValue: "Restricted"
        },
        { name: "loggedBy", label: "Logged By (Your Username)", type: "text", required: true, placeholder: "e.g. AGENCYAGENT4" },
        {
          name: "bannedFrom",
          label: "Banned From",
          type: "text",
          required: true,
          list: "bannedFromOptions",
          placeholder: "e.g. Both / Discord / Academy"
        },
        {
          name: "agentsParticipated",
          label: "Agents Participated",
          type: "text",
          required: true,
          fullWidth: true,
          placeholder: "Comma-separated usernames"
        },
        { name: "appellantName", label: "Appellant Username", type: "text", required: true, placeholder: "e.g. GusestGouse" },
        {
          name: "profileLink",
          label: "Roblox Profile Link",
          type: "url",
          required: true,
          placeholder: "https://www.roblox.com/users/9044965656/profile"
        },
        { name: "banReason", label: "Ban Reason", type: "text", required: true, placeholder: "e.g. Slurs in VC." },
        {
          name: "outcome",
          label: "Outcome",
          type: "text",
          required: true,
          list: "outcomeOptions",
          placeholder: "e.g. Appeal Rejected"
        },
        {
          name: "transcriptLink",
          label: "Transcript Link (Discord Message URL)",
          type: "url",
          required: true,
          fullWidth: true,
          placeholder: "https://discord.com/channels/..."
        },
        {
          name: "caseDetails",
          label: "Case Details",
          type: "textarea",
          required: true,
          fullWidth: true,
          placeholder: "Explain the appeal statement, agent questioning, and reasoning..."
        },
        {
          name: "additionalComments",
          label: "Additional Comments",
          type: "textarea",
          required: false,
          fullWidth: true,
          defaultValue: "N/A",
          placeholder: "N/A"
        }
      ]
    },

    corruption_appeal: {
      id: "corruption_appeal",
      label: "Corruption Appeal",
      formTitle: "New Corruption Appeal Log",
      formSubtitle:
        "Logs a Criminal Investigation Division corruption appeal, generates a PDF, and posts to Discord.",
      divisionHeader: "CRIMINAL INVESTIGATION DIVISION",
      docSubtitle: "Corruption Appeal Log",
      docTitlePrefix: "Corruption Appeal",
      evidenceRowLabel: "Screenshot of the Appeal",
      detailsRowLabel: "Case Details",
      fields: [
        { name: "caseNumber", label: "Case Number", type: "text", required: true, placeholder: "e.g. 1705" },
        {
          name: "classification",
          label: "Classification Level",
          type: "select",
          options: ["Restricted", "Confidential", "Unclassified"],
          defaultValue: "Restricted"
        },
        { name: "loggedBy", label: "Logged By (Your Username)", type: "text", required: true, placeholder: "e.g. VVormate" },
        {
          name: "punishmentType",
          label: "Punishment Appealed",
          type: "text",
          required: true,
          placeholder: "e.g. Department Blacklist / Demotion / Both"
        },
        {
          name: "agentsParticipated",
          label: "Agents Participated",
          type: "text",
          required: true,
          fullWidth: true,
          placeholder: "Comma-separated usernames"
        },
        { name: "appellantName", label: "Appellant Username", type: "text", required: true, placeholder: "Roblox username" },
        {
          name: "profileLink",
          label: "Roblox Profile Link",
          type: "url",
          required: true,
          placeholder: "https://www.roblox.com/users/123456/profile"
        },
        {
          name: "originalOffense",
          label: "Original Offense / Reason",
          type: "text",
          required: true,
          placeholder: "e.g. Bias / Free Ranking"
        },
        {
          name: "outcome",
          label: "Outcome",
          type: "text",
          required: true,
          list: "outcomeOptions",
          placeholder: "e.g. Appeal Accepted / Appeal Rejected"
        },
        {
          name: "transcriptLink",
          label: "Transcript Link (Discord Message URL)",
          type: "url",
          required: true,
          fullWidth: true,
          placeholder: "https://discord.com/channels/..."
        },
        {
          name: "caseDetails",
          label: "Case Details",
          type: "textarea",
          required: true,
          fullWidth: true,
          placeholder: "Explain the appeal statement, findings, and final decision..."
        },
        {
          name: "additionalComments",
          label: "Additional Comments",
          type: "textarea",
          required: false,
          fullWidth: true,
          defaultValue: "N/A",
          placeholder: "N/A"
        }
      ]
    }
  };

  // State
  let currentCategory = "corruption_report";
  let formValues = {};
  let evidenceFiles = []; // { id, name, previewUrl, blob }

  // DOM
  const catTabs = document.querySelectorAll(".cat-tab");
  const formTitleEl = document.getElementById("formTitle");
  const formSubtitleEl = document.getElementById("formSubtitle");
  const dynamicFieldsEl = document.getElementById("dynamicFields");
  const caseForm = document.getElementById("caseForm");
  const evidenceInput = document.getElementById("evidenceInput");
  const dropZone = document.getElementById("dropZone");
  const evidencePreviewList = document.getElementById("evidencePreviewList");
  const extraLinksInput = document.getElementById("extraLinksInput");
  const accessPinInput = document.getElementById("accessPinInput");
  const formAlert = document.getElementById("formAlert");
  const submitBtn = document.getElementById("submitBtn");
  const printPreviewBtn = document.getElementById("printPreviewBtn");
  const clearFormBtn = document.getElementById("clearFormBtn");
  const resultCard = document.getElementById("resultCard");
  const resultSummary = document.getElementById("resultSummary");
  const resultLinks = document.getElementById("resultLinks");
  const previewContainer = document.getElementById("previewContainer");
  const toggleMobilePreviewBtn = document.getElementById("toggleMobilePreviewBtn");

  // Settings Modal DOM
  const botStatusPill = document.getElementById("botStatusPill");
  const botStatusText = document.getElementById("botStatusText");
  const openSettingsBtn = document.getElementById("openSettingsBtn");
  const closeSettingsBtn = document.getElementById("closeSettingsBtn");
  const settingsModal = document.getElementById("settingsModal");
  const apiUrlInput = document.getElementById("apiUrlInput");
  const savedPinInput = document.getElementById("savedPinInput");
  const testConnectionBtn = document.getElementById("testConnectionBtn");
  const saveSettingsBtn = document.getElementById("saveSettingsBtn");
  const settingsTestStatus = document.getElementById("settingsTestStatus");

  const STORAGE_KEYS = {
    API_URL: "jagc_bot_api_url",
    PIN: "jagc_bot_pin"
  };

  function getApiBaseUrl() {
    const params = new URLSearchParams(window.location.search);
    const fromQuery = params.get("api");
    if (fromQuery) {
      const cleaned = fromQuery.replace(/\/+$/, "");
      localStorage.setItem(STORAGE_KEYS.API_URL, cleaned);
      return cleaned;
    }

    const saved = localStorage.getItem(STORAGE_KEYS.API_URL);
    if (saved) return saved.replace(/\/+$/, "");

    const configured = (window.JAGC_CONFIG && window.JAGC_CONFIG.DEFAULT_API_URL) || "";
    if (configured) return configured.replace(/\/+$/, "");

    if (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1") {
      return "http://localhost:3000";
    }
    return "";
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatSafeUrl(url) {
    const trimmed = String(url || "").trim();
    if (!trimmed) return "";
    if (/^https?:\/\//i.test(trimmed)) return trimmed;
    return "";
  }

  function showAlert(el, message, type = "error") {
    el.textContent = message;
    el.className = `alert alert-${type}`;
    el.classList.remove("hidden");
  }

  function hideAlert(el) {
    el.classList.add("hidden");
  }

  async function checkBotHealth(baseUrl, targetStatusEl = null) {
    if (!baseUrl) {
      botStatusPill.className = "status-pill status-offline";
      botStatusText.textContent = "Bot URL Not Set";
      if (targetStatusEl) {
        showAlert(targetStatusEl, "Please enter your Bot API Base URL first.", "error");
      }
      return false;
    }

    botStatusPill.className = "status-pill status-unknown";
    botStatusText.textContent = "Checking Bot...";

    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 10000);
      const res = await fetch(`${baseUrl}/api/health`, { signal: controller.signal });
      clearTimeout(timer);

      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();

      if (data.discordReady) {
        botStatusPill.className = "status-pill status-online";
        botStatusText.textContent = `Bot Online (${data.botTag || "Connected"})`;
        if (targetStatusEl) {
          showAlert(targetStatusEl, `Connected! Discord bot "${data.botTag}" is online.`, "success");
        }
        return true;
      } else {
        botStatusPill.className = "status-pill status-unknown";
        botStatusText.textContent = "API Online (Discord Connecting)";
        if (targetStatusEl) {
          showAlert(targetStatusEl, "API server responded, but Discord bot is still connecting.", "error");
        }
        return false;
      }
    } catch (err) {
      botStatusPill.className = "status-pill status-offline";
      botStatusText.textContent = "Bot Offline / Waking";
      if (targetStatusEl) {
        showAlert(
          targetStatusEl,
          `Could not reach ${baseUrl}. If hosted on a free service (like Render), wait ~30 seconds for it to wake up and try again.`,
          "error"
        );
      }
      return false;
    }
  }

  function renderFormFields() {
    const def = CATEGORY_DEFS[currentCategory];
    formTitleEl.textContent = def.formTitle;
    formSubtitleEl.textContent = def.formSubtitle;

    dynamicFieldsEl.innerHTML = "";

    def.fields.forEach((field) => {
      const group = document.createElement("div");
      group.className = `field-group${field.fullWidth ? " full-width" : ""}`;

      const label = document.createElement("label");
      label.setAttribute("for", `field_${field.name}`);
      label.innerHTML = `${escapeHtml(field.label)}${field.required ? '<span class="req">*</span>' : ""}`;
      group.appendChild(label);

      const savedVal =
        formValues[field.name] !== undefined
          ? formValues[field.name]
          : field.defaultValue !== undefined
          ? field.defaultValue
          : "";
      formValues[field.name] = savedVal;

      let inputEl;
      if (field.type === "select") {
        inputEl = document.createElement("select");
        field.options.forEach((opt) => {
          const o = document.createElement("option");
          o.value = opt;
          o.textContent = opt;
          if (opt === savedVal) o.selected = true;
          inputEl.appendChild(o);
        });
      } else if (field.type === "textarea") {
        inputEl = document.createElement("textarea");
        inputEl.rows = 3;
        inputEl.value = savedVal;
      } else {
        inputEl = document.createElement("input");
        inputEl.type = field.type || "text";
        inputEl.value = savedVal;
        if (field.list) inputEl.setAttribute("list", field.list);
      }

      inputEl.id = `field_${field.name}`;
      inputEl.name = field.name;
      if (field.placeholder) inputEl.placeholder = field.placeholder;
      if (field.required) inputEl.required = true;

      inputEl.addEventListener("input", (e) => {
        formValues[field.name] = e.target.value;
        renderPreview();
      });
      inputEl.addEventListener("change", (e) => {
        formValues[field.name] = e.target.value;
        renderPreview();
      });

      group.appendChild(inputEl);
      dynamicFieldsEl.appendChild(group);
    });

    renderPreview();
  }

  function renderPreview() {
    const def = CATEGORY_DEFS[currentCategory];
    const cfg = window.JAGC_CONFIG || {};
    const orgName = cfg.ORGANIZATION_NAME || "United States Armed Forces";
    const corpsName = cfg.CORPS_NAME || "JUDGE ADVOCATE GENERAL'S CORPS";
    const footerText = cfg.FOOTER_TEXT || "PROPERTY OF JAGC - LEAKING WILL RESULT IN CONSEQUENCES";

    const v = (key, fallback = "—") => {
      const val = (formValues[key] || "").trim();
      return val ? val : fallback;
    };

    const caseNum = v("caseNumber", "0000");
    const classification = v("classification", "Restricted");
    const classCss =
      classification === "Confidential"
        ? "class-confidential"
        : classification === "Unclassified"
        ? "class-unclassified"
        : "class-restricted";

    const profileUrl = formatSafeUrl(formValues.profileLink);
    const transcriptUrl = formatSafeUrl(formValues.transcriptLink);

    let outlinesRows = "";
    let subjectSectionTitle = "";
    let subjectRows = "";
    let infoRows = "";

    if (currentCategory === "corruption_report") {
      const suspect = v("suspectName", "Username");
      outlinesRows = `
        <tr><td class="doc-key">Case Number</td><td class="doc-val">${escapeHtml(caseNum)}</td></tr>
        <tr><td class="doc-key">Primary Agent</td><td class="doc-val">${escapeHtml(v("primaryAgent"))}</td></tr>
        <tr><td class="doc-key">Agents Participated</td><td class="doc-val">${escapeHtml(v("agentsParticipated"))}</td></tr>
        <tr><td class="doc-key">Transcript Link</td><td class="doc-val">${
          transcriptUrl
            ? `<a href="${escapeHtml(transcriptUrl)}" target="_blank" rel="noopener">${escapeHtml(transcriptUrl)}</a>`
            : escapeHtml(v("transcriptLink"))
        }</td></tr>
      `;
      subjectSectionTitle = "Accused Information →";
      subjectRows = `
        <tr><td class="doc-key">Accused Username</td><td class="doc-val">${escapeHtml(suspect)}</td></tr>
        <tr><td class="doc-key">Roblox Profile Link</td><td class="doc-val">${
          profileUrl
            ? `<a href="${escapeHtml(profileUrl)}" target="_blank" rel="noopener">${escapeHtml(suspect)} — Profile</a>`
            : "—"
        }</td></tr>
        <tr><td class="doc-key">Branch</td><td class="doc-val">${escapeHtml(v("branch"))}</td></tr>
        <tr><td class="doc-key">Offense</td><td class="doc-val">${escapeHtml(v("offense"))}</td></tr>
        <tr><td class="doc-key">Offense Number</td><td class="doc-val">${escapeHtml(v("offenseNumber"))}</td></tr>
      `;
      infoRows = `
        <tr><td class="doc-key">Verdict</td><td class="doc-val">${escapeHtml(v("verdict"))}</td></tr>
      `;
    } else if (currentCategory === "ban_appeal") {
      const appellant = v("appellantName", "Username");
      outlinesRows = `
        <tr><td class="doc-key">Case Number</td><td class="doc-val">${escapeHtml(caseNum)}</td></tr>
        <tr><td class="doc-key">Agents Participated</td><td class="doc-val">${escapeHtml(v("agentsParticipated"))}</td></tr>
        <tr><td class="doc-key">Transcript Link</td><td class="doc-val">${
          transcriptUrl
            ? `<a href="${escapeHtml(transcriptUrl)}" target="_blank" rel="noopener">${escapeHtml(transcriptUrl)}</a>`
            : escapeHtml(v("transcriptLink"))
        }</td></tr>
      `;
      subjectSectionTitle = "Appealer Information →";
      subjectRows = `
        <tr><td class="doc-key">Appealer Username</td><td class="doc-val">${escapeHtml(appellant)}</td></tr>
        <tr><td class="doc-key">Roblox Profile Link</td><td class="doc-val">${
          profileUrl
            ? `<a href="${escapeHtml(profileUrl)}" target="_blank" rel="noopener">${escapeHtml(appellant)} — Profile</a>`
            : "—"
        }</td></tr>
        <tr><td class="doc-key">Banned From</td><td class="doc-val">${escapeHtml(v("bannedFrom"))}</td></tr>
        <tr><td class="doc-key">Ban Reason</td><td class="doc-val">${escapeHtml(v("banReason"))}</td></tr>
      `;
      infoRows = `
        <tr><td class="doc-key">Outcome</td><td class="doc-val">${escapeHtml(v("outcome"))}</td></tr>
      `;
    } else {
      const appellant = v("appellantName", "Username");
      outlinesRows = `
        <tr><td class="doc-key">Case Number</td><td class="doc-val">${escapeHtml(caseNum)}</td></tr>
        <tr><td class="doc-key">Agents Participated</td><td class="doc-val">${escapeHtml(v("agentsParticipated"))}</td></tr>
        <tr><td class="doc-key">Transcript Link</td><td class="doc-val">${
          transcriptUrl
            ? `<a href="${escapeHtml(transcriptUrl)}" target="_blank" rel="noopener">${escapeHtml(transcriptUrl)}</a>`
            : escapeHtml(v("transcriptLink"))
        }</td></tr>
      `;
      subjectSectionTitle = "Appealer Information →";
      subjectRows = `
        <tr><td class="doc-key">Appealer Username</td><td class="doc-val">${escapeHtml(appellant)}</td></tr>
        <tr><td class="doc-key">Roblox Profile Link</td><td class="doc-val">${
          profileUrl
            ? `<a href="${escapeHtml(profileUrl)}" target="_blank" rel="noopener">${escapeHtml(appellant)} — Profile</a>`
            : "—"
        }</td></tr>
        <tr><td class="doc-key">Punishment Appealed</td><td class="doc-val">${escapeHtml(v("punishmentType"))}</td></tr>
        <tr><td class="doc-key">Original Offense</td><td class="doc-val">${escapeHtml(v("originalOffense"))}</td></tr>
      `;
      infoRows = `
        <tr><td class="doc-key">Outcome</td><td class="doc-val">${escapeHtml(v("outcome"))}</td></tr>
      `;
    }

    const extraLinks = (extraLinksInput.value || "")
      .split(/\r?\n/)
      .map((s) => s.trim())
      .filter(Boolean);

    let evidenceCellHtml = "";
    if (evidenceFiles.length === 0 && extraLinks.length === 0) {
      evidenceCellHtml = `<span style="color:#555">No screenshots attached</span>`;
    } else {
      const imgHtml = evidenceFiles
        .map(
          (f) =>
            `<div style="margin-bottom:8px;"><div style="font-size:10px;color:#333;margin-bottom:2px;">Attachment: ${escapeHtml(
              f.name
            )}</div><img class="doc-evidence-img" src="${f.previewUrl}" alt="${escapeHtml(f.name)}" /></div>`
        )
        .join("");
      const linksHtml = extraLinks
        .map((lnk) => {
          const safe = formatSafeUrl(lnk);
          return safe
            ? `<div><a href="${escapeHtml(safe)}" target="_blank" rel="noopener">${escapeHtml(safe)}</a></div>`
            : `<div>${escapeHtml(lnk)}</div>`;
        })
        .join("");
      evidenceCellHtml = imgHtml + linksHtml;
    }

    previewContainer.innerHTML = `
      <article class="doc-page">
        <img src="assets/watermark.png" alt="" class="doc-watermark" />
        <div class="doc-content">
          <div class="doc-division">${escapeHtml(def.divisionHeader)}</div>

          <div class="doc-header-row">
            <img src="assets/seal.png" alt="JAGC Seal" class="doc-seal" />
            <div class="doc-corps-block">
              <div class="doc-corps-title">${escapeHtml(corpsName)}</div>
              <div class="doc-type-subtitle">${escapeHtml(def.docSubtitle)}</div>
            </div>
            <img src="assets/seal.png" alt="JAGC Seal" class="doc-seal" />
          </div>

          <div class="doc-report-title-block">
            <div class="doc-org-name">${escapeHtml(orgName)}</div>
            <div class="doc-case-heading">${escapeHtml(def.docTitlePrefix)} #${escapeHtml(caseNum)}</div>
            <div class="doc-classification">
              <span>CLASSIFICATION LEVEL:</span>
              <span class="class-badge ${classCss}">${escapeHtml(classification)}</span>
            </div>
          </div>

          <div class="doc-section-label">Case Outlines →</div>
          <table class="doc-table"><tbody>${outlinesRows}</tbody></table>

          <div class="doc-section-label">${escapeHtml(subjectSectionTitle)}</div>
          <table class="doc-table"><tbody>${subjectRows}</tbody></table>

          <div class="doc-section-label">Case Information →</div>
          <table class="doc-table"><tbody>${infoRows}</tbody></table>

          <div class="doc-footer">PAGE 1 &nbsp;&nbsp;|&nbsp;&nbsp; ${escapeHtml(footerText)}</div>
        </div>
      </article>

      <article class="doc-page">
        <img src="assets/watermark.png" alt="" class="doc-watermark" />
        <div class="doc-content">
          <table class="doc-table" style="margin-top: 8px;">
            <tbody>
              <tr>
                <td class="doc-key">${escapeHtml(def.detailsRowLabel)}</td>
                <td class="doc-val left-align">${escapeHtml(v("caseDetails", "—"))}</td>
              </tr>
              <tr>
                <td class="doc-key">Additional Comments</td>
                <td class="doc-val">${escapeHtml(v("additionalComments", "N/A"))}</td>
              </tr>
            </tbody>
          </table>

          <div class="doc-section-label" style="margin-top: 22px;">Proof and Evidence →</div>
          <table class="doc-table">
            <tbody>
              <tr>
                <td class="doc-key" style="vertical-align: top; padding-top: 12px;">${escapeHtml(
                  def.evidenceRowLabel
                )}</td>
                <td class="doc-val">${evidenceCellHtml}</td>
              </tr>
            </tbody>
          </table>

          <div class="doc-footer">PAGE 2 &nbsp;&nbsp;|&nbsp;&nbsp; ${escapeHtml(footerText)}</div>
        </div>
      </article>
    `;
  }

  // Convert any uploaded image (including .webp) into compressed JPEG/PNG for reliable PDF embedding
  function normalizeImageFile(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error(`Failed to read ${file.name}`));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error(`Unsupported image format: ${file.name}`));
        img.onload = () => {
          const maxDim = 1400;
          let w = img.width;
          let h = img.height;
          if (w > maxDim || h > maxDim) {
            const scale = Math.min(maxDim / w, maxDim / h);
            w = Math.round(w * scale);
            h = Math.round(h * scale);
          }

          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, w, h);
          ctx.drawImage(img, 0, 0, w, h);

          canvas.toBlob(
            (blob) => {
              if (!blob) return reject(new Error(`Could not convert ${file.name}`));
              const cleanBase = file.name.replace(/\.[^.]+$/, "");
              resolve({
                id: `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
                name: `${cleanBase}.jpg`,
                previewUrl: URL.createObjectURL(blob),
                blob
              });
            },
            "image/jpeg",
            0.86
          );
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  async function handleFilesAdded(files) {
    hideAlert(formAlert);
    const list = Array.from(files).filter((f) => f.type.startsWith("image/"));
    if (list.length === 0) return;

    if (evidenceFiles.length + list.length > 15) {
      showAlert(formAlert, "Maximum 15 screenshots allowed per submission.", "error");
      return;
    }

    for (const f of list) {
      try {
        const normalized = await normalizeImageFile(f);
        evidenceFiles.push(normalized);
      } catch (err) {
        showAlert(formAlert, err.message, "error");
      }
    }
    renderEvidenceThumbnails();
    renderPreview();
  }

  function renderEvidenceThumbnails() {
    evidencePreviewList.innerHTML = "";
    evidenceFiles.forEach((item) => {
      const card = document.createElement("div");
      card.className = "evidence-item";
      card.innerHTML = `
        <img src="${item.previewUrl}" alt="${escapeHtml(item.name)}" />
        <div class="evidence-item-name" title="${escapeHtml(item.name)}">${escapeHtml(item.name)}</div>
        <button type="button" class="evidence-remove" aria-label="Remove screenshot">&times;</button>
      `;
      card.querySelector(".evidence-remove").addEventListener("click", () => {
        URL.revokeObjectURL(item.previewUrl);
        evidenceFiles = evidenceFiles.filter((x) => x.id !== item.id);
        renderEvidenceThumbnails();
        renderPreview();
      });
      evidencePreviewList.appendChild(card);
    });
  }

  // Category tab switching
  catTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      catTabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      currentCategory = tab.dataset.category;
      hideAlert(formAlert);
      resultCard.classList.add("hidden");
      renderFormFields();
    });
  });

  // Dropzone events
  dropZone.addEventListener("click", () => evidenceInput.click());
  evidenceInput.addEventListener("change", (e) => {
    handleFilesAdded(e.target.files);
    evidenceInput.value = "";
  });
  dropZone.addEventListener("dragover", (e) => {
    e.preventDefault();
    dropZone.classList.add("drag-over");
  });
  dropZone.addEventListener("dragleave", () => dropZone.classList.remove("drag-over"));
  dropZone.addEventListener("drop", (e) => {
    e.preventDefault();
    dropZone.classList.remove("drag-over");
    handleFilesAdded(e.dataTransfer.files);
  });

  extraLinksInput.addEventListener("input", renderPreview);

  clearFormBtn.addEventListener("click", () => {
    formValues = {};
    extraLinksInput.value = "";
    evidenceFiles.forEach((f) => URL.revokeObjectURL(f.previewUrl));
    evidenceFiles = [];
    renderEvidenceThumbnails();
    hideAlert(formAlert);
    resultCard.classList.add("hidden");
    renderFormFields();
  });

  printPreviewBtn.addEventListener("click", () => window.print());

  toggleMobilePreviewBtn.addEventListener("click", () => {
    previewContainer.classList.toggle("hidden");
  });

  // Settings Modal
  openSettingsBtn.addEventListener("click", () => {
    apiUrlInput.value = getApiBaseUrl();
    savedPinInput.value = localStorage.getItem(STORAGE_KEYS.PIN) || "";
    hideAlert(settingsTestStatus);
    settingsModal.classList.remove("hidden");
  });

  closeSettingsBtn.addEventListener("click", () => settingsModal.classList.add("hidden"));
  settingsModal.addEventListener("click", (e) => {
    if (e.target === settingsModal) settingsModal.classList.add("hidden");
  });

  testConnectionBtn.addEventListener("click", async () => {
    const url = apiUrlInput.value.trim().replace(/\/+$/, "");
    await checkBotHealth(url, settingsTestStatus);
  });

  saveSettingsBtn.addEventListener("click", async () => {
    const url = apiUrlInput.value.trim().replace(/\/+$/, "");
    const pin = savedPinInput.value;
    if (url) {
      localStorage.setItem(STORAGE_KEYS.API_URL, url);
    } else {
      localStorage.removeItem(STORAGE_KEYS.API_URL);
    }
    if (pin) {
      localStorage.setItem(STORAGE_KEYS.PIN, pin);
      accessPinInput.value = pin;
    } else {
      localStorage.removeItem(STORAGE_KEYS.PIN);
    }
    settingsModal.classList.add("hidden");
    await checkBotHealth(getApiBaseUrl());
  });

  // Form Submission
  caseForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    hideAlert(formAlert);
    resultCard.classList.add("hidden");

    const def = CATEGORY_DEFS[currentCategory];
    for (const field of def.fields) {
      const val = (formValues[field.name] || "").trim();
      if (field.required && !val) {
        showAlert(formAlert, `Please fill in "${field.label}".`, "error");
        const el = document.getElementById(`field_${field.name}`);
        if (el) el.focus();
        return;
      }
      if (field.type === "url" && val && !formatSafeUrl(val)) {
        showAlert(formAlert, `"${field.label}" must start with https:// or http://`, "error");
        return;
      }
    }

    const baseUrl = getApiBaseUrl();
    if (!baseUrl) {
      showAlert(
        formAlert,
        'Bot API URL is not configured yet. Click "Bot Settings" at the top right to connect your bot.',
        "error"
      );
      return;
    }

    const fd = new FormData();
    fd.append("category", currentCategory);

    const payload = { ...formValues };
    if (!payload.additionalComments || !payload.additionalComments.trim()) {
      payload.additionalComments = "N/A";
    }
    payload.extraLinks = (extraLinksInput.value || "")
      .split(/\r?\n/)
      .map((s) => s.trim())
      .filter(Boolean);

    fd.append("data", JSON.stringify(payload));

    const pin = accessPinInput.value || localStorage.getItem(STORAGE_KEYS.PIN) || "";
    if (pin) fd.append("pin", pin);

    evidenceFiles.forEach((item) => {
      fd.append("screenshots", item.blob, item.name);
    });

    submitBtn.disabled = true;
    const origText = submitBtn.textContent;
    submitBtn.textContent = "Generating PDF & Sending to Discord...";

    try {
      const res = await fetch(`${baseUrl}/api/submit`, {
        method: "POST",
        body: fd
      });

      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(json.error || `Server error (${res.status})`);
      }

      resultSummary.textContent = `${def.label} #${payload.caseNumber} has been converted to a PDF and posted to Discord.`;
      resultLinks.innerHTML = "";

      if (json.discordMessageUrl) {
        const a = document.createElement("a");
        a.href = json.discordMessageUrl;
        a.target = "_blank";
        a.rel = "noopener";
        a.className = "btn btn-primary";
        a.textContent = "Open Discord Message";
        resultLinks.appendChild(a);
      }

      if (json.documentUrl) {
        const a = document.createElement("a");
        a.href = json.documentUrl;
        a.target = "_blank";
        a.rel = "noopener";
        a.className = "btn btn-secondary";
        a.textContent = "Open Archived PDF Post";
        resultLinks.appendChild(a);
      }

      if (json.pdfBase64 && json.fileName) {
        const bytes = Uint8Array.from(atob(json.pdfBase64), (c) => c.charCodeAt(0));
        const blob = new Blob([bytes], { type: "application/pdf" });
        const dlUrl = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = dlUrl;
        a.download = json.fileName;
        a.className = "btn btn-secondary";
        a.textContent = "Download PDF Copy";
        resultLinks.appendChild(a);
      }

      resultCard.classList.remove("hidden");
    } catch (err) {
      showAlert(
        formAlert,
        `Submission failed: ${err.message}. Make sure your bot server is online in Bot Settings.`,
        "error"
      );
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = origText;
    }
  });

  // Init
  const savedPin = localStorage.getItem(STORAGE_KEYS.PIN);
  if (savedPin) accessPinInput.value = savedPin;
  renderFormFields();
  checkBotHealth(getApiBaseUrl());
})();
