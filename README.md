# michaldohnal.dev

My portfolio: [www.michaldohnal.dev](https://www.michaldohnal.dev). A white page, one serif typeface and a few lines of text, built with AI agents.

## How it works

- **Next.js App Router, React and TypeScript.** Every page is prerendered at build time.
- **Plain CSS** in one file, [`src/app/globals.css`](src/app/globals.css), inlined into the HTML so no stylesheet blocks rendering.
- **[Brygada 1918](https://fonts.google.com/specimen/Brygada+1918)** throughout, self-hosted with `next/font`.
- **Lowercase, except "I" and abbreviations.** Text is written in normal case, and [`src/lib/lower.ts`](src/lib/lower.ts) converts it.
- **The blog** is Markdown in [`src/content/blog`](src/content/blog), one folder per post.

## Run it

```bash
yarn install
yarn dev
```

Then open [localhost:3000](http://localhost:3000). `yarn build` makes a production build and `yarn lint` runs Biome.

## CV

[`cv/cv.html`](cv/cv.html) is the source of the PDF on the site. `yarn cv` prints it with headless Chrome. The options are described in [`scripts/build-cv.mjs`](scripts/build-cv.mjs).

## Contact

[hello@michaldohnal.dev](mailto:hello@michaldohnal.dev)
