# Agent guide

Kaustubh Shinde's portfolio: a one-page React site told as a scroll-driven story.
Read this file first, then the one you need:

| File | Read it when |
| --- | --- |
| [docs/STORY-MODE.md](docs/STORY-MODE.md) | **Before any change to design, layout, animation or CSS.** The story, the UI/UX rules and how each scene works |
| [docs/CONTEXT.md](docs/CONTEXT.md) | You need the background: who it is for, how the code is organised, what was decided and why |
| [docs/HANDOFF.md](docs/HANDOFF.md) | You are picking up the work: current state, open items, known quirks |

## Commands

```
npm install
npm run dev       # local site
npm run lint      # must finish with 0 errors
npm run build     # must pass before any push
npm run preview   # serve the production build
```

There is no test suite. The checks are lint, build, and looking at the site as listed below.

## Rules from the owner

1. **Keep the existing style.** Same fonts, type sizes, buttons, spacing and paper look. Change how things move, not what the brand looks like, unless asked.
2. **The scroll story runs the whole page, hero to footer.** No section may fall back to plain text that only fades in. A new section needs its own scene and its own colours.
3. **The theme below the harbour is IT and AI**: networks, code, terminals, Git, data.
4. **For a big visual change, propose a plan first** and wait for a "go". Small fixes can just be done.
5. **A push to `main` goes live** (Vercel deploys it automatically). Push there only when the owner asks. Other branches only get a preview.
6. **Never invent facts.** Projects, jobs, numbers and dates come from the owner or their resume. Do not name clients that are not already named on the site; ask first.
7. **This repository is public.** No secrets, private notes or client details in code, docs or commit messages.
8. **Explain things to the owner in plain language**, and say honestly what was and was not checked.

## Where to change things

| To change | Edit |
| --- | --- |
| Skills, projects, job, education, links, contact details, menu | `src/data/content.js` |
| Hero and About wording | `src/components/Hero.jsx`, `src/components/About.jsx` |
| Page title and search/share text | `index.html` |
| Resume download | replace `public/resume.pdf`, keep the name |
| Colours, fonts, base layout | `src/index.css` |
| Anything that belongs to the story | `src/story/` |

The project count, the AI count and "N projects found" on the laptop are calculated from `content.js`. Do not type them in by hand.

## Technical rules that are easy to break

- **Scenes are pure functions of scroll position.** The same scroll position must always draw the same picture, forwards and backwards. No "play once" timelines for camera moves.
- **Do not put scroll values in React state.** Scenes write styles and attributes straight to the DOM.
- **Calm mode must keep working.** With reduced motion on, or a window under 560px tall, the page is an ordinary still page with all the content. Every scene needs `calm ? plain : animated`.
- **Do not set `overflow: hidden` on `.page`** or any parent of a pinned scene. It stops pinning. `.page` uses `overflow-x: clip` on purpose.
- **`id`, `data-index` and `data-tone` are wired to the menu, the side rail and the menu colours.** See the table in STORY-MODE.md before moving them.
- **`<CupScene>` appears twice on the page**, so its SVG ids use the `ns` prop. Never hard-code an id inside it.
- **Tailwind is installed but not used.** Styling is plain CSS with BEM-like class names. Do not mix in utility classes.

## Before you say it is done

- `npm run lint` and `npm run build` pass, and the browser console has no errors.
- Scrolled slowly down **and back up** through every scene you touched.
- Looked at 375×667, 375×812, 768×1024, 1024×768, 1366×768 and 1920×1080: nothing overlaps, no sideways scroll.
- Every menu link lands on its heading, and the menu text is readable on each section's colour.
- Calm mode shows all the content.
- The contact form fields can be clicked and typed in. Do not send test messages without asking.
- Updated these docs if you changed how something works.
