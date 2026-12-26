# Advaith R Pai · Portfolio rebuild

**Project handoff · Revision 1 · 20 December 2026**

| Checkpoint                                     | Current value                                                                        |
| ---------------------------------------------- | ------------------------------------------------------------------------------------ |
| Scope                                          | Approved with four exclusions. Future changes welcome.                               |
| Implementation                                 | Phase 53 merged via PR #47. Phase 54 awaits owner deployment.                        |
| Next action                                    | Validate the release on Vercel and record the deployed commit.                       |
| Working branch / last merged commit / last tag | feature/deployment / 996235d / release tag pending                                   |
| Target                                         | A responsive, accessible portfolio with original code, copy, media and configuration |
| Workflow                                       | macOS · zsh · fnm · Node 24.19.0 · pnpm · TypeScript · Git default branch `master`   |

[Scope](#scope) · [Reference](#reference) · [Design](#design) · [Working agreement](#working-agreement) · [Tracker](#tracker) · [Phase briefs](#phase-briefs) · [Handoff log](#handoff-log)

## Resume in a new session

Paste the following alongside this document and give the assistant access to the current working tree or the relevant files.

> Act as my hands-on senior full-stack tech lead. Read PORTFOLIO.md and my latest instructions. Check the current Git state and the last verified phase before changing anything. Read the relevant reference files and my current files. Follow the exclusions, master-only Git workflow and eight-part delivery format below. Continue with one phase only. If I paste an error, stay in that phase until it is resolved. Ask at most one blocking question at a time. Wait for my “done” before moving on.

The tracker records intent. Git history and actual files establish what shipped. If they disagree, inspect the diff and reconcile them before proceeding. Never reset or overwrite unrelated local work. This document contains implementation briefs. Consult the source separately.

## Scope

Build a fresh portfolio using [igmoni/devfolio-v2](https://github.com/igmoni/devfolio-v2) as the visual reference. Preserve layout, typography, spacing, component behaviour, responsive changes and animation timing for the retained features. Use Advaith's own identity, projects, qualifications, links, voice and assets. Use obvious temporary values such as `YOUR_NAME` and `/images/your-photo.jpg` during development. Keep unconfirmed claims, fake metrics, borrowed testimonials and verification badges off the published site.

### Explicit exclusions

| Decision          | Remove everywhere                                                                                                                                                           |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| No Spotify        | Player, playback polling, API helpers, OAuth routes, provider domains and credentials. Keep interface sound controls.                                                       |
| No sponsors       | Hero action, dock and footer links, homepage card, wall, payment flows, claims, uploads, webhooks, database and migrations.                                                 |
| No testimonials   | Carousel, dedicated page, data, cards, links and testimonial-only animation styles.                                                                                         |
| No tools or setup | Tools showcase, setup navigation, gear directory, editor walkthrough, settings viewer, extension lists and font archives. Keep the skills carousel and development tooling. |

Apply exclusions to imports, dependencies, types, environment templates, metadata, sitemap, feed links, machine-readable text and documentation. Remove empty separators and gaps. Omit Prisma, PostgreSQL, Dodo Payments and Vercel Blob. No database is required for the selected scope. WakaTime remains part of GitHub activity.

### Page composition

1. Hero with availability, avatar interaction, name, roles, bio, contact action and social previews.
2. Technology marquee.
3. Featured projects.
4. Experience.
5. GitHub activity with repository details and WakaTime.
6. Visitor insights.
7. Recent writing.
8. Personal links to books and movies.
9. Random quote followed by the footer, visitor counter and interactive globe.

Keep the quote and footer in the shared layout. The introduction belongs in the hero. No separate About page is planned. Add links as their destinations ship. Reorder sections into the sequence above even when implemented later.

**Dock order** — Home, Projects, Blog, Resume, Contact, theme toggle.

| Area            | Retained routes                                                                                               |
| --------------- | ------------------------------------------------------------------------------------------------------------- |
| Core            | `/`, `/projects`, `/projects/[slug]`, `/work`, `/resume`, `/contact`                                          |
| Writing         | `/blog`, `/blog/[slug]`, `/blog/feed.xml`                                                                     |
| Personal        | `/books`, `/movies`, `/side-quests`, `/designs`                                                               |
| Discovery       | `/robots.txt`, `/sitemap.xml`, `/llms.txt`, custom missing-page view                                          |
| Server handlers | `/api/contact`, `/api/github`, `/api/github/repos`, `/api/wakatime`, `/api/analytics`, `/api/analytics/total` |

## Reference

- [Repository snapshot seen during review](https://github.com/igmoni/devfolio-v2/tree/5702d483523dbfce0d59487fa9f1129b13f12b61) · [Deployed reference](https://mohanx.in/) · [README attribution notes](https://github.com/igmoni/devfolio-v2#license--attributions)
- Original source export — `igmoni-devfolio-v2-8a5edab282632443.txt`. It contains 260 entries including 45 binary markers. Search for `FILE: path` to locate a file. The export and reviewed upstream commit have not been verified as identical. Record the revision used if they differ.
- The reviewed root had no standalone LICENSE. The README asks template users to replace personal material and recognises third-party licenses. It does not clearly grant a broad source redistribution license. [GitHub licensing guidance](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository) explains the default. Check for changes before reuse. Implement independently, preserve required third-party notices and consider a courtesy design credit. Obtain permission before copying protected material.
- Read the actual reference files before writing each phase. Follow imports into relevant styles, helpers and configuration. If a necessary file is inaccessible, identify the exact path and request its contents. Never invent missing behaviour or assume a README claim matches rendered code.
- The export omits `.gitignore`, `.gitattributes`, `package-lock.json`, `src/lib/ditherEarth.json` and `public/swarm.js`. These were located in the GitHub tree. Inspect them when relevant. The original npm lockfile informs version checks. Generate our own pnpm lockfile.
- Supply original profile media, project images, cover art, sounds, résumé and social preview graphics. The reference mentions click and glitch WAV files and both GIF and WebM hero media. Verify actual formats and paths. Never request excluded setup archives or generated database files.
- Measurements below come from source. Visual parity still requires browser comparisons. Capture matching viewport sizes, theme and motion conditions before judging spacing.

## Design

| Element          | Target                                                                                                                                                                                                |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Layout           | Centred, full width up to 48rem (768px). Homepage top margin 20px. Horizontal padding 16px, then 24px at md, then 0 at lg.                                                                            |
| Rhythm           | Heading top margin 28px, common gaps 12px, 20px and 40px. Base radius 0.625rem. Preserve local overrides.                                                                                             |
| Breakpoints      | sm 640px, md 768px, lg 1024px, xl 1280px, 2xl 1536px. Check immediately below and above transitions.                                                                                                  |
| Faces            | Archivo for the root, italic Instrument Serif for headings and name, Caveat for handwritten accents, Geist Mono where code styling requires it. Verify Poppins and Host Grotesk usage before loading. |
| Headings         | H1 36→60px, H2 30→36px, H3 24→30px, H4 20→24px at sm. Hero name stays 30px.                                                                                                                           |
| Hero             | Centre on small screens, align text left at md. Intro 14→20px. Role changes every 2s with a 300ms transition.                                                                                         |
| Dock             | Fixed at bottom centre, 16px offset, 56px height before responsive scaling, 40px items, 12px gaps, 180ms tooltip. Spring mass 0.2, stiffness 300, damping 22.                                         |
| Reveal           | Start transparent and 18px lower, enter once at 10% visibility over 700ms. Ease [0.22, 1, 0.36, 1]. Keep stagger delays local.                                                                        |
| Theme and motion | System default, circular reveal from bottom centre, 500ms theme colour transition. Skills loop takes 50s. Honour reduced motion.                                                                      |

Neutral colours use `oklch(L 0 0)`. The table gives L for each theme unless an alpha value is specified.

| Token             | Light | Dark         |
| ----------------- | ----- | ------------ |
| Background        | 1     | 0.145        |
| Foreground        | 0.145 | 0.985        |
| Card              | 1     | 0.205        |
| Primary           | 0.205 | 0.922        |
| Secondary / muted | 0.97  | 0.269        |
| Muted foreground  | 0.556 | 0.708        |
| Border            | 0.922 | White at 10% |
| Input             | 0.922 | White at 15% |

Keep blue selection accents, green availability indicators when accurate, neutral rings and inset shadows. Check contrast in both themes. Avoid hiding scrollbars globally or making hover the sole way to access content.

## Architecture and dependencies

| Location                                                   | Responsibility                                                               |
| ---------------------------------------------------------- | ---------------------------------------------------------------------------- |
| `src/app`                                                  | App Router pages, layouts, metadata, global CSS and route handlers under api |
| `src/components/{common,ui,home,projects,blogs,analytics}` | Shared interactions, primitives and feature views                            |
| `src/config`, `src/context`, `src/providers`               | Owner data, sound state and application providers                            |
| `src/data/{projects,blog}`                                 | Owner-written MDX entries                                                    |
| `src/lib`, `src/lib/stats`                                 | Content readers, server clients, statistics and SEO helpers                  |
| `src/types`, `src/validations`                             | Data contracts and form validation                                           |
| `src/svgs`, `public`                                       | Independently sourced icons and owner media                                  |

Create directories as needed. Keep server credentials and filesystem access on the server. Limit client components to interactive boundaries.

| Layer      | Reference choices to verify before installation                                                                         |
| ---------- | ----------------------------------------------------------------------------------------------------------------------- |
| Foundation | Next.js ^16.4.6, React and React DOM ^19.3.1, TypeScript 5, Tailwind CSS 4, @tailwindcss/turbopack, Turbopack           |
| UI         | shadcn, @base-ui/react, lucide-react, clsx, tailwind-merge, class-variance-authority, tw-animate-css                    |
| Motion     | motion/react from motion ^14.2.0, next-themes, CSS keyframes, native View Transitions                                   |
| Content    | gray-matter, next-mdx-remote, rehype-slug. The résumé uses an iframe despite react-pdf being declared.                  |
| Forms      | react-hook-form, @hookform/resolvers, zod, sonner, resend                                                               |
| Activity   | react-activity-calendar, recharts, GitHub and WakaTime server requests                                                  |
| Metrics    | Vercel Analytics and Speed Insights, Umami, optional Google Tag Manager and Notra Geo only when configured by the owner |
| Quality    | ESLint 9, eslint-config-next, Prettier 3 with import and Tailwind sorting, Husky 9 and conventional Commitlint          |

These are manifest declarations. Verify published versions, compatibility and the installed framework docs before using experimental settings. The README says Node 20+, with no exact project runtime pin. Use the recorded Node 24 environment if available. Record the actual pnpm version in Phase 0. Install packages when needed. Remove database generation scripts, inherited development origins and tracking IDs.

### Configuration checklist

Start with a tracked `.env.example` containing placeholders and an ignored `.env.local`. Add names with the feature that consumes them. Never paste real tokens into chat, this file, screenshots, logs or commits.

| Phase | Inputs                                                                                                                                       |
| ----- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| 0     | SITE_URL for local testing, later the confirmed production origin                                                                            |
| 24    | RESEND_API_KEY, RESEND_FROM_EMAIL, CONTACT_EMAIL, UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN, CONTACT_TRUSTED_IP_HEADER outside Vercel |
| 32    | Optional GITHUB_TOKEN for server-side repository requests                                                                                    |
| 33    | WAKATIME_OAUTH_TOKEN, WAKATIME_TIMEZONE, WAKATIME_ONLINE_THRESHOLD_SECONDS                                                                   |
| 34    | ENABLE_WEB_ANALYTICS and ENABLE_SPEED_INSIGHTS on Vercel production.                                                                         |
| 35–36 | VERCEL_TOKEN, VERCEL_PROJECT_ID, optional VERCEL_TEAM_ID. Use system project ID when provided.                                               |

## Working agreement

Every implementation reply must deliver exactly one phase in this order.

**Phase N: Feature name**

1. **Goal** — what changes, why now and which earlier features it uses.
2. **Git** — branch name and commands to branch from up-to-date `master`.
3. **Terminal commands** — macOS zsh commands for installs, generators and dev server in execution order.
4. **Files** — full path, new or edited status and complete contents of each authored file. No ellipses or omitted imports. Identify generated outputs separately.
5. **Verify** — browser behaviour, terminal checks, accessibility and failure cases.
6. **Commit** — small meaningful conventional commits and push commands.
7. **Merge** — PR targeting `master` or a no-fast-forward merge, then branch cleanup and the applicable tag.
8. **Next** — one-line preview, then stop. Wait for “done” or troubleshoot the reported error.

Use `feat:`, `fix:`, `style:`, `refactor:`, `chore:` and `docs:`. Explain non-obvious tradeoffs briefly. Flag questionable reference behaviour. Never claim a command ran or a test passed without evidence.

### Git runbook

For a new repository, use `git init -b master`, make a small initial commit containing the safe repository baseline, create an empty owner-controlled GitHub repository, add its verified origin and use `git push -u origin master`. Verify the remote default is `master`. For an existing repository, inspect local and remote branches before considering `git branch -M master`. Preserve existing history. Never rename a feature branch by accident.

After bootstrap, replace the example branch with the one in the phase brief. Check for uncommitted work first.

```zsh
git status --short --branch
git switch master
git pull --ff-only origin master
branch=feature/project-setup
git switch -c "$branch"
```

Stage explicit paths in small groups. Review each staged diff before committing. Run the scripts established in Phase 0, then push the feature branch.

```zsh
git diff --cached
pnpm lint
pnpm format:check
pnpm exec tsc --noEmit
pnpm build
git push -u origin "$branch"
```

For a local merge after verification, use the following sequence. If using a PR instead, merge into `master` on GitHub and fast-forward the local branch. Skip duplicate merges and remote deletion if GitHub already cleaned up.

```zsh
git switch master
git pull --ff-only origin master
git merge --no-ff "$branch" -m "chore: merge ${branch#feature/}"
git push origin master
git branch -d "$branch"
git push origin --delete "$branch"
```

On milestone completion, tag the verified merged commit. For example, run `git tag -a v0.1.0 -m "Foundation complete"` followed by `git push origin v0.1.0`. Never move an existing tag to disguise a later fix.

### Definition of done

- Test each changed route directly, after refresh and by client navigation. Keep incomplete destinations out of the dock and footer.
- Check representative widths of 375, 768, 1024 and 1440px plus a narrow 320px viewport. Check light and dark themes, keyboard focus, touch, reduced motion, alt text and zoom.
- Compare screenshots against the same reference state. Document intentional differences from removed sections, personal media and accessibility improvements.
- Check error, loading and empty states where relevant. Run lint, formatting, TypeScript and production build. Record any unrun checks and why.
- Review staged changes for secrets, author-specific values, excluded features and unnecessary packages. Merge only verified work, then update the tracker and handoff log.

## Tracker

Check a box only after verification and merge. Phase numbers below supersede the initial 67-phase draft. Dependency numbers refer to these revised phases. A milestone also requires every earlier scheduled phase to be accounted for.

### Foundation · v0.1.0

- [ ] [0 · Project foundation](#phase-0) · `feature/project-setup`
- [ ] [1 · Design tokens and typography](#phase-1) · `feature/design-system`
- [ ] [2 · Shared layout and primitives](#phase-2) · `feature/ui-primitives`
- [ ] [3 · Theme switching](#phase-3) · `feature/theme-system`
- [ ] [4 · Scroll reveals](#phase-4) · `feature/reveal-animation`
- [ ] [5 · Floating navigation dock](#phase-5) · `feature/navigation-dock`
- [ ] [6 · Navigation progress](#phase-6) · `feature/navigation-progress`

### Hero and interactions · v0.2.0

- [ ] [7 · Personal configuration](#phase-7) · `feature/personal-config`
- [ ] [8 · Interface sound state](#phase-8) · `feature/sound-context`
- [ ] [9 · Interactive avatar](#phase-9) · `feature/hero-avatar`
- [ ] [10 · Hero introduction](#phase-10) · `feature/hero-info`
- [ ] [11 · Liquid content previews](#phase-11) · `feature/liquid-preview`
- [ ] [12 · Social previews](#phase-12) · `feature/social-preview`
- [ ] [13 · Technology carousel](#phase-13) · `feature/skills-carousel`
- [ ] [14 · Custom cursor](#phase-14) · `feature/custom-cursor`
- [ ] [15 · Session preloader](#phase-15) · `feature/preloader`

### Portfolio content · v0.3.0

- [ ] [16 · Project content model](#phase-16) · `feature/project-content`
- [ ] [17 · Project cards](#phase-17) · `feature/project-cards`
- [ ] [18 · Project views](#phase-18) · `feature/project-views`
- [ ] [19 · Project case studies](#phase-19) · `feature/project-details`
- [ ] [20 · Experience summary](#phase-20) · `feature/experience`
- [ ] [21 · Work timeline](#phase-21) · `feature/work-page`
- [ ] [22 · Résumé viewer](#phase-22) · `feature/resume`
- [ ] [23 · Contact form](#phase-23) · `feature/contact-form`
- [ ] [24 · Contact delivery](#phase-24) · `feature/contact-api`

### Technical writing · v0.4.0

- [ ] [25 · Blog content model](#phase-25) · `feature/blog-content`
- [ ] [26 · Recent writing](#phase-26) · `feature/blog-cards`
- [ ] [27 · Blog index](#phase-27) · `feature/blog-list`
- [ ] [28 · Article reading experience](#phase-28) · `feature/blog-details`
- [ ] [29 · Article navigation](#phase-29) · `feature/blog-toc`
- [ ] [30 · RSS feed](#phase-30) · `feature/rss-feed`

### Live integrations · v0.5.0

- [ ] [31 · GitHub contributions](#phase-31) · `feature/github-activity`
- [ ] [32 · Repository statistics](#phase-32) · `feature/github-repositories`
- [ ] [33 · WakaTime activity](#phase-33) · `feature/wakatime`
- [ ] [34 · Analytics providers](#phase-34) · `feature/analytics`
- [ ] [35 · Visitor insights](#phase-35) · `feature/visitor-insights`
- [ ] [36 · Visitor counter](#phase-36) · `feature/visitor-counter`

### Personal pages · v0.6.0

- [ ] [37 · Bookshelf](#phase-37) · `feature/books`
- [ ] [38 · Movies and shows](#phase-38) · `feature/movies`
- [ ] [39 · Side quests](#phase-39) · `feature/side-quests`
- [ ] [40 · Designs placeholder](#phase-40) · `feature/designs`
- [ ] [41 · Personal navigation](#phase-41) · `feature/personal-navigation`

### Footer and interactions · v0.7.0

- [ ] [42 · Random quote](#phase-42) · `feature/quote`
- [ ] [43 · Footer navigation](#phase-43) · `feature/footer`
- [ ] [44 · Interactive globe](#phase-44) · `feature/dither-globe`
- [ ] [45 · Pixel companion](#phase-45) · `feature/oneko`
- [ ] [46 · Referral Easter egg](#phase-46) · `feature/swarm`
- [ ] [47 · Custom missing page](#phase-47) · `feature/not-found`

### Production readiness · v1.0.0

- [ ] [48 · SEO and social sharing](#phase-48) · `feature/seo`
- [ ] [49 · Search indexing](#phase-49) · `feature/search-indexing`
- [ ] [50 · Machine-readable portfolio](#phase-50) · `feature/llms`
- [ ] [51 · Accessibility review](#phase-51) · `feature/accessibility`
- [ ] [52 · Responsive visual review](#phase-52) · `feature/responsive-polish`
- [x] [53 · Performance review](#phase-53) · `feature/performance`
- [ ] [54 · Production release](#phase-54) · `feature/deployment`

## Phase briefs

Paths identify reference files to inspect. They are not an exhaustive list of files to edit. Include relevant dependencies and the current working files in each review.

### Phase 0

**Project foundation** · `feature/project-setup` · Depends on no prior phase

Establish a reproducible, runnable baseline on master before adding visual features. Confirm the destination directory, repository owner and existing Git state.

- **Inspect** — `package.json`, `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `.prettierrc.json`, `.husky/pre-commit`, `.husky/commit-msg`
- **Build** — Bootstrap the App Router under src with TypeScript, Tailwind and the reference alias. Configure pnpm scripts, four-space formatting, linting, commit checks, ignored secrets and a safe environment example. Keep the initial page minimal.
- **Verify** — Start a clean install and open localhost:3000. Confirm the page renders without credentials, the production build passes, .env.local is ignored and .env.example is tracked.

### Phase 1

**Design tokens and typography** · `feature/design-system` · Depends on 0

Make shared measurements available before building UI. Establish the root font and semantic colour vocabulary for both themes.

- **Inspect** — `src/app/globals.css`, `src/app/layout.tsx`, `src/config/font.ts`
- **Build** — Map the design table to Tailwind tokens, CSS variables and next/font. Define radii, borders, focus rings and typography. Limit animated colour changes to theme switches.
- **Verify** — Inspect computed fonts, heading sizes and background values in both theme classes. Check for font fallback shifts, horizontal overflow and readable muted text.

### Phase 2

**Shared layout and primitives** · `feature/ui-primitives` · Depends on 1

Give every section a consistent width, heading hierarchy and interactive styling.

- **Inspect** — `src/components/common/Container.tsx`, `src/components/common/Heading.tsx`, `src/components/common/SubHeading.tsx`, `src/components/ui/button.tsx`, `src/lib/utils.ts`
- **Build** — Check components.json first. Rebuild the container, headings, class merge helper and required button, separator and tooltip primitives. Add form-specific primitives with the form. Keep HTML semantics independent of font size.
- **Verify** — Resize across sm, md and lg. Confirm the 768px cap and expected gutters. Tab through interactive examples and check the focus ring against both backgrounds.

### Phase 3

**Theme switching** · `feature/theme-system` · Depends on 2

Establish the theme state before the dock and charts depend on it.

- **Inspect** — `src/providers/AppProviders.tsx`, `src/providers/ThemeProvider.tsx`, `src/components/common/ThemeToggle.tsx`
- **Build** — Use system preference on first visit, persist explicit selection and implement the circular bottom-centre reveal. Scope the D shortcut away from editable fields. Provide a simple switch for unsupported browsers and reduced motion.
- **Verify** — Toggle with keyboard and pointer, reload, then type d in an input. Verify theme persistence, readable labels and no hydration warnings.

### Phase 4

**Scroll reveals** · `feature/reveal-animation` · Depends on 2

Provide the reusable entrance animation for future sections.

- **Inspect** — `src/components/common/Reveal.tsx`, `src/app/globals.css`
- **Build** — Use Motion with the documented displacement, easing and trigger threshold. Accept a per-section delay, reveal once and keep content visible when motion is reduced or scripts fail.
- **Verify** — Scroll down, back up and down again. Each block should enter once, retain its final position and remain readable with reduced motion.

### Phase 5

**Floating navigation dock** · `feature/navigation-dock` · Depends on 3

Build the primary navigation and place the completed theme control inside it.

- **Inspect** — `src/components/common/Navbar.tsx`, `src/config/common.ts`, `src/components/common/ThemeToggle.tsx`
- **Build** — Use the retained dock order. Compute spring magnification from pointer distance, show labels on hover and keyboard focus and reserve bottom clearance. Activate destinations as pages land.
- **Verify** — Move across adjacent icons, leave the dock, tab through and test touch. Confirm scaling resets, focus remains visible and the dock never obscures the last link.

### Phase 6

**Navigation progress** · `feature/navigation-progress` · Depends on 5

Give users feedback when navigating between routes.

- **Inspect** — `src/components/common/NavigationProgress.tsx`, `src/app/layout.tsx`
- **Build** — Attach the thin top indicator to internal navigation. Handle same-page anchors, external destinations, modified clicks, interrupted navigation and history changes without leaving pending state.
- **Verify** — Test a slow internal transition once a second page exists. Check back, forward, repeated clicks and opening a new tab. The indicator must always clear.

### Phase 7

**Personal configuration** · `feature/personal-config` · Depends on 2

Establish one owner-controlled source of profile and link data for all pages.

- **Inspect** — `src/config/hero.ts`, `src/config/common.ts`, `src/config/meta.ts`, `src/types/common.ts`
- **Build** — Collect preferred display name, short bio, role list, availability, public email, social URLs and domain as needed. Use typed placeholders while pending. Separate site destinations from external profiles.
- **Verify** — Change one name and confirm all consumers update. Omit blank social URLs. Search for inherited handles, emails, domains, tracking IDs and removed destinations.

### Phase 8

**Interface sound state** · `feature/sound-context` · Depends on 0

Share one sound preference between the hero and cursor independently of music playback.

- **Inspect** — `src/context/SoundContext.tsx`, `src/providers/AppProviders.tsx`, `src/components/home/HeroAvatar.tsx`
- **Build** — Provide an accessible mute control and preference state. Start quietly until user interaction. Use owner-supplied click and glitch sounds when available. Handle failed playback without blocking interaction.
- **Verify** — Switch sound off and on, navigate between routes and simulate a missing audio file. No autoplay, duplicated playback or console rejection should occur.

### Phase 9

**Interactive avatar** · `feature/hero-avatar` · Depends on 7, 8

Build the visual anchor of the homepage using Advaith’s portrait, alternate media and actual availability.

- **Inspect** — `src/components/home/Hero.tsx`, `src/components/home/HeroAvatar.tsx`, `src/components/home/AvailableBadge.tsx`
- **Build** — Match dimensions, crops and responsive placement. Implement the avatar toggle, short glitch effect and sound control. Reserve image space and clean up timers after repeated clicks.
- **Verify** — Activate by mouse, Enter, Space and touch. Check rapid toggles, muted playback, meaningful alt text and a stable fallback when alternate media is missing.

### Phase 10

**Hero introduction** · `feature/hero-info` · Depends on 4, 7, 9

Complete the first screen with the owner’s name, introduction, role animation and a single contact action.

- **Inspect** — `src/components/home/HeroInfo.tsx`, `src/components/common/RimButton.tsx`, `src/app/page.tsx`
- **Build** — Use one H1, italic display type, the blue outlined role treatment and staggered entrance. Reserve space for the longest role. Use a confirmed mail link until /contact exists.
- **Verify** — Check one, several and zero roles. The line should not jump on rotation. Verify centred mobile and left-aligned desktop layouts and the absence of a second promotional action.

### Phase 11

**Liquid content previews** · `feature/liquid-preview` · Depends on 10

Add the reference’s interactive inline previews to the personal introduction.

- **Inspect** — `src/components/home/LiquidHoverPreview.tsx`, `src/components/home/HeroInfo.tsx`
- **Build** — Inspect the original trigger and distortion logic. Map phrases to original assets, measure available space and avoid clipping near viewport edges. Preserve meaningful text without any effect.
- **Verify** — Move rapidly across triggers, focus by keyboard and test a touch viewport. Verify exit cleanup, image failure handling and a stable reduced-motion alternative.

### Phase 12

**Social previews** · `feature/social-preview` · Depends on 11

Connect the hero social row to verified profiles while reusing preview behaviour.

- **Inspect** — `src/components/home/SocialLiquidPreview.tsx`, `src/config/hero.ts`
- **Build** — Render only configured accounts, provide accessible names for icon links and use owner-supplied preview media. Keep the link usable without hovering or loading the preview.
- **Verify** — Check every URL, email target, keyboard activation and touch tap. No preview should cover the next target or remain open after focus leaves.

### Phase 13

**Technology carousel** · `feature/skills-carousel` · Depends on 4, 7

Place genuine skills immediately below the hero. This is the technical skill list retained after the tools showcase was removed.

- **Inspect** — `src/components/home/SkillsCarousel.tsx`, `src/config/skills.tsx`, `src/app/globals.css`
- **Build** — Collect the owner’s skills and usable icons. Build rounded pills, edge fades and a continuous 50-second track. Hide duplicated items from assistive technology and support pause and static viewing.
- **Verify** — Observe a complete loop for seams. Test keyboard pause, short lists, long skill names and motion reduction. Confirm no page-level horizontal scrolling.

### Phase 14

**Custom cursor** · `feature/custom-cursor` · Depends on 8

Add desktop pointer feedback without degrading normal text selection or touch interactions.

- **Inspect** — `src/components/common/CustomCursor.tsx`, `src/app/globals.css`
- **Build** — Use spring tracking and difference blending on suitable fine pointers. Expand over interactive elements, respect shared sound state and keep the overlay out of hit testing. Restore native behaviour on cleanup.
- **Verify** — Check links, text inputs, selection, touch emulation and reduced motion. Confirm the system pointer remains usable if the component fails and listeners do not multiply.

### Phase 15

**Session preloader** · `feature/preloader` · Depends on 10

Coordinate the first visit animation with the hero reveal sequence.

- **Inspect** — `src/components/common/Preloader.tsx`, `src/components/common/PreloaderWrapper.tsx`, `src/app/layout.tsx`
- **Build** — Inspect the session flag and initial document styles. Use original branding. Release scroll locks on completion, skip or failure and avoid blocking users when storage is unavailable.
- **Verify** — Open a fresh session, reload and navigate internally. Check blocked storage and reduced motion. No blank page, repeated overlay or inaccessible focus should remain.

### Phase 16

**Project content model** · `feature/project-content` · Depends on 7

Create a local MDX source shared by project cards and detail routes.

- **Inspect** — `src/lib/projects.ts`, `src/types/projects.ts`, `src/config/technologies.tsx`, `src/data/projects/`
- **Build** — Read sample frontmatter and the loader. Collect project titles, slugs, stack, dates, status, descriptions, media, repository and live URLs. Validate required fields and sort using the reference rules. Keep private work unpublished.
- **Verify** — Load a valid entry and an empty collection. Verify duplicate or malformed entries produce actionable feedback and absent optional links are omitted.

### Phase 17

**Project cards** · `feature/project-cards` · Depends on 16, 4

Introduce the featured project section with reusable cards.

- **Inspect** — `src/components/projects/ProjectCard.tsx`, `src/components/home/Projects.tsx`
- **Build** — Map the MDX model to artwork, title, summary, stack badges, status and separate repository and live actions. Prevent nested links. Defer detail links until Phase 19.
- **Verify** — Compare cards with different title lengths and missing URLs. Confirm image proportions, focus order and that external actions open the intended owner project.

### Phase 18

**Project views** · `feature/project-views` · Depends on 17, 5

Expose /projects and connect the dock while preserving the homepage selection.

- **Inspect** — `src/components/projects/ProjectsView.tsx`, `src/app/projects/page.tsx`, `src/components/home/Projects.tsx`
- **Build** — Share the renderer between featured and full collections. Implement the reference grid and list switch with clear selected state. Use one column then two at md with the reference gap.
- **Verify** — Toggle both modes at narrow and wide sizes. Verify identical ordering, no duplicated projects and a sensible empty view. Reload /projects directly.

### Phase 19

**Project case studies** · `feature/project-details` · Depends on 18

Give each portfolio entry a stable, shareable detail page.

- **Inspect** — `src/app/projects/[slug]/page.tsx`, `src/lib/projects.ts`, `src/app/globals.css`
- **Build** — Render trusted local MDX with images, headings, links, stack and project status. Enable card links. Rank up to two other projects by shared technologies, excluding the current slug.
- **Verify** — Open a valid detail URL directly and from both views. Try an unknown slug, a single-project collection and long code lines. Expect a missing-page response or clean empty recommendations as appropriate.

### Phase 20

**Experience summary** · `feature/experience` · Depends on 7, 4

Present verified professional or internship history between projects and GitHub activity.

- **Inspect** — `src/components/home/Experience.tsx`, `src/config/experience.ts`, `src/types/common.ts`
- **Build** — Collect accurate roles, organisations, dates, locations and contributions. Preserve the compact timeline and expandable technology details. Omit the section if no confirmed entries exist.
- **Verify** — Check ongoing and completed roles, long organisation names and keyboard access to details. An empty history must leave no heading or gap.

### Phase 21

**Work timeline** · `feature/work-page` · Depends on 20

Provide /work for the full career history using the same records as the homepage.

- **Inspect** — `src/app/work/page.tsx`, `src/config/experience.ts`
- **Build** — Expand responsibilities and technology badges in the reference timeline. Link the homepage summary to this route and make expandable details operable by focus and tap.
- **Verify** — Compare dates and ordering across both views. Test small screens, long bullet lists, direct access and return navigation.

### Phase 22

**Résumé viewer** · `feature/resume` · Depends on 2, 5

Expose the owner’s résumé at /resume and activate its dock link.

- **Inspect** — `src/app/resume/page.tsx`, `src/config/common.ts`
- **Build** — Use Advaith’s current public PDF or approved preview URL. Match the responsive embedded frame, supply a descriptive title and a visible direct-open or download fallback. Verify file permissions before release.
- **Verify** — Open in a signed-out browser and on mobile. Test blocked embedding, download and keyboard navigation. Verify the PDF is the intended public version.

### Phase 23

**Contact form** · `feature/contact-form` · Depends on 2, 7, 10

Build /contact and point the hero and dock to it before connecting email delivery.

- **Inspect** — `src/components/common/ContactForm.tsx`, `src/validations/contact-schema.ts`, `src/app/contact/page.tsx`
- **Build** — Use React Hook Form and Zod. Reference limits are name 2–100, email up to 254, phone 10–25 characters with 10–15 digits, message 10–1000. Show labels, inline errors and a counter. Keep delivery visibly unavailable until connected.
- **Verify** — Test whitespace, invalid email, formatted phone numbers and both message boundaries. Tab through errors. Never show successful delivery for a client-only action.

### Phase 24

**Contact delivery** · `feature/contact-api` · Depends on 23

Connect a real server-side delivery path using the owner’s Resend account.

- **Inspect** — `src/app/api/contact/route.ts`, `src/validations/contact-schema.ts`, `src/components/common/ContactForm.tsx`
- **Build** — Revalidate on the server, use a verified sender and configured recipient, escape submitted content and handle throttling. The reference uses an in-memory limit of five requests per minute. Document its limitations across instances. Disable repeat submissions while pending.
- **Verify** — Use an authorised test recipient. Check valid delivery, invalid requests, missing credentials, provider failure and throttling. Retain form content on failure and show success only after acceptance.

### Phase 25

**Blog content model** · `feature/blog-content` · Depends on 16

Give writing its own MDX loader while keeping publication rules distinct from projects.

- **Inspect** — `src/lib/blog.ts`, `src/types/blog.ts`, `src/data/blog/`
- **Build** — Inspect real frontmatter, date parsing and the isPublished flag. Define titles, descriptions, tags, covers and stable slugs for original writing. Use the same publication filter across every public surface.
- **Verify** — Test a draft, two publication dates and an empty directory. Confirm drafts stay out of lists and direct public lookups.

### Phase 26

**Recent writing** · `feature/blog-cards` · Depends on 25, 4

Place recent articles after visitor insights and before personal navigation.

- **Inspect** — `src/components/home/Blog.tsx`, `src/components/blogs/BlogCard.tsx`
- **Build** — Build compact previews with cover, title, dates and descriptive copy from the shared loader. Match the reference selection count. Enable links only when their routes are live.
- **Verify** — Check long titles, missing covers and a single published post. With zero entries the section should collapse cleanly.

### Phase 27

**Blog index** · `feature/blog-list` · Depends on 26, 5

Create /blog and activate the dock destination and homepage index link.

- **Inspect** — `src/app/blog/page.tsx`, `src/components/blogs/BlogList.tsx`
- **Build** — Display all published posts in the reference order. Derive available tag filters from released content, show the active filter and provide a way back to the full list.
- **Verify** — Select several tags, clear the filter and reload. Check keyboard selection, wrapping on mobile and absence of draft-only tags.

### Phase 28

**Article reading experience** · `feature/blog-details` · Depends on 27

Render individual articles and connect all published article cards.

- **Inspect** — `src/app/blog/[slug]/page.tsx`, `src/components/blogs/RelatedBlogs.tsx`, `src/app/globals.css`
- **Build** — Render trusted MDX, owner attribution, dates, cover media, readable prose and reading progress. Provide related published posts based on shared tags. Keep wide tables and code inside their own scrollable area.
- **Verify** — Read a short and long post, inspect progress at the end and try invalid and draft slugs. Related content must exclude the current article.

### Phase 29

**Article navigation** · `feature/blog-toc` · Depends on 28

Make longer posts navigable by section.

- **Inspect** — `src/components/blogs/BlogTableOfContents.tsx`, `src/app/blog/[slug]/page.tsx`
- **Build** — Use rehype-slug and match the table of contents to rendered heading IDs. Reflect the active heading, support hash links and accommodate the fixed dock on small screens.
- **Verify** — Test repeated headings, nested headings, a shared fragment URL and an article without headings. Confirm links focus the right section and never cover the text.

### Phase 30

**RSS feed** · `feature/rss-feed` · Depends on 28

Publish a machine-readable feed from the same released article list.

- **Inspect** — `src/app/blog/feed.xml/route.ts`, `src/lib/blog.ts`
- **Build** — Build RSS using the configured site origin, absolute canonical links, XML-safe text, stable identifiers and valid publication dates. Add the feed link to the footer when it exists.
- **Verify** — Fetch /blog/feed.xml and parse it as XML. Check special characters, non-ASCII titles, date order, empty feed behaviour and draft exclusion.

### Phase 31

**GitHub contributions** · `feature/github-activity` · Depends on 7, 4

Place a responsive contribution calendar after experience using the confirmed GitHub account.

- **Inspect** — `src/components/home/Github.tsx`, `src/config/github.ts`, `src/lib/github.ts`, `src/app/api/github/route.ts`
- **Build** — Inspect the actual data source and filters. Map dates and counts to a year of activity, recalculate block sizing on resize and provide accessible text totals and themed colours.
- **Verify** — Compare a known public day with GitHub. Test resizing, zero activity, unavailable service and month boundaries. Distinguish a failed request from zero contributions.

### Phase 32

**Repository statistics** · `feature/github-repositories` · Depends on 31

Enrich calendar days with public repository creation events and stars.

- **Inspect** — `src/app/api/github/repos/route.ts`, `src/components/home/Github.tsx`
- **Build** — Fetch public repository metadata server-side, using the optional token only there. Match dates consistently, support multiple events and keep the base calendar independent of this endpoint.
- **Verify** — Inspect a day with repositories and one without. Test a rate-limited response, missing token and keyboard-accessible details. No private repository data should appear.

### Phase 33

**WakaTime activity** · `feature/wakatime` · Depends on 31

Add the coding status within the GitHub section using Advaith’s own account.

- **Inspect** — `src/components/home/WakatimeData.tsx`, `src/app/api/wakatime/route.ts`, `src/lib/stats/wakatimeStats.ts`, `src/types/wakatime.ts`
- **Build** — Use the configured timezone and freshness threshold. Show live elapsed time or the prior day’s summary. Cache requests and stop redundant timers. Keep file paths and confidential project identifiers private unless approved.
- **Verify** — Check active, idle, missing-token and rate-limited states plus midnight rollover. Confirm navigation does not leave background polling running.

### Phase 34

**Analytics providers** · `feature/analytics` · Depends on 7

Establish the data source for insights without inheriting the original author’s tracking configuration.

- **Inspect** — `src/app/layout.tsx`, `src/components/analytics/UmamiAnalytics.tsx`, `src/components/analytics/UmamiClient.tsx`, `src/proxy.ts`
- **Build** — Confirm which providers the owner wants enabled. Inspect Vercel Analytics, Speed Insights, Umami, Tag Manager and the geo proxy. Load only configured services and account for consent and development traffic.
- **Verify** — Inspect network requests on initial load and route changes. With no configuration there should be no author tracking. Verify each enabled provider records the intended event once.

### Phase 35

**Visitor insights** · `feature/visitor-insights` · Depends on 34

Insert the seven-day visitors and pageviews chart between activity and writing.

- **Inspect** — `src/components/home/InsightCard.tsx`, `src/app/api/analytics/route.ts`, `src/lib/stats/analytics.ts`
- **Build** — Normalise dates and totals on the server. Use Recharts, themed gradients, point feedback and change indicators. Include text values for keyboard and assistive technology users.
- **Verify** — Check one data point, flat values, missing days, zero previous period, denied access and narrow screens. Confirm the axes and labels agree with the response.

### Phase 36

**Visitor counter** · `feature/visitor-counter` · Depends on 34

Prepare the footer counter independently of the weekly chart.

- **Inspect** — `src/components/analytics/AnalyticsPill.tsx`, `src/app/api/analytics/total/route.ts`
- **Build** — Read the total endpoint’s metric and date range. Format the real number and use a clear accessible label. Keep provider credentials on the server. Verify the component independently until Phase 43.
- **Verify** — Compare the endpoint with the configured dashboard metric. Check zero, large values and unavailable totals. Ensure errors do not produce a fabricated count.

### Phase 37

**Bookshelf** · `feature/books` · Depends on 2, 4

Create the personal reading collection at /books.

- **Inspect** — `src/app/books/page.tsx`, `src/lib/personal.ts`
- **Build** — Collect actual titles, genres and authorised cover assets. Group by category and use the source’s two, three, four and five column progression at base, sm, md and lg.
- **Verify** — Check tall and narrow artwork, missing covers and long titles. Empty genres should leave no headings. Verify each cover has a usable text equivalent.

### Phase 38

**Movies and shows** · `feature/movies` · Depends on 2, 4

Create a compact /movies list using personal recommendations.

- **Inspect** — `src/app/movies/page.tsx`, `src/lib/personal.ts`
- **Build** — Collect confirmed titles and years. Use one column then two at sm with the reference neutral cards, rings, spacing and staggered entrances.
- **Verify** — Check wrapping, dark mode, missing year handling and keyboard reading order. No reference recommendations should ship accidentally.

### Phase 39

**Side quests** · `feature/side-quests` · Depends on 2, 4

Create the personal interests route using the reference’s chart, activity and language layouts.

- **Inspect** — `src/app/side-quests/page.tsx`
- **Build** — Collect current interests and data the owner wants public. Adapt the radar chart, progress indicators, activities and language tags only where truthful. Include units and text equivalents for chart values.
- **Verify** — Test varying label lengths, sparse data and reduced motion. Confirm no sample personal records, health details or unsupported proficiency claims remain.

### Phase 40

**Designs placeholder** · `feature/designs` · Depends on 2, 4

Preserve the reference’s /designs placeholder without inventing a gallery.

- **Inspect** — `src/app/designs/page.tsx`, `src/app/globals.css`
- **Build** — Use original introductory text, the animated italic coming-soon treatment, separator and centred empty area. Use a static readable colour for reduced motion.
- **Verify** — Check the large type fits a 320px viewport, stays legible throughout the animation and produces no dead project links.

### Phase 41

**Personal navigation** · `feature/personal-navigation` · Depends on 37, 38

Connect books and movies from the final homepage content section.

- **Inspect** — `src/components/home/Personal.tsx`, `src/components/common/NavigationCard.tsx`, `src/config/common.ts`
- **Build** — Build the shared navigation card and render two descriptive rows. Make the full target focusable with clear labels. Keep side quests and designs in the footer as configured.
- **Verify** — Follow both links on mobile and desktop and return using browser history. Confirm no empty tools or setup groups and no duplicated focus stops.

### Phase 42

**Random quote** · `feature/quote` · Depends on 4

Add a quiet shared transition from content to the footer.

- **Inspect** — `src/components/common/Quote.tsx`, `src/config/quote.ts`, `src/app/layout.tsx`
- **Build** — Use owner-written or permitted quotes with accurate attribution. Choose one without server/client hydration mismatches. Preserve handwritten accents, wrapping and the reference reveal delay.
- **Verify** — Refresh, navigate and test a very long quote, a single quote and an empty collection. Confirm no layout flash or hydration error.

### Phase 43

**Footer navigation** · `feature/footer` · Depends on 36, 40, 41, 42

Assemble the shared footer and mount the total visitor counter.

- **Inspect** — `src/components/common/Footer.tsx`, `src/config/common.ts`, `src/config/CurrentYear.tsx`
- **Build** — Group live internal pages, public social links and RSS. Add owner identity and current year, reserve space for the globe and leave sufficient bottom padding for the dock. Remove all excluded links.
- **Verify** — Follow every destination, including work, side quests, designs and RSS. Verify the final row is reachable by keyboard and visible above the dock at high zoom.

### Phase 44

**Interactive globe** · `feature/dither-globe` · Depends on 43

Reproduce the footer’s dithered globe using an independently implemented renderer and permitted geographic data.

- **Inspect** — `src/components/common/DitherGlobe.tsx`, `src/lib/ditherEarth.json`, `src/components/common/Footer.tsx`
- **Build** — Retrieve the missing JSON before modelling its shape. Verify data provenance. Inspect original sizing and rendering behaviour, respond to pixel density and pause work offscreen. Keep decoration out of the tab order.
- **Verify** — Compare both themes at normal and high pixel density. Resize repeatedly and navigate away. Confirm no leaked animation frames or broken footer if data fails.

### Phase 45

**Pixel companion** · `feature/oneko` · Depends on 14

Add the configurable pointer-following companion with original or properly licensed sprites.

- **Inspect** — `src/components/common/OnekoCat.tsx`, `src/config/Cat.ts`, `public/oneko/Oneko.js`, `public/oneko/oneko.config.json`
- **Build** — Check script and asset licensing before reuse. Implement a single instance with idle and chase states, respect the enable flag, reduced motion and touch conditions, and clean up timers.
- **Verify** — Navigate repeatedly, disable the feature and test a missing sprite. Verify only one companion appears and it never captures clicks or covers focused controls.

### Phase 46

**Referral Easter egg** · `feature/swarm` · Depends on 4

Preserve the one-time referral-triggered effect for matching utm_source values.

- **Inspect** — `src/components/common/SwarmTrigger.tsx`, `public/swarm.js`
- **Build** — Read the missing script before implementing the visual behaviour. Inspect the trigger allowlist and session marker. Load after page readiness, honour reduced motion and ensure the effect finishes and releases resources.
- **Verify** — Test a matching referral in a fresh session, repeat it, then try a normal visit and reduced motion. Only the eligible first visit should play.

### Phase 47

**Custom missing page** · `feature/not-found` · Depends on 5, 19, 28

Provide a coherent recovery path for stale links and invalid content slugs.

- **Inspect** — `src/app/not-found.tsx`
- **Build** — Use the reference layout with original explanatory copy and a working route home. Ensure project and blog loaders invoke the framework’s missing-page handling. Keep the dock accessible.
- **Verify** — Request an unknown path, unknown project and unpublished article directly. Check recovery links, metadata and the actual response status under the chosen rendering mode.

### Phase 48

**SEO and social sharing** · `feature/seo` · Depends on 19, 28, 43, 47

Give each retained public page accurate titles, descriptions and share cards.

- **Inspect** — `src/app/layout.tsx`, `src/app/page.tsx`, `src/config/meta.ts`, `src/lib/stats/seo.ts`
- **Build** — Confirm production origin and owner social profiles. Set canonical URLs, Open Graph and social images. Build structured data from real public fields and escape embedded JSON safely. Apply metadata to dynamic slugs.
- **Verify** — Inspect generated HTML for the homepage, one project and one article. Confirm absolute owner URLs, valid images, one canonical per page and no inherited brand references.

### Phase 49

**Search indexing** · `feature/search-indexing` · Depends on 48

Expose only intended public routes to search engines.

- **Inspect** — `src/app/sitemap.ts`, `src/app/robots.ts`
- **Build** — Build the sitemap from retained static routes and published content. Derive URLs from the same canonical origin. Keep drafts, removed pages, missing routes and internal handlers out of the sitemap.
- **Verify** — Parse sitemap.xml, inspect robots.txt and open representative URLs. Confirm no duplicates, localhost production URLs or unpublished slugs.

### Phase 50

**Machine-readable portfolio** · `feature/llms` · Depends on 48

Provide a concise plain-text public index at /llms.txt.

- **Inspect** — `src/app/llms.txt/route.ts`, `src/config/meta.ts`
- **Build** — Inspect the reference ordering. Generate owner-approved descriptions and links from published data. Include only public portfolio content and remove references to excluded categories.
- **Verify** — Fetch directly, confirm the text content type and check representative links. Search for draft titles, secrets, private notes and old domains.

### Phase 51

**Accessibility review** · `feature/accessibility` · Depends on 0–50

Audit the integrated experience after all retained routes are in place.

- **Inspect** — `src/app/layout.tsx`, `src/components/common/Navbar.tsx`, `src/components/common/Reveal.tsx`, `src/components/common/ContactForm.tsx`
- **Build** — Walk all routes by keyboard and with VoiceOver. Review landmarks, heading hierarchy, focus restoration, labels, contrast, feedback, chart alternatives and reduced motion. Fix issues in the owning components.
- **Verify** — Complete a project visit, article navigation and contact validation without a mouse. Test 200% zoom, both themes and reduced motion. Record resolved defects and remaining limitations.

### Phase 52

**Responsive visual review** · `feature/responsive-polish` · Depends on 51

Compare the integrated site to the reference after accessibility adjustments.

- **Inspect** — `src/app/globals.css`, `src/components/common/Container.tsx`, `src/app/page.tsx`
- **Build** — Capture matched desktop and mobile views. Compare widths, gutters, font metrics, wrapping, card alignment, dock clearance, reveal timing and footer spacing. Account explicitly for different assets and removed sections.
- **Verify** — Recheck every breakpoint and the widest content. Confirm no accidental overflow, clipped previews, empty sections or layout jumps. Document intentional visual differences.

### Phase 53

**Performance review** · `feature/performance` · Depends on 52

Measure production behaviour with the full motion and data stack enabled.

- **Inspect** — `next.config.ts`, `src/app/layout.tsx`, `src/config/font.ts`, `src/components/common/CustomCursor.tsx`
- **Build** — Profile cold load, client navigation and idle CPU. Check image sizes, font requests, animation loops, chart rendering, API caching and polling. Remove unused packages, remote origins and speculative preloads only after verifying consumers.
- **Verify** — Compare before and after on the same production build settings. Recheck slow connections and background tabs. Record measurements and regressions honestly, including any tests unavailable locally.

### Phase 54

**Production release** · `feature/deployment` · Depends on 53

Publish the verified portfolio from master to the owner’s chosen deployment target. Vercel is the planned host.

- **Inspect** — `README.md`, `package.json`, `next.config.ts`, `.env.example`
- **Build** — Confirm account, domain, production branch and permission to publish. Configure secrets privately, verify a preview, review notices and document setup and rollback. Merge the release branch and validate the resulting deployment.
- **Verify** — In a signed-out session check direct routes, media, résumé, form delivery with an authorised recipient, feeds, social metadata and integration failures. Record the production URL, commit and rollback target. Tag v1.0.0 only after success.

## Handoff log

### Updating this file

1. Check the merged phase in the tracker. Update the checkpoint at the top with the actual branch, last verified commit and next phase.
2. Append a short entry below. Include the exact failing command and sanitised error if blocked. Never record secrets.
3. When requirements change, add a decision entry and update the relevant briefs, dependencies, routes, credentials and checks. Preserve completed phase numbers. Mark cancelled work as skipped with a reason. Give future additions stable IDs.
4. Before a new session, share this file, any changes since the last entry and the relevant source files. Use `git status --short --branch`, `git log -5 --oneline` and `git diff --stat` to establish local context. Include untracked files separately where relevant.

### Decision history

| Date       | Decision                                                | Effect                                                                                        |
| ---------- | ------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| 2026-12-20 | Independent implementation with owner content           | Use reference design measurements and behaviour. Verify source before each phase.             |
| 2026-12-20 | Remove Spotify, sponsors, testimonials, tools and setup | Removed original phases 25, 35, 39–41, 46 and 54–59. Retained 55 phases and eight milestones. |
| 2026-12-20 | Scope approved for now                                  | Phase 0 is next. Implementation awaits a separate request.                                    |

### Copy for each session

```text
Date and phase
Status (planned / in progress / blocked / verified / merged / skipped)
Branch and base commit
Last verified commit or PR
Files changed
Owner decisions and content still needed
Checks run and results
Visual differences accepted
Open issue and reproduction steps
Next action
Milestone tag and deployment URL if applicable
```

### Phase 54 · Release pending

Phase 53 merged at `996235d`. Advaith will configure and publish the site personally. The local production build passed 37 signed-out GET checks with a test origin. Provider credentials and real email delivery were not tested. Record the deployed SHA, public URL, rollback target and inbox result after validation. Keep Phase 54 open until verified.
