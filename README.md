# GOATED PORTFOLIO

<div align="center">

[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-20232a?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![pnpm](https://img.shields.io/badge/pnpm-11-333333?style=for-the-badge&logo=pnpm&logoColor=F69220)](https://pnpm.io/)
[![Vercel](https://img.shields.io/badge/Vercel-Deployed-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://advaithrpaiportfolio.vercel.app/)

**A personal portfolio built around software engineering, full-stack development, applied AI, and the things I enjoy outside of technology.**

[![Advaith R Pai - Software Engineer](public/meta/og-img.png)](https://advaithrpaiportfolio.vercel.app/)

[Live Portfolio](https://advaithrpaiportfolio.vercel.app/) · [Projects](https://advaithrpaiportfolio.vercel.app/projects) · [Blog](https://advaithrpaiportfolio.vercel.app/blog) · [Resume](https://advaithrpaiportfolio.vercel.app/resume) · [Contact](https://advaithrpaiportfolio.vercel.app/contact)

[Features](#key-features) · [Tech Stack](#technology-stack) · [Architecture](#architecture) · [Getting Started](#getting-started) · [Deployment](#deployment)

</div>

---

## What is GOATED PORTFOLIO?

This is my personal corner of the internet. I'm **Advaith R Pai**, a software engineer interested in building thoughtful web applications, exploring machine learning, and understanding the engineering decisions behind the products we use.

The portfolio is both a collection of my work and an engineering project in its own right. Instead of stopping at a static landing page, I built a content-driven site with project case studies, technical writing, professional experience, live developer activity, a contact system, and privacy-conscious traffic reporting.

The interface uses a restrained visual system, expressive typography, handwritten navigation cues, and subtle interaction details. The technical foundation keeps content, presentation, and external service integrations separate so that updating a project or publishing an article does not require redesigning the site.

---

## Key Features

### Portfolio & Projects

- **Personal introduction** - animated banner, profile image, rotating professional roles, availability, social links, and resume access.
- **Project showcase** - featured projects on the homepage, grid and list views, and a dedicated page for every published project.
- **Technical case studies** - MDX project write-ups with technology badges, architecture diagrams, project information, and repository or live-demo links when configured.
- **Professional experience** - work and internship history, descriptions, and technology stacks.
- **Handwritten navigation** - clickable annotations for projects, blogs, and contact, with responsive visibility and reduced-motion considerations.

### Writing & Personal Interests

- **MDX-powered blog** - articles with publication metadata, tags, optional cover images, reading progress, and an RSS feed.
- **Resume** - a dedicated resume page with a downloadable PDF.
- **Personal collections** - books, films, and additional routes for personal interests and design experiments. Routes without published content display an appropriate empty or placeholder state.

### Live Developer Activity

- **GitHub contribution heatmap** - yearly contribution activity, contribution statistics, and repository markers.
- **WakaTime integration** - coding activity and a recent-activity indicator when the service is configured.
- **Traffic insights** - a seven-day chart with pageviews, visitor counts, and comparison against the previous seven days.
- **Cumulative visits** - a footer counter backed by PostHog document-entry events and persisted daily counts. Returning visits can contribute to the total; it is not a lifetime count of unique individuals.

### Contact & Privacy-Conscious Analytics

- **Contact form** - validated enquiries delivered through Resend, with a shared Redis-backed rate limiter in production.
- **Cookieless PostHog** - explicit pageview and interaction events without persistent person profiles or session recordings.
- **Interaction measurements** - project and resume actions, navigation, scroll milestones, grouped clicks, contact lifecycle events, and preference changes.
- **Optional Vercel instrumentation** - Web Analytics and Speed Insights, independently enabled.
- **Privacy preferences** - measurement respects Global Privacy Control and Do Not Track. PostHog event properties are allowlisted, and contact form values are not included in tracking events.

### Interface & Discoverability

- Light and dark themes, responsive layouts, a fixed navigation dock, a custom cursor, and optional interaction sounds.
- Keyboard-accessible navigation and controls, visible focus states, and reduced-motion support.
- Optimized images, lazy-loaded chart code, and visibility-aware globe rendering.
- Canonical metadata, Open Graph previews, structured data, sitemap, robots directives, RSS, and a machine-readable portfolio index at `/llms.txt`.

---

## Technology Stack

### Frontend

| Technology                        | Purpose                                                         |
| --------------------------------- | --------------------------------------------------------------- |
| Next.js 16                        | App Router, server rendering, static generation, route handlers |
| React 19                          | Component-based UI and client interactivity                     |
| TypeScript 5                      | Type-safe components, configuration, and service contracts      |
| Tailwind CSS 4                    | Responsive layout, design tokens, and theming                   |
| Base UI / shadcn-style components | Accessible UI primitives and reusable controls                  |
| Motion                            | Component animation and interaction transitions                 |
| Lucide                            | Interface icons                                                 |
| Recharts                          | Traffic insights and personal statistics visualizations         |
| React Activity Calendar           | GitHub contribution visualization                               |
| next-themes                       | Light and dark theme management                                 |
| Archivo, Instrument Serif, Caveat | Sans-serif, editorial serif, and handwritten typography         |

### Content, Backend & Infrastructure

| Technology                     | Purpose                                                       |
| ------------------------------ | ------------------------------------------------------------- |
| MDX / next-mdx-remote          | File-based project case studies and articles                  |
| gray-matter                    | YAML frontmatter parsing                                      |
| Zod                            | Input, configuration, and API response validation             |
| React Hook Form                | Client-side contact form handling                             |
| Resend                         | Transactional email for contact enquiries                     |
| Upstash Redis                  | Shared contact rate limiting and cumulative visit persistence |
| GitHub API / contribution data | Public repository and contribution activity                   |
| WakaTime API                   | Coding activity statistics                                    |
| PostHog                        | Cookieless event collection and server-side traffic reporting |
| Vercel                         | Deployment, optional Web Analytics and Speed Insights         |

### Developer Tooling

| Technology         | Purpose                                       |
| ------------------ | --------------------------------------------- |
| pnpm 11            | Dependency management                         |
| ESLint             | Static code analysis                          |
| Prettier           | Consistent source formatting                  |
| Husky / Commitlint | Git hooks and Conventional Commit enforcement |

---

## Project Structure

```text
GOATED-PORTFOLIO/
├── public/
│   ├── assets/                 # Profile, banner, icons, sounds and other media
│   ├── blog/                   # Article covers and illustrations
│   ├── books/                  # Book covers
│   ├── meta/                   # Social sharing image
│   ├── movies/                 # Film and television artwork
│   ├── projects/               # Project previews and architecture diagrams
│   └── resume.pdf              # Downloadable resume
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── api/                # Contact, GitHub, WakaTime and analytics routes
│   │   ├── blog/               # Blog listing, article pages and RSS
│   │   ├── projects/           # Projects listing and detail pages
│   │   ├── books/              # Reading collection
│   │   ├── movies/             # Film collection
│   │   ├── designs/            # Design experiments
│   │   ├── side-quests/        # Personal interests
│   │   ├── work/               # Experience page
│   │   ├── resume/             # Resume page
│   │   ├── contact/            # Contact page
│   │   ├── llms.txt/           # Machine-readable portfolio index
│   │   ├── globals.css         # Global styles and theme tokens
│   │   ├── layout.tsx          # Shared application layout
│   │   ├── page.tsx            # Homepage
│   │   ├── robots.ts           # Crawler directives
│   │   └── sitemap.ts          # Published routes
│   ├── components/
│   │   ├── analytics/          # Event tracking and visitor counter
│   │   ├── blogs/              # Article cards, list and reading UI
│   │   ├── common/             # Shared layout, navigation and interactions
│   │   ├── home/               # Homepage sections
│   │   ├── projects/           # Project cards, views and detail UI
│   │   └── ui/                 # Reusable UI primitives
│   ├── config/                 # Profile, experience, fonts, skills and metadata
│   ├── context/                # Shared client state
│   ├── data/
│   │   ├── blog/               # MDX articles
│   │   └── projects/           # MDX project case studies
│   ├── lib/
│   │   ├── stats/              # Analytics, coding activity and SEO helpers
│   │   └── ...                 # Content loaders, contact service and utilities
│   ├── providers/              # Application-level providers
│   ├── types/                  # Shared TypeScript types
│   └── validations/            # Input schemas
├── .env.example                # Environment variable template
├── .husky/                     # Git hooks
├── next.config.ts
├── package.json
├── pnpm-lock.yaml
└── README.md
```

---

## Architecture

The application uses server components and local content loaders for public pages, and client components only where browser interaction is needed. External service credentials remain on the server, except for the intentionally public PostHog ingestion token.

```mermaid
flowchart TD
    V["Visitor"] --> UI["Next.js App Router"]
    UI --> S["Server components"]
    UI --> C["Client components"]
    S --> L["MDX loaders and typed configuration"]
    L --> D["Local content and public media"]
    S --> M["SEO, RSS and sitemap"]
    C --> A["Next.js API route handlers"]
    A --> G["GitHub and WakaTime"]
    A --> R["Resend"]
    A --> U["Upstash Redis"]
    A --> Q["PostHog query API / Vercel reporting"]
    C --> P["Cookieless PostHog events"]
    C --> W["Optional Vercel analytics and Speed Insights"]
```

### Content Pipeline

The project and blog loaders read MDX files from the repository, parse frontmatter, validate publication metadata, and expose published entries to the listing and detail pages. Unpublished entries are excluded from public listings.

Project media paths are validated against local assets, and project links are checked before they are published. This keeps incomplete or invalid project records from silently becoming inconsistent public pages.

### Contact Pipeline

```text
Contact form
    -> JSON request to /api/contact
    -> configuration and rate-limit checks
    -> bounded request parsing and schema validation
    -> Resend email delivery
    -> success or failure response
```

Production rate limiting uses a shared Redis rolling window of five requests per client IP per minute. Missing or invalid mail or rate-limit configuration disables delivery instead of bypassing the limiter.

### Analytics Pipeline

- The browser sends explicitly selected events to PostHog when production tracking is enabled.
- Server-side HogQL queries aggregate pageviews and daily visitors across UTC dates.
- The weekly report compares seven calendar days with the preceding seven days.
- The all-time counter counts `document_entered` events, rather than internal navigation pageviews. Redis atomically retains the highest observed daily counts so repeated queries do not double-count the same snapshot.
- PostHog reports are cached for one hour; the public counter is based on recorded events, not real-time unique-person identification.
- When either PostHog reporting credential is absent, the reporting layer can use the existing Vercel fallback if its credentials are configured.

Historical counts depend on recorded events and previously persisted Redis data. Cookieless visitor identifiers can change between days.

### API Routes

| Route                  | Method | Purpose                                            |
| ---------------------- | ------ | -------------------------------------------------- |
| `/api/contact`         | POST   | Validated contact email delivery                   |
| `/api/github`          | GET    | Contribution activity                              |
| `/api/github/repos`    | GET    | Public repository data                             |
| `/api/wakatime`        | GET    | Coding activity snapshot                           |
| `/api/analytics`       | GET    | Weekly traffic report                              |
| `/api/analytics/total` | GET    | Cumulative recorded visits or Vercel visitor count |
| `/blog/feed.xml`       | GET    | RSS feed                                           |
| `/llms.txt`            | GET    | Machine-readable public portfolio index            |

---

## Getting Started

### Prerequisites

- Node.js 24 (the development runtime used for this project)
- pnpm 11.25.0
- Git

Service accounts and credentials are only needed for the integrations you intend to enable. The main portfolio, projects, blog, and static assets can be developed locally without configuring every external provider.

### 1. Clone the repository

```bash
git clone https://github.com/aridepai17/GOATED-PORTFOLIO.git
cd GOATED-PORTFOLIO
git switch master
```

### 2. Install dependencies

```bash
pnpm install --frozen-lockfile
```

### 3. Configure the environment

```bash
cp .env.example .env.local
```

Use the tracked `.env.example` as the authoritative template. The following shows the configuration groups; all credential values are deliberately blank.

```dotenv
SITE_URL=http://localhost:3000

# Contact delivery (server only)
RESEND_API_KEY=
RESEND_FROM_EMAIL=
CONTACT_EMAIL=

# Shared production rate limiting and visit-count storage
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
CONTACT_TRUSTED_IP_HEADER=

# Developer activity
GITHUB_TOKEN=
WAKATIME_OAUTH_TOKEN=
WAKATIME_TIMEZONE=Asia/Kolkata
WAKATIME_ONLINE_THRESHOLD_SECONDS=180

# Optional Vercel measurement and reports
ENABLE_WEB_ANALYTICS=false
ENABLE_SPEED_INSIGHTS=false
VERCEL_TOKEN=
VERCEL_PROJECT_ID=
VERCEL_TEAM_ID=

# Optional PostHog measurement
ENABLE_POSTHOG=false
NEXT_PUBLIC_POSTHOG_KEY=
NEXT_PUBLIC_POSTHOG_HOST=https://eu.i.posthog.com

# Server-side PostHog reports
POSTHOG_PROJECT_ID=
POSTHOG_QUERY_KEY=
```

| Integration       | Configuration notes                                                                                                                                             |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Site origin       | Use localhost for development and the public HTTPS origin for production.                                                                                       |
| Resend            | Use an authorized sender address and the intended contact inbox.                                                                                                |
| Upstash           | Required for production contact delivery and PostHog cumulative visit storage.                                                                                  |
| Trusted IP header | Vercel uses its platform-provided forwarded IP header. On other hosts, configure a trusted proxy that overwrites the selected single-IP header.                 |
| GitHub            | Optional token for repository requests. Change the profile in `src/config/github.ts`.                                                                           |
| WakaTime          | OAuth token for coding activity; the timezone and online threshold are configurable.                                                                            |
| PostHog ingestion | Use the project token and the matching EU or US ingestion host; enable cookieless tracking in the PostHog project.                                              |
| PostHog reporting | Use the matching project ID and server-only query credentials.                                                                                                  |
| Vercel            | Enable analytics and Speed Insights in the project dashboard if used. Reporting fallback requires a token and project ID; team ID is optional where applicable. |

**Never commit real API keys, private tokens or `.env.local`.** Only the PostHog project ingestion token and host are intended to be exposed to the browser.

### 4. Start development

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

### Available Scripts

| Command                  | Purpose                                  |
| ------------------------ | ---------------------------------------- |
| `pnpm dev`               | Run the development server               |
| `pnpm build`             | Build the production application         |
| `pnpm start`             | Serve the production build               |
| `pnpm lint`              | Run ESLint                               |
| `pnpm format`            | Format source files with Prettier        |
| `pnpm format:check`      | Check formatting without modifying files |
| `pnpm exec tsc --noEmit` | Run standalone TypeScript checking       |

---

## Managing Portfolio Content

The portfolio deliberately separates editable information from UI implementation.

| Content                                                 | Location                                               |
| ------------------------------------------------------- | ------------------------------------------------------ |
| Name, bio, professional roles, contact and social links | `src/config/hero.ts`                                   |
| Professional experience                                 | `src/config/experience.ts`                             |
| Skills and technology badges                            | `src/config/skills.tsx`, `src/config/technologies.tsx` |
| GitHub profile                                          | `src/config/github.ts`                                 |
| Navigation and personal links                           | `src/config/common.ts`                                 |
| Projects                                                | `src/data/projects/*.mdx`                              |
| Homepage featured project selection                     | `src/components/home/Projects.tsx`                     |
| Blog articles                                           | `src/data/blog/*.mdx`                                  |
| Books and films                                         | `src/lib/personal.ts`                                  |
| Resume                                                  | `public/resume.pdf`                                    |
| Media and social previews                               | `public/`                                              |

### Publishing a Project

1. Add a lowercase kebab-case MDX filename in `src/data/projects/`.
2. Follow an existing project file for the required frontmatter, including title, description, status, technology stack, image and date.
3. Put the preview image and any diagrams in `public/projects/`.
4. Write the case study in the MDX body. Include only valid repository and demo URLs when they are available.
5. Set `isPublished: true` once the entry is ready.
6. Run the production build to validate the published content and generated routes.

### Publishing an Article

1. Add an MDX file in `src/data/blog/` using an existing article as the frontmatter example.
2. Set the title, description, date, tags, and optional cover image.
3. Write the article body and place referenced assets under `public/blog/`.
4. Set `isPublished: true` to include the post in the public blog, RSS feed, and sitemap.

---

## Deployment

The portfolio is deployed on Vercel, with `master` as its production branch.

**Live:** [advaithrpaiportfolio.vercel.app](https://advaithrpaiportfolio.vercel.app/)

For a fresh deployment:

1. Import the GitHub repository into Vercel and select Next.js.
2. Set the production branch to `master` and use the project's Node and pnpm configuration.
3. Set `SITE_URL` to the public HTTPS origin.
4. Configure the environment variables for the services you intend to use. Enable tracking flags in Vercel's Production environment, not merely in `.env.example`.
5. Enable the corresponding provider integrations in their dashboards and deploy.
6. Verify the deployed homepage, project and article routes, resume, contact delivery, metadata, and optional analytics endpoints.

PostHog ingestion and optional Vercel browser measurement are production-gated. Preview deployments should not collect production traffic. Use server-only reporting credentials carefully, and avoid exposing production secrets to untrusted previews.

---

## Development Workflow

The project was built incrementally using feature branches, Conventional Commits, and pull-request review.

```bash
git switch master
git pull --ff-only origin master
git switch -c feature/your-feature

pnpm lint
pnpm format:check
pnpm exec tsc --noEmit
pnpm build
```

Keep changes small, leave `master` working, verify responsive and keyboard behavior, and review any new dependencies or third-party data collection before merging.

---

## Credits & Attribution

- **Design reference:** [igmoni/devfolio-v2](https://github.com/igmoni/devfolio-v2).
- Built with Next.js, React, TypeScript, Tailwind CSS, and the other open-source libraries listed above.
- Third-party libraries, artwork, icons, and fonts retain their respective rights and license terms.

This repository is a personal portfolio. The availability of its source does not by itself grant permission to reuse personal content, photographs, resume material, or third-party assets.

---

<div align="center">

**Built by Advaith R Pai.**

[Portfolio](https://advaithrpaiportfolio.vercel.app/) · [GitHub](https://github.com/aridepai17) · [LinkedIn](https://www.linkedin.com/in/advaithrpai/) · [Contact](https://advaithrpaiportfolio.vercel.app/contact)

</div>
