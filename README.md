# Portfolio Website — Dandi Azaidane

Personal portfolio website built with **React 19** and **Vite 8**, featuring a permanent deep-space dark theme, interactive horizontal showcases, activity & certificate lightboxes, and a direct email contact form.

---

## Highlights & Features

- **Hero Section** — Clean editorial intro with an enlarged, background-free half-body portrait cutout, key stats, and quick navigation CTAs.
- **About & Activity Gallery** — Personal bio paired with an interlocking 2-column photo collage of hackathon awards, pitching sessions, and campus activities, complete with a fullscreen lightbox preview.
- **Skills & Technologies (30 Tools)** — 4-category Bento logo showcase covering *Programming Languages*, *Frameworks & Frontend*, *Database & Backend Services*, and *Development & Infrastructure*.
- **Horizontal Certificates Carousel** — Smooth GPU-accelerated horizontal slider (`scroll-snap`, mouse drag-to-scroll, prev/next buttons, pagination dots, auto-slide with hover pause, and fullscreen portal lightbox).
- **Horizontal Projects Showcase** — Side-scrolling showcase featuring transparent desktop & mobile device mockups, full project context, domain tags, live demo links, and fullscreen device zoom.
- **Experience & Education** — Timeline of academic background, organizational roles, and industry experience.
- **Contact Section** — Interactive contact form integrated with [FormSubmit](https://formsubmit.co/), one-click email copy with toast notification, and social links.
- **Cosmic Starfield Background** — Custom animated deep-space canvas (`SpaceBackground`) paired with smooth scroll reveal animations.

---

## Featured Projects

| # | Project | Category | Live Demo |
| :-: | :--- | :--- | :--- |
| **01** | **Peternak Milenial** — Ekosistem digital peternakan Provinsi Jawa Timur (Dinas Peternakan Jatim, jaringan Puskeswan, peta sentra ternak, & marketplace) | Web & Mobile Platform | [peternak-milenial-alpha.vercel.app](https://peternak-milenial-alpha.vercel.app/) |
| **02** | **SIPEMMA** — Aplikasi manajemen kasir (POS), stok, laporan keuangan, dan AI Business Assistant untuk insight penjualan | Web App & AI Analytics | [sipemma.vercel.app](https://sipemma.vercel.app/) |
| **03** | **OLARA** — Platform AI deteksi jenis sampah plastik berbasis image recognition, marketplace B2B, dan sistem reward tukar poin | AI & Circular Economy | [olara-khaki.vercel.app](https://olara-khaki.vercel.app/) |
| **04** | **JAGAIN** — Platform pemantauan dan transparansi penanganan Karhutla Kalimantan berbasis peta geospasial, data hotspot, verifikasi laporan, & audit trail | Geospatial & Civic Tech | [jagain-dj2i.vercel.app](https://jagain-dj2i.vercel.app/) |

---

## Tech Stack

- **Library:** React 19 + React Compiler (`babel-plugin-react-compiler`)
- **Build Tool:** Vite 8
- **Styling:** Modular Vanilla CSS with CSS Custom Properties (Design Tokens)
- **Linting:** Oxlint
- **Contact Delivery:** FormSubmit AJAX API

---

## Project Structure

```text
WEBSITE-PORTOFOLIO/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── App.css
    ├── index.css
    ├── assets/
    │   ├── FOTO_nobg.png
    │   ├── activities/       # Documentation photos for About gallery
    │   ├── certificates/     # Certificate images for horizontal carousel
    │   ├── projects/         # Transparent desktop & mobile project mockups
    │   └── skills/           # 30 local SVG/PNG technology logos
    └── components/
        ├── Navbar.jsx / Navbar.css
        ├── SpaceBackground.jsx / SpaceBackground.css
        ├── Hero.jsx / Hero.css
        ├── About.jsx / About.css
        ├── Skills.jsx / Skills.css
        ├── Projects.jsx / Projects.css
        ├── Experience.jsx / Experience.css
        ├── Education.jsx / Education.css
        ├── Contact.jsx / Contact.css
        └── Footer.jsx / Footer.css
```

---

## Getting Started

### Prerequisites

- **Node.js** v18+ (recommended v20+)
- **npm** v9+

### Installation & Development

```bash
# Clone the repository
git clone https://github.com/Zxzidan/WEBSITE-PORTOFOLIO.git
cd WEBSITE-PORTOFOLIO

# Install dependencies
npm install

# Run local development server
npm run dev
```

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Vite development server with HMR |
| `npm run build` | Build optimized production bundle to `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run Oxlint across the codebase |

---

## Connect

**Dandi Azaidane** — Full-Stack Developer & Informatics Student at UPN "Veteran" Jawa Timur, Surabaya.

- **GitHub:** [github.com/Zxzidan](https://github.com/Zxzidan)
- **LinkedIn:** [linkedin.com/in/dandi-azaidane](https://www.linkedin.com/in/dandi-azaidane)
- **Instagram:** [@dandz22](https://www.instagram.com/dandz22?igsi=ZXJnaW53endiYXhk&utm_source=qr)
- **TikTok:** [@dandaz22](https://www.tiktok.com/@dandaz22?_r=1&_t=ZS-99N3swDGm5E)
- **Email:** `dandiazaidanekerja22@gmail.com`
