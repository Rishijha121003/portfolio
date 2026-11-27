# Rishi Jha — Developer Portfolio

A clean, minimal editorial developer portfolio built with **Next.js 16 (App Router, Turbopack)**, **React 19**, **TypeScript**, and **CSS Modules**.

Designed around a **Blue-Lavender Minimal Editorial** visual system featuring *Playfair Display* serif headings, *Inter* body copy, *JetBrains Mono* technical labels, subtle geometric edge accents, and full Light/Dark mode support.

---

## ✨ Key Features & Sections

- **Fixed Frosted-Glass Navigation (`TopEdgeBar`)**: Sticky/fixed floating pill navbar with smooth anchor scrolling (`/#home`, `/#about`, `/#skills`, `/#projects`, `/#journey`, `/#contact`), `IntersectionObserver` scroll-spy highlighting, responsive mobile drawer, and Light/Dark `ThemeToggle`.
- **Hero (`#home`)**: Editorial introduction for a B.Tech Computer Science undergraduate focused on Python, FastAPI, and full-stack web development, paired with an arched portrait frame, primary CTAs, and outlined GitHub/LinkedIn links.
- **About (`#about`)**: Two-column `WHO I AM?` introduction with an arched portrait on the left and concise personal overview on the right.
- **Skills & Technologies (`#skills`)**: Editorial category rows covering `Languages`, `Backend`, `Frontend`, `Databases`, and `Tools`.
- **Selected Projects (`#projects`)**: Interactive showcase featuring a left spotlight card, a 3-card circular right queue, and bidirectional promote/demote controls (`↑`, `⏸`/`▶`, `↓`) linking directly to project dossiers:
  - **DormiQ** (`/projects/dormiq`) — Hostel Management System (Group Project)
  - **AssignFlow** (`/projects/assignflow`) — Assignment Lifecycle Management
  - **Finora** (`/projects/finora`) — Personal Finance Management
  - **Grively** (`/projects/complaint-management-system`) — Full-Stack Application
  - **Blog Project** (`/projects/blog-project`) — Full-Stack Web Application
- **Magazine Dossier Project Pages (`/projects/dormiq` & `/projects/[slug]`)**: Technical specification strip (`TECH STACK`, `PROJECT TYPE / SCOPE`, `STATUS`), 12-column media + numbered editorial rows, `← Back to Selected Projects` link, and sequential `NEXT PROJECT →` navigation (`/projects` redirects directly to `/#projects`).
- **Education (`#journey`)**: Interactive two-step chronological academic progression (`Diploma in Computer Science Engineering` → `B.Tech in Computer Science & Engineering`) with a hover-activated horizontal spotlight bar.
- **Contact (`#contact`) & Dedicated Inner Pages**: Direct Email, GitHub, and LinkedIn cards alongside `/about`, `/skills`, `/journey`, and `/contact`.

---

## 🛠️ Tech Stack & Tooling

| Layer | Technology |
|---|---|
| **Framework** | [Next.js 16](https://nextjs.org/) (App Router, Turbopack) |
| **UI Library** | [React 19](https://react.dev/) |
| **Language** | [TypeScript](https://www.typescriptlang.org/) (Strict Mode) |
| **Styling** | CSS Modules + Custom CSS Design Tokens (Light & Dark themes) |
| **Typography** | `Playfair Display`, `Inter`, `JetBrains Mono` via `next/font/google` |
| **Architecture** | Static Pre-rendering & SSG (`16/16` routes built) |
| **Linting & Typecheck** | ESLint 9 + `tsc --noEmit` |

---

## 📁 Repository Structure

```text
.
├── public/
│   ├── images/                 # Project previews, portraits, and RJ SVG brand assets
│   └── icon.svg                # Official RJ monogram icon
├── src/
│   ├── app/                    # Next.js App Router pages & metadata
│   │   ├── about/              # Dedicated About page
│   │   ├── contact/            # Dedicated Contact page
│   │   ├── journey/            # Full Journey timeline page
│   │   ├── projects/           # Redirects /projects -> /#projects + [slug] & dormiq dossiers
│   │   ├── skills/             # Dedicated Skills manifest page
│   │   ├── globals.css         # Theme tokens, typography, and global utilities
│   │   ├── layout.tsx          # Root layout, Google Fonts, and AppShell
│   │   └── page.tsx            # Main landing page (#home -> #contact)
│   ├── components/
│   │   ├── about/              # Editorial About page component
│   │   ├── home/               # HomeHero, HomeAbout, HomeTechnologies, HomeProjects, HomeEducation, HomeConnect
│   │   ├── layout/             # TopEdgeBar, ThemeToggle, AppShell, SiteFooter
│   │   ├── portfolio/          # DormiqCaseStudy, JourneyLedger, SkillsManifest, ContactChannels
│   │   ├── projects/           # ProjectDetailView & ProjectsShowcase
│   │   └── ui/                 # Container, EditorialAccent, EditorialIcons, RjMonogram
│   ├── data/
│   │   ├── content/            # Verified about, contact, journey, projects, skills, and shared assets
│   │   └── portfolio.ts        # Aggregated portfolio data exports & lookup helpers
│   └── types/                  # TypeScript interfaces and route slug types
├── next.config.ts
├── tsconfig.json
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18.18+ or 20+
- npm 9+

### Installation
```bash
git clone https://github.com/Rishijha121003/portfolio.git
cd portfolio
npm install
```

### Running Locally
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Lint, Typecheck & Production Build
```bash
npx tsc --noEmit && npm run lint && npm run build
npm start
```

---

## 👨‍💻 Author

**Rishi Jha**  
- **GitHub**: [@Rishijha121003](https://github.com/Rishijha121003)  
- **LinkedIn**: [linkedin.com/in/rishijha121003](https://www.linkedin.com/in/rishijha121003/)  
- **Email**: `rishijha130@gmail.com`  
- **Focus**: Backend & Full-Stack Development (Python, FastAPI, PostgreSQL, TypeScript, Next.js)
