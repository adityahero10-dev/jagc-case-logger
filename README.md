# JAGC Case Logger — Website + PDF Generator + Discord Bot

A **$0, zero-Google-Drive-storage** case logging system for:
1. **Corruption Report** (Criminal Investigation Division)
2. **Ban Appeal** (National Security Division)
3. **Corruption Appeal** (Criminal Investigation Division)

### How It Works
1. Agents open your **GitHub Pages website** (`docs/`) and fill out the form + attach screenshots.
2. The website shows a **live 2-page JAGC document preview** and sends the submission to your **Discord Bot server** (`bot/`).
3. The bot generates a **formatted multi-page PDF** (with seals, watermark, tables, clickable Roblox/Transcript links, and embedded evidence screenshots).
4. The bot **uploads the PDF directly into Discord** (stored forever at $0 cost) and posts the **formatted Discord embed** with the permanent `Document Link`.

---

## Project Structure

- `docs/` — **The Website** (hosted free on GitHub Pages)
  - `index.html`, `styles.css`, `app.js`, `config.js`
  - `assets/seal.png`, `assets/watermark.png`
- `bot/` — **The Discord Bot & PDF Generator** (Node.js server)
  - `src/index.js` — Web API + Discord bot runner
  - `src/pdfGenerator.js` — Builds the JAGC PDF report
  - `src/discordPoster.js` — Formats & sends the Discord embed + PDF
  - `src/templates.js` — Category fields & validation
  - `assets/seal.png`, `assets/watermark.png`

---

## Step 1: Create Your Discord Bot & Get Channel IDs

1. Go to the **Discord Developer Portal**: https://discord.com/developers/applications
2. Click **New Application** → give it a name (e.g., `JAGC Case Logger`) → **Create**.
3. On the left menu, click **Bot**:
   - Click **Reset Token** → **Copy** the token and save it somewhere safe (you will paste this as `DISCORD_TOKEN` later). **Never share this token publicly.**
4. On the left menu, click **OAuth2** → **URL Generator**:
   - Under **Scopes**, check `bot`.
   - Under **Bot Permissions**, check:
     - `View Channels`
     - `Send Messages`
     - `Embed Links`
     - `Attach Files`
     - `Read Message History`
   - Copy the generated URL at the bottom, open it in your browser, and invite the bot to your Discord server.
5. **Get your Discord Channel ID(s):**
   - In Discord, open **User Settings** (gear icon) → **Advanced** → turn ON **Developer Mode**.
   - Right-click the channel where you want case logs posted → **Copy Channel ID**.
   - *(Optional)* You can create separate channels for Corruption Reports, Ban Appeals, Corruption Appeals, and a private `#pdf-archive` channel.

---

## Step 2: Upload This Project to GitHub & Enable GitHub Pages (Free)

1. Create a free account at https://github.com if you don't have one.
2. Click **+** (top right) → **New repository** → name it `jagc-case-logger` → click **Create repository**.
   - *(Note: On GitHub Free, GitHub Pages works on **Public** repositories. Your `bot/.env` secret file is NOT included, so keeping the repo public is safe — just never commit your `DISCORD_TOKEN` into any file!)*
3. Click **uploading an existing file** on the empty repo page, and upload **all files and folders** inside this project (`docs/`, `bot/`, `README.md`). Click **Commit changes**.
4. Turn on the website:
   - In your GitHub repo, go to **Settings** → **Pages** (left sidebar).
   - Under **Build and deployment** → **Source**: select **Deploy from a branch**.
   - Under **Branch**: select `main` and folder **`/docs`**, then click **Save**.
   - Wait 1–2 minutes and refresh. GitHub will show your live website link, like:
     `https://YOUR-USERNAME.github.io/jagc-case-logger/`

---

## Step 3: Host the Discord Bot for $0 (No Credit Card Needed)

### Option A: Host Online Free with Render.com
1. Go to https://render.com and sign up using your **GitHub account** (free, no credit card required).
2. Click **New +** → **Web Service**.
3. Connect and select your `jagc-case-logger` GitHub repository.
4. Fill in these exact settings:
   - **Name:** `jagc-case-bot`
   - **Root Directory:** `bot`
   - **Runtime:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** **Free**
5. Scroll down to **Environment Variables** and add:
   - `DISCORD_TOKEN` = *(your bot token from Step 1)*
   - `LOG_CHANNEL_ID` = *(your default Discord channel ID)*
   - *(Optional)* `CORRUPTION_REPORT_CHANNEL_ID` = *(separate channel ID if wanted)*
   - *(Optional)* `BAN_APPEAL_CHANNEL_ID` = *(separate channel ID if wanted)*
   - *(Optional)* `CORRUPTION_APPEAL_CHANNEL_ID` = *(separate channel ID if wanted)*
   - *(Optional)* `ARCHIVE_CHANNEL_ID` = *(dedicated archive channel ID for PDFs; if omitted, the PDF attaches directly to the log message)*
   - *(Optional)* `FORM_SECRET_PIN` = *(any secret password/PIN so random outsiders can't submit fake cases)*
6. Click **Create Web Service**. Wait ~2 minutes until it says **Live**.
7. Copy your Render URL from the top of the page (e.g., `https://jagc-case-bot.onrender.com`).

> **Tip about Render Free Tier sleeping:** Render's free plan puts the server to sleep after 15 minutes of no traffic (taking ~30 seconds to wake up on the next request). To keep it awake 24/7 for free, create a free monitor at https://uptimerobot.com pointing to `https://YOUR-BOT-URL.onrender.com/api/health` every 5 minutes!

---

## Step 4: Connect Your GitHub Website to Your Bot

1. Open `docs/config.js` in your GitHub repository (click the pencil **Edit** icon).
2. Set `DEFAULT_API_URL` to your Render URL (without a trailing slash):
   ```js
   DEFAULT_API_URL: "https://jagc-case-bot.onrender.com",
   ```
3. Commit the change. GitHub Pages updates in ~1 minute.
4. Open your GitHub Pages website — the top-right status pill should turn green and say **Bot Online**!
   - *(You can also click **Bot Settings** on the website anytime to test or change the Bot URL in your browser.)*

---

## Customizing Your Seal & Watermark Images

Starter JAGC seal and watermark PNGs are included in both:
- `docs/assets/seal.png` & `docs/assets/watermark.png` (for the website preview)
- `bot/assets/seal.png` & `bot/assets/watermark.png` (for the generated PDF)

If you have your exact original PNG seal/watermark files, simply replace those PNG files with the same filenames (`seal.png` and `watermark.png`).

---

## Running Locally on Your Own PC (For Testing)

1. Install **Node.js (LTS)** from https://nodejs.org
2. Open a terminal inside the `bot/` folder:
   ```bash
   cd bot
   npm install
   ```
3. Copy `bot/.env.example` to `bot/.env` and fill in `DISCORD_TOKEN` and `LOG_CHANNEL_ID`.
4. Start the bot:
   ```bash
   npm start
   ```
5. Open `docs/index.html` in your browser (or serve `docs/` with any local server). It automatically connects to `http://localhost:3000`.
