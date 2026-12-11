const { AttachmentBuilder, EmbedBuilder } = require("discord.js");
const { CATEGORY_CONFIG, sanitizeStr, sanitizeSafeUrl } = require("./templates");

const EMBED_COLOR = 0xe07a5f;

function clip(value, maxLen = 1024) {
  const s = sanitizeStr(value, "—");
  return s.length > maxLen ? `${s.slice(0, maxLen - 3)}...` : s;
}

function getTargetChannelId(category) {
  const map = {
    corruption_report: process.env.CORRUPTION_REPORT_CHANNEL_ID,
    ban_appeal: process.env.BAN_APPEAL_CHANNEL_ID,
    corruption_appeal: process.env.CORRUPTION_APPEAL_CHANNEL_ID
  };
  return (map[category] || process.env.LOG_CHANNEL_ID || "").trim();
}

function buildFields(category, data, documentUrl) {
  const caseNumber = clip(data.caseNumber);
  const agents = clip(data.agentsParticipated);
  const profileLink = clip(sanitizeSafeUrl(data.profileLink) || data.profileLink);
  const transcriptLink = clip(sanitizeSafeUrl(data.transcriptLink) || data.transcriptLink);
  const docValue = clip(documentUrl || "Attached below");

  if (category === "corruption_report") {
    return [
      { name: "Agents Participated", value: agents, inline: false },
      { name: "Primary Handling Agent", value: clip(data.primaryAgent), inline: false },
      { name: "Case Number", value: caseNumber, inline: false },
      { name: "Suspect Name", value: clip(data.suspectName), inline: false },
      { name: "Profile link", value: profileLink, inline: false },
      { name: "Offense", value: clip(data.offense), inline: false },
      { name: "Offense number", value: clip(data.offenseNumber), inline: false },
      { name: "Branch/Agency", value: clip(data.branch), inline: false },
      { name: "Verdict", value: clip(data.verdict), inline: false },
      { name: "Transcript", value: transcriptLink, inline: false },
      { name: "Document Link", value: docValue, inline: false }
    ];
  }

  if (category === "ban_appeal") {
    return [
      { name: "Case Number", value: caseNumber, inline: false },
      { name: "Agents Participated", value: agents, inline: false },
      { name: "Appellant Name", value: clip(data.appellantName), inline: false },
      { name: "Profile Link", value: profileLink, inline: false },
      { name: "Banned From", value: clip(data.bannedFrom), inline: false },
      { name: "Ban Reason", value: clip(data.banReason), inline: false },
      { name: "Outcome", value: clip(data.outcome), inline: false },
      { name: "Transcript", value: transcriptLink, inline: false },
      { name: "Document Link", value: docValue, inline: false }
    ];
  }

  // corruption_appeal
  return [
    { name: "Case Number", value: caseNumber, inline: false },
    { name: "Agents Participated", value: agents, inline: false },
    { name: "Appellant Name", value: clip(data.appellantName), inline: false },
    { name: "Profile Link", value: profileLink, inline: false },
    { name: "Punishment Appealed", value: clip(data.punishmentType), inline: false },
    { name: "Original Offense", value: clip(data.originalOffense), inline: false },
    { name: "Outcome", value: clip(data.outcome), inline: false },
    { name: "Transcript", value: transcriptLink, inline: false },
    { name: "Document Link", value: docValue, inline: false }
  ];
}

function createEmbed(category, data, documentUrl) {
  const cfg = CATEGORY_CONFIG[category];
  const loggedBy = sanitizeStr(data.loggedBy || data.primaryAgent, "JAGC Agent");

  return new EmbedBuilder()
    .setColor(EMBED_COLOR)
    .setDescription(`\`${cfg.badge}\``)
    .addFields(buildFields(category, data, documentUrl))
    .setFooter({ text: `Logged by ${loggedBy}` });
}

async function fetchTextChannel(client, channelId, label) {
  if (!channelId) {
    throw new Error(`Missing ${label} environment variable.`);
  }
  const ch = await client.channels.fetch(channelId);
  if (!ch || !ch.isTextBased()) {
    throw new Error(`${label} (${channelId}) is not a valid text channel or the bot lacks access.`);
  }
  return ch;
}

/**
 * Uploads the PDF to Discord (archive channel or log channel) and posts the formatted embed.
 */
async function postCaseToDiscord({ client, category, data, pdfBuffer, fileName }) {
  const cfg = CATEGORY_CONFIG[category];
  const logChannelId = getTargetChannelId(category);
  const logChannel = await fetchTextChannel(client, logChannelId, "LOG_CHANNEL_ID");

  const pdfAttachment = new AttachmentBuilder(pdfBuffer, { name: fileName });
  const archiveChannelId = (process.env.ARCHIVE_CHANNEL_ID || "").trim();

  if (archiveChannelId) {
    const archiveChannel = await fetchTextChannel(client, archiveChannelId, "ARCHIVE_CHANNEL_ID");
    const archiveMsg = await archiveChannel.send({
      content: `\`${cfg.badge}\` **#${sanitizeStr(data.caseNumber)}** • Logged by **${sanitizeStr(
        data.loggedBy,
        "Agent"
      )}**`,
      files: [pdfAttachment]
    });

    const embed = createEmbed(category, data, archiveMsg.url);
    const logMsg = await logChannel.send({ embeds: [embed] });

    return {
      discordMessageUrl: logMsg.url,
      documentUrl: archiveMsg.url
    };
  }

  // No separate archive channel: attach PDF directly to the formatted log message
  const initialEmbed = createEmbed(category, data, "Attached below...");
  const logMsg = await logChannel.send({
    embeds: [initialEmbed],
    files: [pdfAttachment]
  });

  // Update Document Link to the permanent Discord message URL so it can be copied/shared forever
  const updatedEmbed = createEmbed(category, data, logMsg.url);
  await logMsg.edit({ embeds: [updatedEmbed] });

  return {
    discordMessageUrl: logMsg.url,
    documentUrl: logMsg.url
  };
}

module.exports = {
  postCaseToDiscord
};
