# Phase 3 Implementation Prompt — Positioning & Polish

**Context:** Next.js 16 portfolio, Phase 1-2 complete. Build passes. Single source of truth established (`PROJECT_RECORDS`), orphan components removed, honesty claims audited.

**Goal:** Shift voice from student → engineer, add verifiable backend case studies, accessibility audit, structured data, performance basics.

---

## 1. Rewrite Hero/Subtitle/CTA — Student → Engineer Language

**File:** `src/components/home/HomeHero.tsx`

**Current:**
```tsx
<p className={styles.eyebrow}>{SITE_IDENTITY.rolePlaceholder}</p>  // "Backend-Focused Full Stack Developer"

<h1>Rishi <em>Jha</em></h1>

<p className={styles.subtitle}>
  Building backend workflows and full-stack web applications.
</p>

<p className={styles.intro}>
  B.Tech Computer Science student at Sandip University focused on
  strengthening software fundamentals, relational databases, and API
  development with Python, FastAPI, Flask, and PostgreSQL.
</p>
```

**Change to:**
```tsx
<p className={styles.eyebrow}>
  FINAL-YEAR B.TECH CSE · SANDBOX-VERIFIED BACKEND WORK
</p>

<h1>Rishi <em>Jha</em></h1>

<p className={styles.subtitle}>
  Building production-grade backends with FastAPI, PostgreSQL, and SQLAlchemy 2.
</p>

<p className={styles.intro}>
  7th-semester B.Tech CSE at Sandip University. Shipping backend systems
  with Python — FastAPI REST APIs, PostgreSQL + SQLAlchemy 2, Alembic migrations,
  JWT auth, row-level locking, Pytest. Open to backend/full-stack roles.
</p>
```

**CTA row:** Keep "View Projects" → `/projects`, "Contact" → `/contact`. Add GitHub/LinkedIn below.

---

## 2. Rewrite HomeConnect (Contact Section)

**File:** `src/components/home/HomeConnect.tsx`

**Current eyebrow:** "Contact" / heading: "Get in Touch" / availability: "Open to Learning, Collaboration & Opportunities"

**Change:**
- Eyebrow: `06 // CONTACT`
- Heading: "Let's <em>Build</em> Something"
- Availability: "Open to Backend & Full-Stack Roles"
- Intro: "Have a backend problem, an API design question, or a role that needs someone who ships reliable systems? Reach out — I'm happy to discuss."

---

## 3. Add Case Studies (Only If Repos Public)

**Files to create (only if repos public with green CI):**
- `src/app/projects/assignflow/page.tsx` — Case study page
- `src/app/projects/finora/page.tsx` — Case study page  
- `src/app/projects/lifeos/page.tsx` — Case study page (if exists)

**Structure per project:**
```
01 · Purpose          → Problem & scope
02 · Architecture     → ERD, schema rationale, API design
03 · Implementation   → Key decisions (auth, migrations, locking, tests)
04 · What I'd Change  → Honest retrospective
05 · Links            → Repo (your commits highlighted), Live demo, CI badge
```

**If repos NOT public:** Skip. Do not create placeholder pages. The "linksOmittedReason" already handles this honestly.

---

## 4. Update Featured Project on Home + Projects Page

**Files:** 
- `src/components/home/HomeProjects.tsx` — Ensure featured = project with public repo + green CI (AssignFlow if public)
- `src/data/content/projects.ts` — `PROJECTS_PAGE_DATA.featured` should match

**If AssignFlow public:** Feature it with eyebrow `FEATURED BACKEND PROJECT // FASTAPI + POSTGRESQL — IN PROGRESS · LOCAL DEV`
**If not:** Keep DormiQ featured with `FEATURED GROUP PROJECT` + case study link.

---

## 5. Accessibility Audit (Manual Checks)

Run `npm run dev` and verify:

| Check | Target |
|-------|--------|
| Skip link visible on Tab | ✅ |
| All images have alt | ✅ (next/image enforces) |
| Heading hierarchy (h1 → h2 → h3) | Each page |
| Focus visible on all interactive | Custom `:focus-visible` in globals.css |
| Color contrast (AA) | `--accent` vs `--bg-canvas` ≥ 4.5:1 |
| ARIA labels on icon-only buttons | ThemeToggle, nav icons |
| Reduced motion respected | `prefers-reduced-motion` disables carousel |
| Landmarks: `<main>`, `<nav>`, `<footer>` | AppShell structure |

**Fix any failures.**

---

## 6. Structured Data (JSON-LD)

**File:** `src/app/layout.tsx` — Add to `<head>` via metadata or component:

```typescript
// In layout.tsx metadata export, add:
other: {
  'script:ld+json': JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Rishi Jha',
    url: 'https://www.rishijhadev.me',
    sameAs: [
      'https://github.com/Rishijha121003',
      'https://www.linkedin.com/in/rishijha121003',
    ],
    jobTitle: 'Backend-Focused Full Stack Developer',
    worksFor: { '@type': 'Organization', name: 'Sandip University' },
    alumniOf: { '@type': 'EducationalOrganization', name: 'Sandip University' },
    knowsAbout: ['Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'REST APIs', 'JWT', 'Pytest'],
  }),
}
```

**Per project page:** Add `Project` schema with `codeRepository`, `dateCreated`, `description`.

---

## 7. Performance Basics

| Check | Action |
|-------|--------|
| `next/image` on all images | ✅ Hero, project images |
| No unused CSS | Remove orphan component CSS |
| Bundle size | `npm run build` → check `.next/analyze` (add `@next/bundle-analyzer` if needed) |
| Core Web Vitals | LCP < 2.5s, CLS < 0.1, INP < 200ms (verify in dev tools) |
| Font optimization | `display: swap` already on Google Fonts |

---

## 8. SEO Polish

- `robots.ts` ✅ exists
- `sitemap.ts` ✅ exists  
- OG/Twitter cards ✅ from root layout
- Canonical URLs ✅ on all pages
- No duplicate titles ✅ (Phase 1 fixed)

---

## Verification Checklist

```bash
npm run build          # Must pass
npm run lint           # Must pass
npm run dev            # Manual a11y + visual check
# Lighthouse CI (if configured) or manual Lighthouse
```

---

## Time Estimate

- Hero/Contact rewrite: 15 min
- Case studies (if public): 2-4 hrs each
- Featured project sync: 5 min
- Accessibility fixes: 30 min
- JSON-LD: 15 min
- Performance check: 15 min
- **Total: ~1-5 hrs depending on case studies**

---

## What NOT to Touch (Post-Phase 3)

- Architecture changes (Decision B locked)
- OS integration (`/os` dead by design)
- Data layer (single source established)
- Component structure (minimal set maintained)