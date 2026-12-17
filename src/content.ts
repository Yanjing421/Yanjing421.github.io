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
  /**
   * "beside" puts the figure on the left and the text on the right.
   * Omit it to stack the figure above the text.
   */
  layout?: "beside";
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
      "To Probe or Not to Probe: Decision-Directed Active Verification for Vision-Language-Action Models",
    authors: [
      { name: "Yanjing Huang", self: true },
      { name: "Wenhan Li" },
      { name: "Jiawen Wang" },
      { name: "Yunxin Tang" },
      { name: "Yiding Ji" },
    ],
    venue:
      "The IEEE / CVF Computer Vision and Pattern Recognition Conference (CVPR) 2027 (under review)",
    summary:
      "Poses post-execution verification on a frozen π0 policy as a budget-aware choice among continuation, recovery, and a short probe. A decision network probes only when the predicted recovery advantage beats both direct alternatives.",
    selected: true,
    figure: {
      src: "/figures/cvpr-method.png",
      alt: "Method diagram: a base vision-language-action model proposes an action chunk, a decision network estimates whether to continue, recover, or run a short probe, and the chosen action is executed.",
      caption: "Method overview. The base policy proposes an action chunk, and a decision network chooses to continue, recover, or verify with a short probe.",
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
    venue: "2026 American Control Conference (ACC). IEEE, 2026. pp. 2631–2636",
    layout: "beside",
    summary:
      "Models diffusion on a time-varying, reliability-weighted communication graph as node-level SIR dynamics. Transmission and mobility are chosen together, trading off coverage, communication energy, redundant transmission, and movement.",
    selected: true,
    figure: {
      src: "/figures/sir-method.png",
      alt: "Method diagram in four modules: node-level SIR dynamics, theory-guided diffusion constraints, SIR-MAPPO actor-critic training, and decentralized execution.",
      caption: "Method overview. Node-level SIR dynamics, stability constraints, SIR-MAPPO training, and decentralized execution.",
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
    venue:
      "2026 American Control Conference (ACC), New Orleans, LA, USA, 2026, pp. 2645–2650",
    summary:
      "Treats multi-UAV ergodic coverage as flow matching between the team visitation measure and a task density. Receding-horizon planning stays with the nominal trajectory, while bounded residual policy learning absorbs model mismatch.",
    selected: true,
    figure: {
      src: "/figures/uav-method.png",
      alt: "Flowchart from a target density through reference flow, feature-space alignment, block-LQR planning, Riccati-ADMM coordination, receding-horizon MPC, and a bounded residual policy to UAV execution.",
      caption: "Method overview. Target density is matched by a block-LQR plan, coordinated with Riccati-ADMM, then corrected by a bounded residual policy.",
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
    venue: "23rd IFAC World Congress",
    summary:
      "Studies adaptive filtering and compensation so coverage control can keep working under coordinated cyber attacks.",
    selected: false,
    figure: {
      src: "/figures/resilient-coverage.svg",
      alt: "Schematic of a coverage region with one compromised neighbor filtered out and a compensation correction.",
      caption: "Schematic of filtering and compensation under a coordinated attack.",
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
      "4th International Conference on Machine Learning and Computer Application, 327–332",
    summary:
      "Models information dissemination on networks that couple online and offline channels, and quantifies how the two layers interact.",
    selected: false,
    figure: {
      src: "/figures/coupled-networks.svg",
      alt: "Schematic of an online layer and an offline layer joined by a few cross links.",
      caption: "Schematic of coupled online and offline dissemination networks.",
    },
  },
];
