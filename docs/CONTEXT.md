# Project context

## What this is

A personal portfolio for Kaustubh Shinde, a full-stack developer and AI builder based near Mumbai. It is for recruiters and possible clients. In a minute or two it should show what they build, make them memorable, and make it easy to get in touch or download the resume.

- Live site: https://portfolio-kohl-theta-o7czir1mdg.vercel.app
- Repository: https://github.com/kaustubh1214/portfolio
- Hosting: Vercel. `main` is production.

## Stack

React 19, Vite 7, framer-motion 12 (only for reading and smoothing scroll), plain CSS, and EmailJS for the contact form. JavaScript, not TypeScript. No router, no backend, no database. All artwork is SVG, CSS or canvas drawn in code; the only photo in use is `public/kaustubh.jpg`.

## How the code is organised

```
index.html                 page title, search and share text, Google Fonts
public/                    photo, resume.pdf, KashFlow.apk (download for one project)
src/
  main.jsx                 loads index.css, then story.css
  App.jsx                  page order; picks story or calm version
  index.css                design tokens and the base style of every section
  data/content.js          almost all the text and lists
  hooks/
    useCalmMode.js         decides story or calm
    useReveal.js           fade-in on view, active section, "scrolled" flag
  components/              one file per section, plus Navbar, ScrollRail, Footer
  story/
    OpeningStory.jsx       pinned Hero -> About -> harbour camera move
    CupScene.jsx           the cup drawing
    Harbour.jsx            the picture printed on the cup
    cupPose.js             cup geometry and camera angle
    scenes.js              Skills, Projects, Experience, Education, Contact
    useScrollScene.js      runs a scene on a section
    Signal.jsx             falling data line; also sets the menu colours
    Decode.jsx             project titles that resolve out of code characters
    math.js                clamp, span, lerp, zoom, easing, repeatable random
    story.css              all story styles
```

## Decisions and why

| Decision | Why |
| --- | --- |
| One object, the coffee cup, ties the page together | It was already in the owner's photo, so the story starts and ends with something personal |
| Fonts and base style never change between scenes | The owner asked for new behaviour, not a new look |
| Each section has its own palette | The owner asked for it. Each background fades into the next so there is no hard cut |
| Scroll drives everything; no autoplay | The visitor sets the pace and can go back |
| Drawn in SVG, CSS and canvas, no 3D library | Small download, sharp at any zoom, and the cup's art can be flown into |
| Direct DOM writes, no scroll state in React | Re-rendering on each scroll step would stutter |
| Separate calm version | Motion sickness, accessibility, and windows too short to pin a scene |
| Contact form scrolls normally | A pinned form is hard to use, above all with a phone keyboard open |
| Text stays still while being read | Backgrounds move; body copy does not |

## How it got here

1. An earlier React portfolio was redesigned as an editorial "paper" page: cream, ink, rust, serif headings.
2. The "One Cup" story was added to Hero and About: `73f03bd`.
3. The owner liked it but said everything after the harbour felt like the old site. So the story was carried down to the footer with an IT and AI theme, and the content was updated from the 2027 resume: `9c64342`.
4. A small fix to the menu colours at the top of Skills: `c19ec52`.

## Contact form

`src/components/Contact.jsx` sends through EmailJS from the browser. The service, template and public key in that file are the kind EmailJS expects to be visible. If sending fails, the visitor's mail app opens with the message filled in. The template itself lives in the owner's EmailJS account.
