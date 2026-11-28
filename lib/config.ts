export const FRAME_COUNT = 475;

export interface Chapter {
  id: number;
  tag: string;
  headline: string;
  body: string;
  startFrame: number;
  endFrame: number;
  /** First frame that shows the text, when the scene needs longer to settle. */
  textFrom?: number;
  // Position config on desktop
  desktopPosition: "lower-left" | "mid-left" | "top-center";
  // Horizontal focal point for portrait / mobile (0 to 1)
  mobileFocalX: number;
  // Whether this chapter uses dusk theme (limestone text)
  isDusk?: boolean;
  hasCta?: boolean;
}

export const CHAPTERS: Chapter[] = [
  {
    id: 1,
    tag: "01 / Light",
    headline: "Light Shapes Every Line",
    body: "We design around the sun first, and the walls follow.",
    startFrame: 1,
    endFrame: 95,
    desktopPosition: "lower-left",
    mobileFocalX: 0.52,
    isDusk: false,
  },
  {
    id: 2,
    tag: "02 / Ascent",
    headline: "Rise With Intention",
    body: "Every level earns its place, one considered step at a time.",
    startFrame: 96,
    endFrame: 190,
    desktopPosition: "mid-left",
    mobileFocalX: 0.45,
    isDusk: false,
  },
  {
    id: 3,
    tag: "03 / Endurance",
    headline: "Built to Outlast Time",
    body: "Honest stone and patient detail, made to age with grace.",
    startFrame: 191,
    endFrame: 285,
    textFrom: 252,
    desktopPosition: "top-center",
    mobileFocalX: 0.50,
    isDusk: false,
  },
  {
    id: 4,
    tag: "04 / Threshold",
    headline: "Thresholds to What's Next",
    body: "A good entrance changes how you arrive.",
    startFrame: 286,
    endFrame: 380,
    desktopPosition: "mid-left",
    mobileFocalX: 0.55,
    isDusk: false,
  },
  {
    id: 5,
    tag: "05 / Beginning",
    headline: "Begin Something Lasting",
    body: "Tell us what you want to build.",
    startFrame: 381,
    endFrame: 475,
    desktopPosition: "top-center",
    mobileFocalX: 0.50,
    isDusk: true,
    hasCta: true,
  },
];

export interface MenuItem {
  title: string;
  href: string;
  isPlaceholder: boolean;
}

export const MENU_ITEMS: MenuItem[] = [
  { title: "Studio", href: "#studio", isPlaceholder: true },
  { title: "Projects", href: "#projects", isPlaceholder: true },
  { title: "Approach", href: "#approach", isPlaceholder: true },
  { title: "Contact", href: "#contact", isPlaceholder: true },
];

export const JUMP_FRAMES = [96, 286, 381];
