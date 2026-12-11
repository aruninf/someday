# Someday: Your Life in Weeks

![Someday, your life in weeks](assets/img/banner-hero.jpg)

[![Static Site](https://img.shields.io/badge/static-HTML%20%2B%20CSS%20%2B%20JS-4f46e5)](https://aruninf.github.io/someday/)
[![No Build](https://img.shields.io/badge/no%20build-required-10b981)](#run-locally)
[![License: MIT](https://img.shields.io/badge/license-MIT-0ea5e9)](LICENSE)
[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-live-6366f1)](https://aruninf.github.io/someday/)

**Live app:** [aruninf.github.io/someday](https://aruninf.github.io/someday/)

Most of us treat time as if it is endless, pushing the things we care about to "someday." Someday puts your entire lifespan on a single screen as a 52-week-per-year grid, then helps you turn a postponed idea into a 15-minute first step, a weekly target, and a signed promise to your future self.

It runs completely in your browser as a static web app with zero build tools, zero accounts required, and optional Google Sheets backup.

---

## What is inside

### 1. Life in Weeks Calendar (My Time)
- Enter your birth month, target lifespan, parent age, and how often you visit family each year.
- See exact weeks lived, weeks remaining, summer weekends left, and estimated days left with parents.
- Browse a 52-column visual life grid (1 row = 1 year, 1 square = 1 week) with hover/tap tooltips and click-to-log life events across Relationships, Creativity, Adventure, Legacy, and Milestone categories.

### 2. Someday Vault (Bucket List & Dream Planner)
- Pick from 8 curated ideas (recording parents' stories, writing a thank-you letter to an old mentor, 48-hour digital detox, solo camping, learning 3 signature dishes, publishing a mini-guide, canvas painting, recording a song) or add your own personal dream.
- Filter by category and click **Start this plan** to break any dream into concrete steps.

### 3. Action Plans
- Every dream starts with a 15-minute Step 1 jumpstart so big projects feel approachable.
- Track overall completion percentage, check off steps with audio and confetti feedback, or jump straight into a focused sprint from Step 1.

### 4. 15-Minute Quick Action Sprint
- A distraction-free focus chamber with a 15-minute SVG countdown ring tied to any active plan step.
- Optional Web Audio ambient focus tone powered by Tone.js, plus a completion chime when the 15 minutes are up.

### 5. Goals & Wins
- Set weekly targets mapped to specific days and categories.
- Completing a weekly target moves it into your permanent **Wall of Fame** gallery alongside past personal wins.

### 6. Future Self Contract
- Write a dated letter and commitment to your future self, sign it on an HTML5 canvas signature pad (mouse and touch friendly), and seal it in your local vault.

---

## Tech Stack

- **Markup & Logic:** Semantic HTML5 and vanilla JavaScript (`index.html`, `app.js`) with global functions and zero framework or bundler overhead.
- **Design System:** Token-driven CSS (`tokens.css`, `base.css`, `style.css`) supporting Dark and Light themes (`data-theme="dark" | "light"`), Plus Jakarta Sans display/body typography, and Space Grotesk tabular numerals.
- **Libraries (via CDN):** Lucide Icons, Tone.js (ambient synth and chimes), and canvas-confetti.
- **Persistence:** Offline-first `localStorage` with optional cross-device sync to Google Sheets via Google Apps Script (`google-apps-script.gs`).

---

## Run Locally

No `npm install` or build step is needed:

```bash
git clone https://github.com/aruninf/someday.git
cd someday
python3 -m http.server 8000
```

Open `http://localhost:8000` in your browser (internet access is only needed for CDN fonts, Lucide icons, Tone.js, and confetti).

---

## Optional Google Sheets Cloud Sync

Your data always saves to `localStorage` first. If you want a personal backup or cross-device sync, you can connect your own Google Sheet:

1. Open a Google Sheet, go to **Extensions > Apps Script**, and paste `google-apps-script.gs`.
2. Run `ensureTabs` once and grant permissions to create the collection tabs (`profiles`, `blueprints`, `contracts`, `weekly_targets`, `achievements`, `life_events`), `sync_keys`, and `sync_log`.
3. Add a row in `sync_keys`: `key_id=web-1`, `token=<32+ char random string>`, `active=TRUE`.
4. Choose **Deploy > New deployment > Web app** (Execute as: Me, Access: Anyone with the link).
5. Paste the Web App URL and token into the **Cloud sync** panel on the My Time tab, enable sync, and click **Sync now**.

Full setup notes are in [SHEET_DB_SETUP.md](SHEET_DB_SETUP.md).

---

## Deploy to GitHub Pages

1. Push the repository to GitHub on the `main` branch.
2. Open **Settings > Pages** in your repository.
3. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, and click **Save**.

---

## Contributing

Contributions are welcome. Before opening a PR:

- Read [CONTRIBUTING.md](CONTRIBUTING.md) and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).
- Keep the project build-free (no `package.json`, bundlers, or ES module `import/export`).
- Keep `updateLifeGrid()` fast, call `lucide.createIcons()` (or `refreshIcons()`) after dynamic DOM updates, and test both Dark and Light themes on desktop and mobile widths.

---

## License

MIT License. See [LICENSE](LICENSE) for details.

**Author:** Arun Kumar ([aruninf](https://github.com/aruninf))
