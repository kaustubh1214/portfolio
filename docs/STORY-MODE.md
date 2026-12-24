# Story mode: UI, UX and motion guide

Read this before changing anything the visitor sees.

## The idea: "One Cup"

The page is one continuous camera move. It starts on a paper coffee cup, falls into the coffee, flies into the picture printed on the cup, sinks under its water into a world of code and AI, and finally pulls back out to show that all of it was inside the same cup.

Every section change must be a **journey through something** (into a cup, through a picture, into a screen), never a cut and never only a fade.

The owner's original wish list, still the reference for new ideas:

- objects such as a cup zoom towards you; doors and lids open
- something lying flat stands up as you scroll, like a book. The laptop does this now
- zoom into an image, it becomes a drawing, and the next scene is inside the drawing
- a feeling of falling through scenes, almost a hallucination
- each section in its own colours
- the original fonts and styling kept as they are

## The journey

| # | Section | What the visitor sees | Look | How it leads on |
| --- | --- | --- | --- | --- |
| 1 | Hero | Name and intro beside a steaming cup | Cream paper | The name parts, the cup tips forward, the coffee fills the screen |
| 2 | About | Inside the coffee: a slow crema spiral, words, and a photo that spins up | Dark coffee, cream text | The camera flies into the cup held in the photo |
| 3 | Harbour | The drawing on that cup becomes the whole screen: palms, arches, boats | Peach sky, teal sea | You sink below the water |
| 4 | Skills | A neural network. Each skill's underline is a wire that lights up, with signals jumping between groups and bits rising | Teal to deep navy | The water darkens |
| 5 | Projects | A closed laptop lies flat, opens, and you go into its screen. It types "open selected-work". Project rows stand up from lying flat, and titles resolve out of code characters | Dark green terminal | The screen fades to black |
| 6 | Experience | A tunnel of code. The four responsibilities rush past, then the tunnel calms behind the details | Near-black, rust glow | Black warms to plum |
| 7 | Education | Commit history. A branch line draws itself from one degree to the next, with tags `HEAD → v4` to `v1` | Plum | Plum darkens to coffee |
| 8 | Contact | You rise out of the coffee and the hero's cup is there again, being refilled with 1s and 0s | Back to cream paper | Footer: "Refill? Back to top" |

From Skills to Education, a small **signal** (a falling line of 1s and 0s with a glowing head) runs down the left edge and ties the scenes together.

## Visual style: do not change without being asked

**Fonts** (loaded in `index.html`)

| Token | Font | Used for |
| --- | --- | --- |
| `--serif` | Instrument Serif, often italic | Headings, names, big words in scenes |
| `--sans` | Inter | Body, labels, buttons, code characters in the canvases |
| `--hand` | Caveat | Small handwritten notes only |

No monospace font, even in the code scenes. That is on purpose: it keeps the page one family.

**Base colours:** paper `#f7f5f1`, ink `#18171c`, accent rust `#b5482e`.

**Scene colours**

| Scene | Background | Text | Accent |
| --- | --- | --- | --- |
| Coffee (About) | `#2a1810` | `#f8ecdb` | `#ea9468` |
| Deep (Skills) | `#1f6f6d` → `#0f4a50` → `#08242e` | `#f3efe6` | `#f2a27c`, wires `#9fe0d0` |
| Screen (Projects) | `#10241d` → `#0e0d11` | `#f3efe6` | `#f2a27c` |
| Ink (Experience) | `#0e0d11` | `#f3efe6` | `#f2a27c` |
| Plum (Education) | `#0e0d11` → `#2d1628` → `#2a1810` | `#f3efe6` | `#f0a693` |

**Each background starts on the colour the one before it ended with.** Change one and you must change its neighbour. Between Skills and Projects, the laptop's own backdrop does the blending (`.laptop-intro .pin`, driven by `--lit`).

Dark sections do not restyle components one by one. The `.tone` class in `story.css` redefines the same variables (`--ink`, `--ink-70`, `--rule`, `--accent` ...) and the normal section CSS picks them up. Use those variables in new CSS and it will work on every background.

**Details that belong to the brand:** numbered eyebrows ("03 — Capabilities"), thin rules, pill buttons, the rust circle around the surname, tape on the photo, tilted stamps, short handwritten notes.

## UX rules

1. **Reading comes first.** Text holds still while it is being read. Move the background, dim it behind long text, and keep strong contrast.
2. **The visitor drives.** Nothing plays by itself except small ambient motion (steam, palms, bits, signals). Never take over scrolling.
3. **Same position, same picture.** Scrolling back up plays the scene exactly in reverse.
4. **Zoom in equal steps.** Use `zoom()` from `math.js`, not `lerp()`, for scale. Linear scaling feels like it brakes.
5. **Every pinned scene must earn its length.** If nothing is happening on screen, shorten the pin.
6. **Real text stays real text.** Decorative copies are `aria-hidden`; content is still in the page for screen readers and search.
7. **Forms and long lists scroll normally.** Only pictures get pinned.
8. **Phones get the same story, simpler.** Same scenes, less crowding, no sideways scroll, nothing under a thumb by accident.
9. **Calm mode is a real version**, not a broken one. All content, no scenes.

## How it works

### Two engines

**1. Opening (`OpeningStory.jsx`)** handles Hero, About and the harbour on one pinned stage. `measure()` sets the scroll marks, in screen heights (`H`):

| Mark | Position | What happens up to it |
| --- | --- | --- |
| `dive` | `1.7 H` | The cup tips and the coffee fills the screen |
| `emerge` | `+ 0.9 H` | Photo and About text arrive |
| `hold` | `+ 0.7 H`, plus extra if the text is taller than the screen | Reading time |
| `fly` | `+ 2.1 H` | Into the photo, the cup, then the harbour |
| `end` | `+ 0.35 H` | Rest on the harbour |

**2. Scenes (`scenes.js` with `useScrollScene`)** handle everything below. Each scene is a function that receives its section element and returns any of:

```js
export function myScene(root) {
  return {
    measure(box) {},          // sizes and positions, after layout changes
    draw(local, box) {},      // on scroll: camera moves, reveals
    frame(t, local, box) {},  // each frame while on screen: canvas only
  }
}
```

`local` is how far the page has scrolled past the top of the section, in pixels. `box` is `{ W, H, top, height }`. Usage in a component:

```jsx
const calm = useCalmMode()
const sceneRef = useScrollScene(myScene, !calm)
```

Keep the scene function outside the component. If it is created on every render, the scene restarts every time.

| Scene | Section | Pinned part |
| --- | --- | --- |
| `networkScene` | Skills | None. A sticky canvas behind normal content |
| `laptopScene` | Projects | `.laptop-intro` |
| `tunnelScene` | Experience | `.tunnel` |
| `historyScene` | Education | None |
| `refillScene` | Contact | `.finale__stage` |

**Pin lengths live in two places.** The CSS height is always the pinned scroll plus one screen, so change both together. Each CSS height is written twice, in `vh` for older browsers and then in `lvh`; edit both lines:

| Constant in `scenes.js` | CSS in `story.css` |
| --- | --- |
| `LAPTOP_PIN = 1.7` | `.laptop-intro` 270lvh |
| `TUNNEL_PIN = 2.3` | `.tunnel` 330lvh |
| `PULL_BACK = 1.3` | `.finale__stage` 330lvh: 1.3 to pull back, 1 while the contact text arrives beside the cup |

### Section wiring

| Section | `id` (menu target) | `data-index` (side rail) | `data-tone` (menu colour) |
| --- | --- | --- | --- |
| Hero | `hero` | 0 | set by `OpeningStory` |
| About | `about` | 1 | set by `OpeningStory` |
| Skills | `skills` | 2 | `deep` |
| Projects | `projects` | 3 | `screen` |
| Experience | `experience` | 4 | `ink` |
| Education | `education` | 5 | `plum` |
| Contact | `contact` | 6 | `paper` |

- In Projects, Experience and Contact the `id` sits on the inner block, **after** the pinned intro, so menu links skip the show and land on the heading.
- Labels for `data-index` are `SECTION_LABELS` in `content.js`, in the same order.
- `:root[data-scene]` colours the menu and rail. `OpeningStory` sets it down to the top of Skills, then `Signal` takes over from `data-tone`. **They swap at 44px from the top of the screen.** That number is in both files and must match, or the menu keeps the wrong colours.

### The cup

`cupPose.js` draws the cup from any camera angle. `phi` is the pitch: `PHI_REST` is the front view, `Math.PI / 2` looks straight down into the coffee. `poseCup()` moves the parts marked `data-p` in `CupScene.jsx`. If you rename a `data-p`, update `poseCup` too or the page will crash.

The crema is a logarithmic spiral, which looks the same at every zoom. That is why the fall into the coffee feels endless.

### The photo

The camera flies into the paper cup in `public/kaustubh.jpg`. `PHOTO_CUP` in `OpeningStory.jsx` holds that cup's position and rim size as fractions of the picture's width. A new photo, or a new crop, needs new numbers. A photo without a cup needs a new idea for that transition.

### Calm mode

`useCalmMode()` is true when the visitor prefers reduced motion or the window is under 560px tall. `App.jsx` then shows the plain Hero (with a still cup) and About instead of `OpeningStory`, and drops `Signal`. Every other section drops its scene markup and tone. It can switch while the page is open.

## Performance rules

- Animate `transform` and `opacity`. Avoid animating blur, shadows or layout sizes.
- `frame()` runs only while its section is on screen, and about 30 times a second when the page is still (`gentleLoop`).
- Canvases are capped at 1.5× pixel density by `fitCanvas`. Always use it.
- Random-looking things use `seeded()`, so they do not jump about on resize.
- Hide what cannot be seen, and pause ambient motion during camera moves (`is-moving`).
- Measure positions in `measure()`, not in `draw()` or `frame()`.

## Breakpoints

| Width | Change |
| --- | --- |
| 1180px and below | No side rail, no hero stamp, smaller final cup |
| 1024px and below | Contact form in one column |
| 860px and below | Phone and tablet layout: burger menu, single column, cup below the hero buttons, tunnel words wrap |
| 640px and below | Shorter hero details |

## Mistakes already made, so you can skip them

- The closed laptop lid at exactly -90° shares a plane with the keyboard, and the keys show through. It stops at -88.6°.
- The final cup covered the form on tall screens and the headline on tablets. `refillScene` now measures the free space. Recheck it whenever the contact text changes.
- Tunnel words ran off phone screens. They wrap at 860px and below.
- Smoothed scrolling made long menu jumps show the wrong scene for a moment. Jumps over 1.5 screens now snap (`useSmoothScroll`).
- `overflow: hidden` on the page stopped scenes from pinning. It has to be `clip`.
- SVG ids clashed once the cup appeared twice. Hence the `ns` prop.
- Everything after the harbour used to be plain fade-ins, and the owner said it felt like the old site. Do not go back to that.

## Adding a section

1. Choose what the visitor travels **through** to get there, and what they leave by.
2. Pick a palette whose first colour is the last colour of the section above, and fix the section below to match.
3. Add a `.tone--name` block and a `--bar` menu colour in `story.css`, and add the name to the dark-scene selector list there.
4. Build the plain version first and check that it reads well. That is your calm mode.
5. Add the scene function to `scenes.js`, then connect it with `useScrollScene`.
6. Set `id`, `data-index` and `data-tone`, renumber the sections after it, and update `SECTION_LABELS`, `NAV_LINKS` and the eyebrow numbers.
7. Go through the checklist in [AGENTS.md](../AGENTS.md), then update this file.
