# Phase 1 Implementation Prompt — Portfolio Foundation Fixes

**Context:** This is a Next.js 16 App Router portfolio (React 19, TypeScript, CSS Modules, static SSG) for `www.rishijhadev.me`. The repo has been through an architecture decision (Council Decision B: editorial portfolio default at `/`, RISHI OS moved to `/os`). Current build passes clean.

**Goal:** Execute Phase 1 immediate credibility repairs (5-20 minutes total) to fix broken SEO/brand identity, incomplete footer navigation, and the zombie `/os` route.

---

## Files to Modify

### 1. `src/app/page.tsx` — Delete Home Page Metadata Override
**Lines 7–18:** Remove the entire `export const metadata` block. Let the root layout (`src/app/layout.tsx`) drive title, OG image, Twitter card, and canonical URL.

**Current (DELETE lines 7-18):**
```typescript
export const metadata: Metadata = {
  title: 'Backend-Focused Full Stack Developer',
  alternates: { canonical: '/' },
  description:
    'Backend-Focused Full Stack Developer building with Python, FastAPI, PostgreSQL and SQLAlchemy 2 — projects, case studies and journey of Rishi Jha.',
  openGraph: {
    title: 'Rishi Jha — Backend-Focused Full Stack Developer',
    description:
      'Backend-Focused Full Stack Developer building with Python, FastAPI, PostgreSQL and SQLAlchemy 2 — projects and case studies of Rishi Jha.',
    type: 'website',
  },
};
```

**After:** File should only have imports + `HomePage` component. Root layout already provides:
- `title: { default: 'Rishi Jha — Backend-Focused Full Stack Developer', template: '%s | Rishi Jha' }`
- Full OG with `/images/hero-workspace.jpg` (1200×630)
- Twitter summary_large_image card
- `metadataBase` for canonical resolution

---

### 2. `src/components/layout/SiteFooter.tsx` — Add Journey + Skills Links
**Location:** Nav group (lines 25-30), after Contact link.

**Current:**
```tsx
<nav className={styles.navGroup} aria-label="Footer Navigation">
  <Link href="/">Home</Link>
  <Link href="/projects">Projects</Link>
  <Link href="/about">About</Link>
  <Link href="/contact">Contact</Link>
</nav>
```

**Change to:**
```tsx
<nav className={styles.navGroup} aria-label="Footer Navigation">
  <Link href="/">Home</Link>
  <Link href="/projects">Projects</Link>
  <Link href="/journey">Journey</Link>
  <Link href="/skills">Skills</Link>
  <Link href="/about">About</Link>
  <Link href="/contact">Contact</Link>
</nav>
```

**Note:** Order matches `PRIMARY_ROUTES` from `src/data/portfolio.ts` (Home → About → Projects → Journey → Skills → Contact). Footer now surfaces all 6 real, built, SSG'd pages.

---

### 3. Kill `/os` Zombie Route
**Files to DELETE:**
- `src/app/os/page.tsx` (if exists — git shows deleted but verify)
- `src/app/os/` directory entirely

**Verify:** Run `ls src/app/os/` — if directory exists with any files, delete the whole directory. The OS components were already deleted (`src/components/os/*` — 20+ files gone per git status). Leaving the route directory creates a broken sub-app that 404s/errors for curious visitors.

---

## Verification Steps

```bash
# 1. Build must pass
npm run build

# 2. Verify home page metadata in build output
# Check .next/server/app/page.html or run dev and inspect <head>

# 3. Verify footer links render on all pages
npm run dev
# Visit /, /about, /projects, /journey, /skills, /contact
# Confirm Journey + Skills links present in footer

# 4. Confirm /os returns 404 (not error)
curl -I http://localhost:3000/os  # Should be 404
```

---

## Success Criteria

- [ ] `npm run build` exits 0 (no TypeScript/ESLint errors)
- [ ] Home page `<title>` = `Rishi Jha — Backend-Focused Full Stack Developer` (from root layout template)
- [ ] Home page OG tags include `og:image` = `/images/hero-workspace.jpg`
- [ ] Home page Twitter card = `summary_large_image` with image
- [ ] Footer on all 6 pages shows: Home, Projects, Journey, Skills, About, Contact
- [ ] `/os` returns 404 (clean, not 500)
- [ ] No console errors in dev mode

---

## What NOT to Touch (Phase 2+)

- Orphaned home components (`HomeAbout`, `HomeEducation`, `DualMarquee`, etc.) — Phase 2
- `HOME_STRUCTURAL_DATA`, `DUAL_MARQUEE_DATA` — Phase 2
- Transitional types in `types/portfolio.ts` lines 307–413 — Phase 2
- `HomeTechnologies.tsx` local `TECH_GROUPS` const — Phase 2
- Project claim audits / `githubUrl` population — Phase 2
- Hero/subtitle/CTA copy rewrite — Phase 3
- Case studies for Finora/AssignFlow/LifeOS — Phase 3
- Accessibility audit, analytics, structured data — Phase 3+

---

## Time Estimate

- **Metadata deletion:** 2 minutes
- **Footer links:** 5 minutes  
- **`/os` cleanup:** 3 minutes
- **Build + verify:** 5 minutes
- **Total: ~15 minutes**

---

## Handoff Note

If you're an AI agent receiving this: make ONLY the three changes above. Do not "improve" anything else. The council verdict is explicit: Phase 1 = credibility repairs only. Phase 2+ items are deliberately separated. Ship Phase 1, verify build green, stop.