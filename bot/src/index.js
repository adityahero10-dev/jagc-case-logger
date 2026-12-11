require("dotenv").config();

const express = require("express");
const cors = require("cors");
const multer = require("multer");
const crypto = require("crypto");
const { Client, GatewayIntentBits } = require("discord.js");

const { validateSubmission, buildSafeFileName } = require("./templates");
const { generateCasePdf } = require("./pdfGenerator");
const { postCaseToDiscord } = require("./discordPoster");

const PORT = Number(process.env.PORT || 3000);
const DISCORD_TOKEN = (process.env.DISCORD_TOKEN || "").trim();
const FORM_SECRET_PIN = (process.env.FORM_SECRET_PIN || "").trim();

if (!DISCORD_TOKEN) {
  console.error("ERROR: DISCORD_TOKEN is missing in .env / environment variables.");
  process.exit(1);
}

// Discord Client (only Guilds intent is required to post messages & attachments)
const discordClient = new Client({
  intents: [GatewayIntentBits.Guilds]
});

let discordReady = false;
discordClient.once("ready", () => {
  discordReady = true;
  console.log(`Discord bot logged in as ${discordClient.user.tag}`);
});

discordClient.on("error", (err) => {
  console.error("Discord client error:", err);
});

discordClient.login(DISCORD_TOKEN).catch((err) => {
  console.error("Failed to login to Discord:", err.message);
  process.exit(1);
});

// Express App
const app = express();

const allowedOriginsRaw = (process.env.ALLOWED_ORIGINS || "*").trim();
const corsOptions =
  allowedOriginsRaw === "*"
    ? { origin: true }
    : {
        origin: allowedOriginsRaw.split(",").map((s) => s.trim()).filter(Boolean)
      };

app.use(cors(corsOptions));
app.use(express.json({ limit: "2mb" }));

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    files: 15,
    fileSize: 8 * 1024 * 1024 // 8 MB per screenshot
  }
});

function verifyPin(providedPin) {
  if (!FORM_SECRET_PIN) return true;
  const a = Buffer.from(String(providedPin || ""), "utf8");
  const b = Buffer.from(FORM_SECRET_PIN, "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

app.get("/", (_req, res) => {
  res.json({
    service: "JAGC Case Logger Bot",
    status: "running",
    discordReady,
    botTag: discordReady && discordClient.user ? discordClient.user.tag : null
  });
});

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    discordReady,
    botTag: discordReady && discordClient.user ? discordClient.user.tag : null
  });
});

app.post("/api/submit", upload.array("screenshots", 15), async (req, res) => {
  try {
    if (!discordReady) {
      return res.status(503).json({
        error: "Discord bot is still connecting. Please wait a few seconds and try again."
      });
    }

    if (!verifyPin(req.body.pin)) {
      return res.status(401).json({
        error: "Invalid Agent Access PIN."
      });
    }

    const category = String(req.body.category || "").trim();
    let parsedData;
    try {
      parsedData = typeof req.body.data === "string" ? JSON.parse(req.body.data) : req.body.data;
    } catch {
      return res.status(400).json({ error: "Malformed JSON in form data." });
    }

    const check = validateSubmission(category, parsedData);
    if (!check.valid) {
      return res.status(400).json({ error: check.error });
    }

    const screenshots = Array.isArray(req.files) ? req.files : [];
    const fileName = buildSafeFileName(category, parsedData.caseNumber);

    const pdfBuffer = await generateCasePdf({
      category,
      data: parsedData,
      screenshots
    });

    const postResult = await postCaseToDiscord({
      client: discordClient,
      category,
      data: parsedData,
      pdfBuffer,
      fileName
    });

    return res.json({
      ok: true,
      fileName,
      discordMessageUrl: postResult.discordMessageUrl,
      documentUrl: postResult.documentUrl,
      pdfBase64: pdfBuffer.toString("base64")
    });
  } catch (err) {
    console.error("Submit error:", err);
    return res.status(500).json({
      error: err.message || "Unexpected server error while processing report."
    });
  }
});

// Handle Multer upload errors cleanly
app.use((err, _req, res, _next) => {
  if (err && err.name === "MulterError") {
    return res.status(400).json({ error: `Upload error: ${err.message}` });
  }
  return res.status(500).json({ error: err.message || "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`JAGC Case Logger API listening on port ${PORT}`);
});
