# Handoff

Last updated: 30 December 2026. Update this file whenever you finish a piece of work.

## Current state

- The full story, hero to footer, is live on `main`.
- Content matches the owner's 2027 resume.
- Lint and build pass.
- Checked in a desktop browser at simulated phone, tablet, laptop and large-screen sizes, plus calm mode.

## Not verified

- Scrolling on a real phone.
- Safari and Firefox.
- A real message through the contact form.

## Open items (need the owner)

- **GitHub link.** `SOCIALS` in `content.js` points to `github.com/kaustubhshinde`, while this repository is under `kaustubh1214`. Confirm which is right.
- **Custom domain.** Wanted, not connected yet. It is added in Vercel under the project's Domains page, plus DNS records where the domain is registered.

## Known quirks

- **Branch.** The story was built on `scroll-story` and pushed to `main`. Start new work from `main`.
- **First load on a slow computer** can pause for a moment while the browser prepares graphics. It also happened before the lower scenes were added. Measure on a production build (`npm run build`, then `npm run preview`), not the dev server, and compare with the live site before blaming a change.
- **`public/KashFlow.apk` is about 33 MB** (version 0.2.0, app id `app.kashflow`). It is a real download linked from the KashFlow project. Do not delete it without asking. To update it, replace the file and keep the name. GitHub refuses files over 100 MB.
- **`public/resume.pdf` is the website's own copy.** The owner's master file is kept elsewhere and may differ. Ask for the latest one before replacing it.
- **Leftovers, not used by the page:** `public/kaustubh2.jpg`, `public/vite.svg`, `src/assets/react.svg`, and the `react-icons` and Tailwind packages. Harmless; ask before removing.
- **On refresh the page goes to the top** and clears any `#section` from the address. This is on purpose, in `App.jsx`. It also means a shared link such as `/#projects` opens at the top.

## Common tasks

**Add a project.** Add an entry to `PROJECTS` in `content.js`. Add `ai: true` if it is an AI project. Counts update by themselves. Optional fields: `url`, `download`, `cta`.

**Add a skill.** Add it to a group in `SKILL_CATEGORIES`. The network redraws itself. The grid is three columns, so add a whole new group with care and check the layout.

**Change the job.** Edit `EXPERIENCE` and `RESPONSIBILITIES`. The responsibility titles are also the words that fly past in the tunnel, so keep them to two or three words.

**Add education.** Newest first in `EDUCATION`. Version tags (`HEAD → v4`, `v3` ...) follow the order.

**Change the photo.** Read "The photo" in [STORY-MODE.md](STORY-MODE.md) first. The camera flies into the cup in that exact photo.

**Publish.** Lint, build, commit, then push to `main` once the owner has asked for it. Vercel deploys by itself; open the live site and confirm the change is there.
