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
 * Both lists follow the order of this array.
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
  /** Venue line as it should appear. Include the year here when the citation states one. */
  venue: string;
  /** Optional. Shown after the venue only when set. */
  year?: number;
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
    title:
      "Threshold-Aware Distributed Control for Persistent Monitoring and Maintenance of Dynamic Networks",
    authors: [
      { name: "Yun Gao" },
      { name: "Yanjing Huang", self: true },
      { name: "Yang Shi" },
      { name: "Kaishun Wu" },
      { name: "Yiding Ji" },
    ],
    venue: "IEEE Transactions on Automation Science and Engineering (under review)",
    summary:
      "Couples persistent monitoring and maintenance through spectral epidemic risk, with smooth threshold-gated transitions between the two tasks. Robots coordinate using risk-weighted power diagrams and dynamic Fermat–Weber points.",
    selected: true,
    figure: {
      src: "/figures/threshold-network.svg",
      alt: "Schematic of a network with a risk threshold and a few nodes marked for maintenance.",
      caption: "Schematic of threshold-gated monitoring and maintenance.",
    },
  },
  {
    title:
      "Optimal Control of Information Diffusion in Swarm Robotics via a Policy-Driven SIR Model",
    authors: [
      { name: "Yanjing Huang", self: true },
      { name: "Hao Gao" },
      { name: "Xianzhe Cheng" },
      { name: "Yun Gao" },
    ],
    venue: "2026 American Control Conference (ACC), Oral Presentation",
    summary:
      "Models diffusion on a time-varying, reliability-weighted communication graph as node-level SIR dynamics. Transmission and mobility are controlled together so a robot swarm can spread information without wasting energy or coverage.",
    selected: true,
    figure: {
      src: "/figures/sir-swarm.svg",
      alt: "Schematic of susceptible, infected, and recovered compartments linked to a small robot communication graph.",
      caption: "Schematic of policy-driven SIR diffusion on a swarm graph.",
    },
  },
  {
    title:
      "MUFM-RPL: Multi-UAV Flow Matching for Distributed Ergodic Coverage with Residual Policy Learning",
    authors: [
      { name: "Hao Gao" },
      { name: "Yanjing Huang", self: true },
      { name: "Siyi Zhou" },
      { name: "Yang Shi" },
      { name: "Yun Gao" },
    ],
    venue: "2026 American Control Conference (ACC), Oral Presentation",
    summary:
      "Treats multi-UAV ergodic coverage as flow matching between the team visitation measure and a task density. A distributed plan is paired with bounded residual policy learning so the nominal trajectory stays safe under mismatch.",
    selected: true,
    figure: {
      src: "/figures/uav-coverage.svg",
      alt: "Schematic of three UAVs covering a shaded task-density field.",
      caption: "Schematic of multi-UAV coverage against a task density.",
    },
  },
  {
    title:
      "Adaptive Filtering and Compensation for Resilient Coverage Control against Coordinated Cyber Attacks",
    authors: [
      { name: "Yun Gao" },
      { name: "Yanjing Huang", self: true },
      { name: "Kaishun Wu" },
      { name: "Yiding Ji" },
    ],
    venue: "23rd IFAC World Congress, Oral Presentation",
    summary:
      "Screens compromised neighbor states with an adaptive safety belt and reconstructs adversarial perturbations from prediction residuals. A dual-layer compensator corrects geometric and dynamical deviations under coordinated attacks.",
    selected: true,
    figure: {
      src: "/figures/resilient-coverage.svg",
      alt: "Schematic of a coverage region with one compromised neighbor filtered out and a compensation correction.",
      caption: "Schematic of filtering and compensation under a coordinated attack.",
    },
  },
  {
    title:
      "Modeling and Analyzing an Opinion Network Dynamics Considering the Environmental Factor",
    authors: [
      { name: "Fulian Yin" },
      { name: "Jinxia Wang" },
      { name: "Xinyi Jiang" },
      { name: "Yanjing Huang", self: true },
      { name: "Qianyi Yang" },
      { name: "Jianhong Wu" },
    ],
    venue: "Mathematical Biosciences and Engineering, 20(9): 16866–16885",
    year: 2023,
    summary:
      "Models how opinions move on a network when an environmental factor changes the way they spread.",
    selected: true,
    figure: {
      src: "/figures/opinion-network.svg",
      alt: "Schematic of an opinion network with an external environmental input.",
      caption: "Schematic of an opinion network with an environmental factor.",
    },
  },
  {
    title:
      "Modeling and Quantification of Online and Offline Coupled Information Dissemination Networks",
    authors: [
      { name: "Zhang Zhiqiang" },
      { name: "Huang Yanjing", self: true },
      { name: "Xia Xinyu" },
      { name: "She Yuwei" },
      { name: "Jiang Xinyi" },
      { name: "Yin Fulian" },
    ],
    venue:
      "4th International Conference on Machine Learning and Computer Application, pp. 327–332",
    summary:
      "Models information dissemination on networks that couple online and offline channels, and quantifies how the two layers interact.",
    selected: true,
    figure: {
      src: "/figures/coupled-networks.svg",
      alt: "Schematic of an online layer and an offline layer joined by a few cross links.",
      caption: "Schematic of coupled online and offline dissemination networks.",
    },
  },
];
