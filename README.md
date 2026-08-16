# Gurvinder Singh — Portfolio

A modern, responsive personal portfolio built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion**. Exports to a fully static site and deploys to GitHub Pages.

> Adapted from the portfolio template by [thewittystranger](https://github.com/thewittystranger/portfolio-website).

---

## Features

- **Dashboard layout** — navigation cards on the left switch the detail panel in the centre (desktop).
- **Responsive navigation** — a sticky, horizontally scrollable pill bar on mobile and tablet.
- **Dark / light theme toggle** — defaults to dark with emerald accents.
- **Single source of content** — everything on the site comes from [`lib/content.ts`](lib/content.ts).
- **Graceful optionals** — no photo shows your initials; no phone or resume simply hides those elements.
- **Smooth animations** — section transitions and staggered entrances via Framer Motion.
- **Static export** — builds to `dist/` for CDN-friendly hosting.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Animation | Framer Motion |
| Icons | Lucide React + custom SVG icons |
| Fonts | Geist (via `next/font`) |
| Hosting | GitHub Pages (GitHub Actions) |

---

## Getting Started

Requires Node.js 20+.

```bash
npm install
```

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The page hot-reloads as you edit.

```bash
npm run build
```

The static site is exported to `dist/` (git-ignored; CI rebuilds it on every push).

---

## Making it yours

Almost everything lives in one file — **[`lib/content.ts`](lib/content.ts)**. Search it for `TODO` and replace each placeholder:

| What | Where |
| --- | --- |
| Name, role, location, email, social links | `profile` |
| Header logo text | `profile.shortName` |
| Bio paragraphs and the four metric cards | `summary` |
| Jobs, work projects, tech, outcomes | `experiences` |
| Side projects, with live + repo links | `projects` |
| Skill groups (each picks an icon by name) | `skills` |
| Degree and achievements | `education`, `achievements` |
| "Beyond the Code" cards | `hobbies` |
| Sidebar card subtitles | `sectionCopy` |

Optional assets — drop the file in `public/` and reference it by filename:

- **Photo:** set `profile.headshot` (e.g. `"headshot.png"`). Leave `""` to show your initials instead.
- **Resume:** set `profile.resume` (e.g. `"Gurvinder_Singh_Resume.pdf"`). Leave `""` to hide the download button.
- **Phone:** leave `profile.phone` as `""` to hide it from the About and Contact sections.
- **LeetCode:** leave `profile.leetcode` as `""` to drop it from the quick links and Contact list.
- **Grade:** leave `education.grade` as `""` to hide the grade pill.

Colors and theme tokens live in [`app/globals.css`](app/globals.css).

---

## Deployment

### 1. Create the repo and push

```bash
git remote add origin https://github.com/<your-username>/<your-repo>.git
```

```bash
git push -u origin main
```

### 2. Enable GitHub Pages

Repository → **Settings → Pages** → under **Build and deployment**, set **Source: GitHub Actions**.

### 3. Done

[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) runs on every push to `main` and on manual dispatch. It installs, builds, and publishes `dist/`.

The workflow sets `NEXT_PUBLIC_BASE_PATH` to `/<repo-name>` automatically, so the site works at `https://<your-username>.github.io/<your-repo>/` with no config edits.

**Using a custom domain or a `<username>.github.io` repo?** Set `NEXT_PUBLIC_BASE_PATH` to an empty string in the workflow's build step so the site builds for the domain root.

---

## License

Personal project, open for reference. Fork and adapt it freely.
