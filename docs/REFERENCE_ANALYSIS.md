# Reference Website Analysis

**Inspected URLs:**
- `https://deveshprofile.netlify.app/`
- `https://deveshprofile.netlify.app/#experience`

**Inspection Method:** Browser subagent via Chrome DevTools + direct CSS/JS bundle inspection.
**Screenshots:** Saved in `docs/reference-screenshots/` (`hero.png`, `experience.png`, `skills.png`, `projects.png`, `contact.png`, `footer.png`).

---

## 1. Website Structure & Section Order
1. **Fixed Header (`header`)**: `h-[84px]`, translucent backdrop blur (`bg-[#f6f4f0]/85 backdrop-blur-sm`), centered brand mark, navigation links, and Resume CTA.
2. **Hero (`#home` / `#top`)**: Split/layered display name, portrait stage, domain tags, tagline, summary, GitHub/LinkedIn/Resume action links.
3. **Capabilities (`#systems`)**: 3 numbered capability cards (`01`, `02`, `03`) with metrics & stack badges.
4. **Projects (`#projects`)**: Asymmetric 12-column Bento grid (`md:col-span-7` / `md:col-span-5`) with `rounded-[2rem]` and hover lift (`hover:-translate-y-1.5 hover:shadow-2xl`).
5. **Principles (`#principles`)**: 4 engineering principle cards.
6. **Experience & Skills (`#experience`)**:
   - **Timeline**: Left-aligned vertical rail (`w-[2px]`), circular icon nodes (`w-9 h-9 sm:w-10 sm:h-10 rounded-full border-2`) that highlight on hover, clean editorial blocks (company badge + pill location badge, bold `h3` role title, calendar date row, description, highlight tags).
   - **Skills Grid**: Separated at bottom of `#experience`, 3-column grid of category cards with accent dot and `·`-separated skills.
7. **About (`#about`)**: Quick facts table + interactive letter.
8. **Contact (`#contact`)**: Grid-paper overlay background, large display heading, Email/Phone cards + 3-col bottom row (LinkedIn, GitHub, Location).
9. **Footer (`footer`)**: High-contrast dark footer (`#171412`), brand/tagline left, links + Top button right, copyright row.

## 2. Design System Observations
- **Reference Palette**: Warm paper `#f6f4f0`, warm sand `#efe9df`, border `#e2dad0` / `#d6cebf`, ink `#171412`, muted `#57534e`, accent `#ff4829`.
- **Typography**: `Plus Jakarta Sans` / `Figtree` / `Inter` (`700`–`900` headings), `IBM Plex Mono` / `JetBrains Mono` for metadata, dates, and badges.
- **Our Portfolio Adaptation**: Uses the approved dark-first developer palette (`#080B14` / `#0F172A` / `#111827` with `#38BDF8` & `#8B5CF6` accents) plus full light theme (`#F8FAFC` / `#F1F5F9` / `#FFFFFF`), `Space Grotesk` + `Inter` + `JetBrains Mono`, and adopts the reference's clean vertical experience timeline, sticky header, skill categorization, and structured footer.

## 3. Feature Comparison Matrix

| Feature | Reference Evidence | Proposed / Implemented | Priority | Status |
|---|---|---|---|---|
| Fixed / Sticky Navbar | `h-[84px]` backdrop blur, section links + Resume | Sticky `Navbar.tsx` + mobile menu + Resume modal | High | Implemented |
| Hero + Portrait + CTAs | Portrait stage, domain tags, action links | `Hero.tsx` with rotating titles, photo frame + fallback, CTAs | High | Implemented |
| Experience Timeline | Left-aligned vertical rail, circular icon nodes, company + location pill | `Experience.tsx` vertical rail, circular nodes, location pills | High | Implemented |
| Categorized Skills | 6 category cards, clean grid | `Skills.tsx` with interactive category filters & verified icons | High | Implemented |
| Projects Showcase + Details | Bento grid with hover lift | `Projects.tsx` filterable grid + `/projects/:id` case study pages | High | Implemented |
| Contact & Footer | Contact cards + dark footer + Back to Top | `Contact.tsx` (React Hook Form + Zod + Netlify Forms) + `Footer.tsx` | High | Implemented |
| Dark / Light Theme | Single light editorial palette | Full Dark + Light theme toggle with `localStorage` persistence | Medium | Implemented |
