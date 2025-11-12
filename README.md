# VIJOShop · Beta Prototype

![Status](https://img.shields.io/badge/status-beta-yellow)
![Built with React](https://img.shields.io/badge/react-18.3-blue?logo=react&logoColor=white)
![Powered by Bun](https://img.shields.io/badge/runtime-bun-black?logo=bun&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-green)

> Visionary gadget storefront with glassmorphic cart flows, motion-driven CTAs, a self-drawing VIJO monogram, and a WhatsApp handoff — built to showcase a premium buying journey.

## 🧭 Why this exists
VIJOShop Beta focuses on polishing the cart and browsing journey for a modern tech boutique. It embraces translucent UI layers, dynamic gradients, responsive grids (1 × / 2 × / 4 ×), and a bottom-floating cart on mobile that escalates into a sticky purchase panel on desktop — all synced with a WhatsApp checkout handoff.

---

## ⚡ Experience Highlights
- **Glassmorphism system** with pale-yellow brand pills, motion-tracked button glow, and adaptive shadows for light/dark modes.
- **Cart everywhere**: floating bar on mobile, sticky panel on desktop, real-time subtotals, max-quantity safeguards, and direct removal controls.
- **Category intelligence**: responsive product mosaics that collapse smoothly from 4-column desktop to 1-column mobile without crushing card content.
- **WhatsApp checkout**: CTA composes a fully formatted order summary and opens a prefilled chat for instant follow-up.
- **Contact duo**: contextual hover effects using official WhatsApp green and Instagram magenta to reinforce brand trust.
- **Animated branding**: header badge runs a stroke-dash intro once per load, while the footer loops the VIJO monogram subtly to keep the page feeling alive.

---

## 🛠 Tech Stack
| Layer | Tooling |
| --- | --- |
| Framework | [React 18](https://react.dev/) with functional components & hooks |
| Build | [Vite 5](https://vitejs.dev/) (ESM ready, lightning-fast HMR) |
| Styling | [Tailwind CSS 3](https://tailwindcss.com/) with custom glass shadows & color tokens |
| Animations | [Framer Motion 11](https://www.framer.com/motion/) for subtle spring transitions |
| Icons | [lucide-react](https://lucide.dev/) for crisp outline glyphs |
| Runtime | [Bun](https://bun.sh/) scripts for dev & bundling |

---

## 🚀 Getting Started

### 1. Prerequisites
- **Node.js ≥ 18** *(Bun bundles its own runtime but Node compatibility is recommended)*
- **Bun ≥ 1.1** (primary package runner)

### 2. Installation
```bash
bun install
```

### 3. Local Development
```bash
bun run dev
```
Visit the console output (default `http://localhost:5173/`). The dev server auto-attempts a new port if the first one is busy.

### 4. Production Build
```bash
bun run build
```
Outputs to `/dist` using Vite’s optimized production pipeline.

### 5. Preview Production Build
```bash
bun run preview
```
Spins up a static server so you can QA the final bundle locally.

> **Tip:** Tailwind + Vite both watch the filesystem; ensure your editor saves files in UTF-8 and avoid network-mounted drives for best HMR performance.

---

## 🎨 Design Language Cheat Sheet
- **Palette**: brand yellows (50–900) on neutral slate backgrounds, contrasted with official partner accents (WhatsApp `#25D366`, Instagram `#E1306C`).
- **Glass Recipe**: transparent borders (`rgba(255,255,255,0.4)`), backdrop blur, soft inner glows, and drop-shadows tuned for both themes.
- **Button Glow**: radial gradient follows cursor (`--glow-x/y`) while maintaining pill silhouette and motion in/out states.
- **Logo Animation**: shared SVG asset with stroke-dash sequences; navbar variant plays once, footer variant loops continuously, both matching the maskable PWA icons.
- **Maskable Icons**: `/public/icons/icon-maskable-{192,256,384,512}.svg` declared in the web manifest to satisfy launcher requirements across Android, ChromeOS, desktop, and any mask-supporting platform.
- **Typography**: `Inter` for display & body, with uppercase tracking for meta labels.
- **Responsive Grid**: clamps to `sm:grid-cols-2`, `xl:grid-cols-3`, `2xl:grid-cols-4`, auto-redacts to a bottom cart when screen real estate is tight.

---

## 🧪 QA & Testing
Automated tests are not wired yet for the Beta. Planned additions include:
- Component snapshot coverage with Vitest + Testing Library.
- Critical flow smoke tests (add/remove cart items, WhatsApp CTA) via Playwright.

---

## 🗺 Roadmap (Beta → GA)
| Milestone | Status |
| --- | --- |
| Replace placeholder catalog assets with live CMS | 🟨 In progress |
| Wire price synchronization with backend | 🟧 Planned |
| Add internationalization (ES ↔ EN) | ⬜ Backlog |
| Implement accessibility audit (keyboard traps, focus states) | 🟧 Planned |
| Ship automated test suite | 🟧 Planned |

---

## 🤝 Contributing
1. **Fork** the repository & create a feature branch (`feat/...`).
2. Use **Bun** for installing dependencies and running scripts to keep lockfile coherent.
3. Respect the glassmorphism theme — check existing `brand-*` tokens before introducing new colors.
4. Submit a PR with a concise summary + before/after screenshots or GIFs when touching UI.

---

## 📬 Contact & Support

- Issues & feature requests → GitHub Issues (tag with `ux`, `cart`, or `integration`).

---

## 📄 License
Released under the [MIT License](./LICENSE). See the license file for details.

## 🧠 Acknowledgments
"Whoever loves discipline loves knowledge, but whoever hates correction is stupid."