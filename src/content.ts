/**
 * Site content. Edit this file to change the homepage.
 *
 * Portrait: set `portrait` to a public path such as "/portrait.jpg"
 * and put the file in `public/`. Leave it unset for the initials placeholder.
 *
 * Publications: `figure.src` is a file in `public/` with a leading slash,
 * for example "/figures/my-figure.svg". `figure.alt` is the screen-reader
 * text. `figure.caption` is the line under the image and in the large view.
 * Clicking the image opens that same file larger.
 *
 * `selected: true` shows the paper on the homepage.
 * The publications page lists every paper, newest year first.
 *
 * An about entry is either a string or a list of strings and
 * `{ advisor: "Name" }` parts. Advisor names render in gold.
 */

export type AboutBlock = string | Array<string | { advisor: string }>;

export type Author = {
  name: string;
  /** Gold highlight. Use this for your own name. */
  self?: boolean;
  /** Renders a corresponding-author dagger (†). */
  corresponding?: boolean;
};

export type PaperFigure = {
  /**
   * Image path from the site root. Put the file in `public/` and keep the
   * leading slash, for example "/figures/my-figure.svg".
   * SVG, PNG, and JPG all work.
   */
  src: string;
  /** What the image shows. Read by screen readers. */
  alt: string;
  /** One short line under the thumbnail and in the enlarged view. */
  caption: string;
};

export type Publication = {
  title: string;
  authors: Author[];
  /** Venue name, without the year. The year is shown after it. */
  venue: string;
  year: number;
  /** One or two sentences. */
  summary: string;
  figure: PaperFigure;
  /**
   * When true, the paper is included under Selected Publications.
   * The publications page lists every paper either way.
   */
  selected: boolean;
};

export type Profile = {
  /** Page language, for example "en" or "zh-Hans". */
  locale: string;
  nameZh: string;
  nameEn: string;
  /** Letters in the portrait placeholder, for example "YH". */
  initials: string;
  role: string;
  affiliation: string;
  /**
   * Used as a mailto: link. "placeholder" produces mailto:placeholder.
   * Replace with your address, for example "you@university.edu".
   */
  email: string;
  /** Tooltip on the location pin. */
  location: string;
  /** href for the location pin. Keep "#" until you have a real URL. */
  locationHref: string;
  scholar: string;
  orcid: string;
  github: string;
  linkedin: string;
  interests: string[];
  /** Public image path, for example "/portrait.jpg". Omit to keep the placeholder. */
  portrait?: string;
  /** Alt text for your photo. Defaults to "Portrait of {nameEn}". */
  portraitAlt?: string;
};

export const profile: Profile = {
  locale: "en",
  nameZh: "黄彦晶",
  nameEn: "Yanjing Huang",
  initials: "YH",
  role: "PhD Applicant",
  affiliation: "Your University",
  email: "placeholder",
  location: "City, Country",
  locationHref: "#",
  scholar: "#",
  orcid: "#",
  github: "#",
  linkedin: "#",
  interests: [
    "Representation learning",
    "Sequence models",
    "Reliable machine learning",
  ],
};

export const about: AboutBlock[] = [
  "I am a PhD applicant working on machine learning. I care about models whose structure you can inspect, and about methods that stay dependable when data are scarce. This page is a short introduction and a place for selected papers.",
  [
    "I have worked with ",
    { advisor: "Prof. Alex Rivera" },
    " and ",
    { advisor: "Dr. Mei Chen" },
    " on sparse sequence representations and on pipelines that keep each modality easy to replace.",
  ],
  "I did my undergraduate degree at Your University. I like reproducible experiments, careful writing, and small tools that make a research idea easier to test.",
];

export const publications: Publication[] = [
  {
    title: "Sparse Structure in Sequence Representations",
    authors: [
      { name: "Yanjing Huang", self: true, corresponding: true },
      { name: "Alex Rivera" },
      { name: "Mei Chen" },
    ],
    venue: "Placeholder Conference on Machine Learning",
    year: 2026,
    summary:
      "Sequence models often spread probability across many latent features, which makes their behavior hard to read. This paper introduces a sparse penalty that concentrates each step on a few features while keeping accuracy on longer inputs.",
    selected: true,
    figure: {
      src: "/figures/sparse-attention.svg",
      alt: "Heatmap of attention weights with a bright diagonal and a second bright block away from the diagonal.",
      caption: "Illustrative attention map over query and key positions.",
    },
  },
  {
    title: "A Modular Pipeline for Multimodal Experiments",
    authors: [
      { name: "Mei Chen" },
      { name: "Yanjing Huang", self: true },
      { name: "Alex Rivera", corresponding: true },
    ],
    venue: "Journal of Placeholder Studies",
    year: 2025,
    summary:
      "Multimodal experiments tangle encoding, alignment, and evaluation into one training run. We separate those stages so a single modality can be replaced without retraining the others.",
    selected: true,
    figure: {
      src: "/figures/encoder-decoder.svg",
      alt: "Diagram of tokens passing through an encoder, a latent variable z, and a decoder to produce output tokens.",
      caption: "Placeholder diagram of an encoder–decoder pipeline.",
    },
  },
  {
    title: "How Learning-Rate Schedules Shape Small Models",
    authors: [
      { name: "Yanjing Huang", self: true },
      { name: "Mei Chen", corresponding: true },
      { name: "Alex Rivera" },
    ],
    venue: "Workshop on Placeholder Methods",
    year: 2025,
    summary:
      "We compare three learning-rate schedules on small models trained under one compute budget. The chart is a schematic placeholder, not a measured result.",
    selected: true,
    figure: {
      src: "/figures/schedule-comparison.svg",
      alt: "Grouped bar chart comparing Baseline, Variant, and Proposed scores on Accuracy, F1, and Robustness. Proposed is highest in each group.",
      caption: "Schematic score comparison. Not a measured result.",
    },
  },
];
