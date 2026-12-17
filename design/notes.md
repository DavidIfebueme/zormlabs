# zormlabs landing design

status: the notebook direction was approved and is now the production site. this file stays as the design record.

three design directions for the zormlabs landing page, kept as a throwaway html prototype for choosing a direction. at the time, no production site code had been written and nothing was deployed.

## look at it

- quick comparison: `mockups/0-overview.png`
- open the prototype: `prototype/index.html`
  - use the pill at the bottom, or press `1`, `2`, `3` to switch directions
  - add `?v=notebook&clean=1` (or `pinboard`, `specimen`) to hide the switcher
- full screenshots for each direction are in `mockups/`
  - `{name}-desktop.png` is the first screen at 1440 wide
  - `{name}-full.png` is the whole page at 1440 wide
  - `{name}-mobile.png` is the whole page at 390 wide

## the brief

a mostly white page with simple handwriting, close to the sketch. personal and specific like antwi.dev and reedgrenager.com. real project clips instead of generic cards. mostly zcash right now, with room for education and other work later.

## the directions

1. **notebook (recommended).** one narrow column, black ink on warm white, orange accents. a handwritten hello, a short work index, taped screenshots of the real projects, and a hand-drawn recess frame that draws with the cursor. quiet, direct, and closest to your sketch.
2. **pinboard.** a looser lab wall. big handwritten statement on the left, overlapping screenshots and a yellow sticky note on the right, then three taped project cards and a row of paper notes. louder and more playful, less like a plain document.
3. **specimen sheet.** handwriting for the name and annotations, serif body copy, mono labels, numbered entries and figure captions. more editorial and structured, closest to reed's sheet idea.

## why notebook

- it matches the sketch without simply copying it. the page stays white and hand-drawn, but project screenshots and the recess frame give it something to remember.
- real artifacts do the selling. zutility and zug show their live homepages. zatboard has no images, so it gets a terminal card with real commands from its readme.
- the copy stays short. one idea per line, no feature grid, no fake dashboards, no invented numbers.
- it is cheap to build and quick on mobile. the only motion is the recess doodle, which is one inline svg and a small pointer handler.

the tradeoff is that quiet pages depend on good typography, spacing and crisp clips. adding filler projects or extra badges would weaken it.

## shared pieces

- **mark.** a wobbly hand-drawn ring with an orange dot inside. it reads as a lens or a petri dish and repeats as the favicon.
- **palette.** white, ink `#171717`, orange `#ff5a1f`, soft yellow `#ffe57a` for highlights and sticky notes.
- **type.** caveat for the logotype and big handwritten lines, kalam for handwriting body copy, ibm plex mono for small factual labels. the specimen sheet adds instrument serif for body copy.
- **voice.** plain and curious. "hi, we're zormlabs. a small lab for software, education, and things worth figuring out. right now, most of our experiments live on zcash."
- **recess.** a hand-drawn frame at the bottom with a spiral that turns into a cursor trail. it is the one playful thing on the page, and it comes straight from the "some css animation" box in your sketch.

## assets and facts

- zutility: `zutility-home.webp` from `assets/readme/home-hero.webp` in the zutility repo. live at https://zutility.xyz.
- zug: `zug-home.png` and `zug-mobile.png` from `assets/screenshots/` in the zug repo. live at https://zugzec.xyz.
- zatboard: no raster assets in the repo, so the prototype uses the real `zatboard write`, `chat` and `history` commands from its readme. the repo is https://github.com/DavidIfebueme/zatboard and the readme says testnet.
- project years are all 2026, based on the repos' commit dates.
- copy was checked against the project readmes and live homepages.

## placeholders to confirm

- **email.** the prototype uses `davidifebueme@gmail.com`, which came from your git commit metadata. swap it if zormlabs should use another address.
- **socials.** the github profile lists no x or linkedin accounts, so the prototypes use github and email only. send handles if you want them next to the mark.
- **voice.** the intro says "we're zormlabs". if it should be "i'm david" or something else, that is a one-line change.
- **copy.** descriptions are drafts written for the mockups, not final approved copy.
- **fonts.** the prototype loads google fonts from the network. production should self-host them.

## next step

pick one direction and answer the placeholders above. then we can build the real landing page, wire the links, and deploy it to the zormlabs domain on vercel.
