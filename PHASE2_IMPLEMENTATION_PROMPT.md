# Phase 2 Implementation Prompt — Data & IA Hygiene

**Context:** Next.js 16 portfolio, Phase 1 complete (metadata fixed, footer complete, `/os` dead). Build passes.

**Goal:** Establish `PROJECT_RECORDS` as single source of truth, eliminate duplicate data sources, clean orphaned components, audit project honesty claims.

---

## 1. Make `PROJECT_RECORDS` Single Source → Derive `HomeTechnologies`

**File:** `src/components/home/HomeTechnologies.tsx`

**Current:** Local `TECH_GROUPS` const (lines 14–61) duplicates data from `SKILLS_PAGE_DATA` and `PROJECT_RECORDS`.

**Change:** Delete local `TECH_GROUPS`. Import and derive from `PROJECT_RECORDS`:

```typescript
import { PROJECT_RECORDS } from '@/data/portfolio';

// Derive tech groups from PROJECT_RECORDS
function getTechGroups() {
  const techMap = new Map<string, Set<string>>();
  
  PROJECT_RECORDS.forEach(project => {
    project.technologies.forEach(tech => {
      // Categorize based on known patterns
      const category = categorizeTech(tech);
      if (!techMap.has(category)) techMap.set(category, new Set());
      techMap.get(category)!.add(tech);
    });
  });
  
  return Array.from(techMap.entries()).map(([label, items]) => ({
    label,
    items: Array.from(items).map(name => ({ name, context: getContext(name) }))
  }));
}

function categorizeTech(tech: string): string {
  const t = tech.toLowerCase();
  if (['fastapi', 'flask', 'django', 'spring boot', 'rest api', 'rest apis', 'jwt cookie authentication'].includes(t)) return 'Backend';
  if (['postgresql', 'sqlite', 'sqlalchemy', 'alembic', 'mongodb'].includes(t)) return 'Databases & Migrations';
  if (['html & css', 'vanilla javascript', 'jinja2', 'react', 'typescript'].includes(t)) return 'Frontend & Web';
  if (['python', 'java', 'sql', 'javascript'].includes(t)) return 'Programming Languages';
  return 'Tools & Testing';
}

function getContext(tech: string): string {
  const projectsUsing = PROJECT_RECORDS
    .filter(p => p.technologies.includes(tech))
    .map(p => p.title)
    .join(', ');
  return projectsUsing || 'Used across projects';
}

// In component: const TECH_GROUPS = getTechGroups();
```

---

## 2. Derive `HomeExplore` Items from `PROJECT_RECORDS`

**File:** `src/components/home/HomeProjects.tsx` (or wherever explore section lives)

**Current:** Hardcoded items in `HOME_STRUCTURAL_DATA.explore.items` (5 items).

**Change:** Import `PROJECT_RECORDS` and map to explore items. Keep only featured + 4-5 others.

---

## 3. Delete `HOME_STRUCTURAL_DATA` + `DUAL_MARQUEE_DATA`

**File:** `src/data/portfolio.ts`

**Delete exports:**
- `HOME_STRUCTURAL_DATA` (lines ~200-300)
- `DUAL_MARQUEE_DATA` (lines ~150-180)

**Also delete imports** from any component still using them (grep first).

---

## 4. Delete Transitional Types (Phase 2 Types)

**File:** `src/types/portfolio.ts` **lines 307–413**

**Delete everything from:**
```typescript
/* ================================================== */
/* Transitional Phase 2 Types (removed in Phase 4)    */
/* ================================================== */

export type SectionId = 'home' | 'work' | 'stack' | 'about' | 'contact';
// ... through ...
export interface ContactContent { ... }
```

Keep only current types (above that comment block).

---

## 5. Handle Orphaned Home Components

**Components NOT used on `/` (grep `src/app/page.tsx` imports):**
- `HomeAbout.tsx` + `.module.css`
- `HomeEducation.tsx` + `.module.css`
- `HomeCertifications.tsx` + `.module.css`
- `HomeIntroduction.tsx` + `.module.css`
- `HomeExplore.tsx` + `.module.css`
- `HomeClosing.tsx` + `.module.css`
- `HeroPortraitSlot.tsx` + `.module.css`
- `ParticlePortraitCanvas.tsx` + `.module.css`
- `DualMarquee.tsx` + `.module.css`

**Decision (pick ONE):**
- **Option A (Concise):** Delete all 9 components + CSS files. Home page stays 4 sections (Hero, Projects, Technologies, Connect).
- **Option B (Editorial):** Compose all 11 sections in order on `/` using these components.

**Recommendation:** Option A (delete) — matches current 4-section IA, less maintenance, "Modern Minimal Studio" aesthetic. If you want editorial long-form, do Option B deliberately.

---

## 6. Audit Project Honesty Claims

**File:** `src/data/content/projects.ts`

**For each project, ensure:**
- `githubUrl` populated OR `githubUrl` omitted with explicit reason (not "Not configured")
- `liveUrl` only if real deployed demo exists
- Status tags accurate: "In Progress · Local Development" = no production deployment
- Remove "README-Described Features (In Development)" — replace with "Features in Development" or similar
- Test claims: "not independently verified" → remove or make honest

**DormiQ:** Keep `githubUrl` empty, add `linksOmitted: 'Repository not public — group project'` field if needed.

**AssignFlow/Finora:** If repos can be public this week → add `githubUrl`. If not → label explicitly "Local Development Only" in status tag.

---

## 7. Lead with One Verifiable Project

**Home page:** Ensure `HomeProjects` featured slot shows the project with most verifiable code (AssignFlow if public repo, else DormiQ with case study).

**Project page (`/projects`):** Featured block should match.

---

## Verification

```bash
npm run build           # Must pass
npm run lint            # Must pass
# Check bundle size didn't grow (orphan removal should shrink)
# Verify HomeTechnologies renders derived data correctly
# Verify no "Not configured" strings in build output
```

---

## Time Estimate

- Derive HomeTechnologies: 20 min
- Delete HOME_STRUCTURAL_DATA/DUAL_MARQUEE_DATA: 10 min
- Delete transitional types: 10 min
- Delete 9 orphan components: 15 min
- Audit project claims: 30 min
- **Total: ~1.5 hours**

---

## What NOT to Touch (Phase 3+)

- Hero/subtitle/CTA copy rewrite (student → engineer language)
- Case studies for Finora/AssignFlow/LifeOS
- Accessibility audit
- Analytics / structured data (JSON-LD)
- Performance budgets / Core Web Vitals