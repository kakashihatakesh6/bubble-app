# 🫧 Bubbles App

A tiny, delightful web toy that lets you **fire an arrow** across each lane to “hit” a colored bubble with a satisfying micro‑interaction. Built with **vanilla HTML, CSS, and JavaScript** — no frameworks.

<p align="center">
  <img alt="Bubbles App cover" src="https://img.shields.io/badge/status-stable-10b981?style=for-the-badge">  
  <img alt="Made with Vanilla JS" src="https://img.shields.io/badge/Vanilla%20JS-%F0%9F%8D%8E-111?style=for-the-badge">  
  <img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-6366f1?style=for-the-badge">  
  <img alt="Hosted on GitHub Pages" src="https://img.shields.io/badge/host-GitHub%20Pages-000?logo=github&style=for-the-badge">
</p>

> **Live Demo:** [https://kakashihatakesh6.github.io/new-bubble-app/](https://kakashihatakesh6.github.io/new-bubble-app/)
> **Repository:** [https://github.com/kakashihatakesh6/new-bubble-app](https://github.com/kakashihatakesh6/new-bubble-app)

---

## ✨ Features

* 🎯 **One‑click interactions** — tap the arrow to animate a smooth fly‑by and bubble “hit”.
* 🎨 **Vibrant color lanes** — Yellow, Blue, Red, Green with dynamic hit color states.
* 🧭 **Accessible by design** — ARIA labels, visible focus states, semantic controls.
* 🧩 **No dependencies** — fast load, tiny footprint, deploy anywhere.
* 🔄 **Reset control** — one click restores all arrows and bubbles.

---

## 🖼️ Preview

> *(Optional)* Add a GIF or screenshot of the interaction here.

```text
assets/
└── preview/
    └── demo.gif
```

---

## 🧱 Project Structure

The original prototype ships as a single `index.html`. For maintainability, the structure below separates concerns while keeping it simple.

```bash
bubbles-app/
├─ index.html                # Entry file (minimal HTML)
├─ assets/
│  ├─ css/
│  │  └─ style.css           # Extracted CSS from <style> block
│  ├─ js/
│  │  └─ app.js              # Extracted JS from <script> block
│  └─ preview/
│     └─ demo.gif            # (Optional) Screen recording or GIF
├─ README.md                 # You are here ✅
└─ LICENSE                   # MIT by default
```

> If you prefer to keep a single‑file demo, that’s fine too — this repo layout just makes it easier to iterate.

---

## 🚀 Getting Started

### 1) Clone

```bash
git clone https://github.com/your-username/bubbles-app.git
cd bubbles-app
```

### 2) Run locally (no build tools needed)

Simply open `index.html` in your browser:

* Double‑click `index.html`, or
* Serve locally (recommended for CORS‑safe previews):

```bash
# Python 3
python -m http.server 5173
# Visit: http://localhost:5173
```

> Any static server (VS Code Live Server, `npx serve`, etc.) works.

---

## 🧩 Accessibility

* Each interactive control has an `aria-label`.
* Buttons are real `<button>` elements (keyboard‑friendly).
* Sufficient color contrast for borders and text.
* Motion is brief; consider a **Reduce Motion** mode if needed.

> **Idea:** Respect `prefers-reduced-motion` to disable the overshoot frame.

```css
@media (prefers-reduced-motion: reduce) {
  .arrow { transition: none; }
  .bubble { transition: none; }
}
```

---

## ⚡ Performance

* Single paint‑friendly animation (`transform`) for smooth 60fps on modern browsers.
* No layout thrashing in the animation loop.
* Static hosting friendly (zero server code).

---

## 🧰 Customization

* Change colors per lane via inline CSS variables:

```html
<div class="bubble"
  style="--bubble-color:#3b82f6; --bubble-hit-color:#1d4ed8"
  data-base="#3b82f6" data-hit="#1d4ed8"></div>
```

* Global sizing via root variables:

```css
:root {
  --lane-h: 68px;
  --bubble-size: 56px;
  --arrow-size: 48px;
}
```

---

## 🌐 Deploy to GitHub Pages

1. **Create repo** `bubbles-app` and push code.
2. In GitHub → **Settings → Pages**:

   * **Source:** `Deploy from a branch`
   * **Branch:** `main` / `docs` (root)
3. Your site will be available at:

   * `https://<your-username>.github.io/bubbles-app/`

### With Actions (auto‑deploy on push)

Add `.github/workflows/pages.yml`:

```yaml
name: Deploy static site to Pages
on:
  push:
    branches: [ main ]
permissions:
  contents: read
  pages: write
  id-token: write
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/configure-pages@v5
      - uses: actions/upload-pages-artifact@v3
        with:
          path: .
      - uses: actions/deploy-pages@v4
```

---

## 🧪 Quick Checklist

* [ ] Lanes render correctly on mobile & desktop
* [ ] Buttons are keyboard reachable and labeled
* [ ] Reset returns arrows/bubbles to initial state
* [ ] Works on Chromium, Firefox, Safari (latest)

---

## 🗺️ Roadmap (Nice‑to‑haves)

* [ ] Sound effect on hit (with mute toggle)
* [ ] Score / streak counter per lane
* [ ] `prefers-reduced-motion` support
* [ ] Dark mode (`prefers-color-scheme`)
* [ ] Drag to aim (touch friendly)

---

## 🤝 Contributing

PRs welcome! Please:

1. Fork the repo
2. Create a feature branch: `git checkout -b feat/awesome-thing`
3. Commit with conventional messages
4. Open a PR with a clear description & screenshot

---

## 📜 License

**MIT** — do anything you want, just keep the license and don’t hold the author liable.

---

## 🙌 Acknowledgements

* Built with care using **vanilla web APIs** (no frameworks)
* Inspired by micro‑interaction patterns and arcade‑like UI feedback

---

## 📫 Contact

* Author: *Nikhil Dasar*
* X/Twitter: [@kakashihatakesh6](https://twitter.com/kakashihatakesh6)
* Website: [nikhildasar.vercel.app](https://nikhildasar.vercel.app/)

> Replace placeholders like `your-username`, `Your Name`, and social links with your info. If you want, include a **demo GIF** under `assets/preview/demo.gif` and link it at the top.