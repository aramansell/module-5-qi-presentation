# Module 5: Fundamentals of Quality Improvement & Patient Safety

Interactive **Reveal.js** slide deck for the **KCI APP Hematology/Oncology Fellowship | Program Year 5 (2027)**, adapted from `Module 5.docx` with curated peer-reviewed citations, clinical toolkits, interactive exercises, and embedded educational videos.

## Quick Start (Local)

From inside `module-5-qi-presentation/`:

```bash
npm start
```

Then open [http://localhost:8000](http://localhost:8000) in your browser. *(You can also run `python3 -m http.server 8000` directly without `npm install`, since Reveal.js assets are vendored in `vendor/reveal.js/`.)*

> **Note:** Running over `http://` or `https://` (`npm start` or GitHub Pages) is recommended for embedded YouTube video playback, speaker notes, clipboard copy, and full Reveal.js search functionality. Every video slide also includes a direct **Open on YouTube** button as a fallback for restricted networks.

## Deploy to GitHub Pages (Zero Build Step)

This repository includes `.nojekyll` and vendored Reveal.js 6.0.2 assets in `vendor/reveal.js/`, so GitHub Pages serves it directly with no build pipeline needed.

1. Create a new repository on GitHub (e.g., `kci-module-5-qi-presentation`).
2. Add your GitHub repository as `origin` and push the `main` branch:
   ```bash
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
3. In your GitHub repository, open **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **Deploy from a branch**, select **`main`** and **`/(root)`**, and click **Save**.
5. After ~1 minute, your presentation will be live at `https://<your-username>.github.io/<your-repo>/`.

## Keyboard & Presentation Shortcuts

| Shortcut | Action |
| :--- | :--- |
| `←` `→` | Navigate between main chapters |
| `↑` `↓` | Explore vertical deep dives, interactive exercises & video spotlights |
| `S` | Open Speaker View (talking points, timing cues, fellow discussion prompts) |
| `O` | Toggle Slide Overview grid |
| `F` | Toggle Fullscreen |
| `Ctrl/Cmd` + `Shift` + `F` | Search slide text |
| `Alt` + `Click` | Zoom in on diagrams or tables |
| `?print-pdf` | Append to URL for clean PDF/handout export via browser Print |

## Contents & Attribution

- Original fellowship diagram (`assets/kci-pdsa.png`) extracted from `Module 5.docx`.
- Built with [Reveal.js 6.0.2](https://revealjs.com/) (`vendor/reveal.js/`, MIT License included).
- Includes interactive modules: Swiss Cheese Model simulator, Measure Classifier quiz, Fishbone & Five Whys diagnostic explorer, and a live SMART Aim + PDSA Cycle 1 Deliverable Builder with clipboard copy and print worksheet support.
