# Academic homepage

A small static site for PhD applications. There is no backend. Names, bio, interests, and papers all live in one file.

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:4321](http://localhost:4321). The publications page is [http://localhost:4321/publications](http://localhost:4321/publications).

A production build is optional:

```bash
npm run build
npm run preview
```

The build is written to `dist/`.

## Edit your details

Open [`src/content.ts`](src/content.ts).

- `profile` — Chinese name, English name, initials, role, affiliation, email, location, profile links, and research interests.
- `about` — short paragraphs. A paragraph is a string, or a list of strings and `{ advisor: "Prof. …" }` parts. Advisor names render in pine green.
- `publications` — the paper list.

`email` is used as a `mailto:` link. The placeholder value `placeholder` produces `mailto:placeholder`. Profile links use `#` until you replace them.

To use your own photo, put the file in `public/` (for example `public/portrait.jpg`) and set:

```ts
portrait: "/portrait.jpg",
```

Leave `portrait` unset to keep the initials placeholder. Optional `portraitAlt` replaces the default alt text.

The bundled Chinese font covers only 黄彦晶. Other Chinese characters use a serif on your computer when one is installed.

## Add a publication image

1. Put an SVG, PNG, or JPG in `public/figures/`.
2. Add an entry to `publications` in `src/content.ts`:

```ts
{
  title: "Paper title",
  authors: [
    { name: "Yanjing Huang", self: true, corresponding: true },
    { name: "Advisor Name" },
  ],
  venue: "Conference or Journal",
  year: 2026,
  summary: "One or two sentences.",
  selected: true,
  figure: {
    src: "/figures/your-image.svg",
    alt: "What the figure shows",
    caption: "Short caption under the figure",
  },
}
```

`figure.src` is the site path, with a leading slash, pointing at the file in `public/`. `figure.alt` is the screen-reader description. `figure.caption` is the line under the thumbnail.

`self: true` draws your name in pine green. `corresponding: true` adds a dagger (†). `selected: true` shows the paper on the homepage. Both lists follow the order of the `publications` array. Leave `year` unset when the citation does not state one.

The figure is shown in full, not cropped. Clicking it opens a larger view of the same file. Escape or the close button dismisses it. Without JavaScript, the click opens the image file directly.

## Layout

Wide screens use two columns. The sidebar stacks above the main text when the window is narrower than 880px. Styles live in `src/styles/global.css`. Pine text uses `#1b4332` so it stays readable on white; decorative pine (rules, bullets, figure accents) is `#3d7a5a`.
