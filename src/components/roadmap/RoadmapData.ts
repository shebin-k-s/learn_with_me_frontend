export interface Milestone {
  hour: string;
  title: string;
  subtitle: string;
  keywords: string[];
  icon: string;
}

export const milestones: Milestone[] = [
  {
    hour: "1 & 2",
    title: "Get To Know Your Car!",
    subtitle: "Adjust",
    keywords: ["ADJUST", "ADJUST", "ADJUST"],
    icon: "seat",
  },
  {
    hour: "3 & 4",
    title: "Gear Box & Dash Lights",
    subtitle: "Understand",
    keywords: ["UNDERSTAND", "UNDERSTAND", "UNDERSTAND"],
    icon: "steering",
  },
  {
    hour: "5 & 6",
    title: "Start & Stop The Engine",
    subtitle: "Control",
    keywords: ["CONTROL", "CONTROL", "CONTROL"],
    icon: "key",
  },
  {
    hour: "7 & 8",
    title: "Steering Like A Pro",
    subtitle: "Navigate",
    keywords: ["NAVIGATE", "NAVIGATE", "NAVIGATE"],
    icon: "wheel",
  },
  {
    hour: "9 & 10",
    title: "Main Road Mastery",
    subtitle: "Conquer",
    keywords: ["CONQUER", "CONQUER", "CONQUER"],
    icon: "road",
  },
  {
    hour: "11 & 12",
    title: "Final Assessment",
    subtitle: "Achieve",
    keywords: ["ACHIEVE", "ACHIEVE", "ACHIEVE"],
    icon: "flag",
  },
];

// Road path: horizontal straights with U-turns, full width
// ViewBox: 0 0 1200 2000
export const ROAD_PATH =
  "M 80 150 L 900 150 C 1050 150, 1100 250, 1100 350 C 1100 450, 1050 550, 900 550 L 300 550 C 150 550, 100 650, 100 750 C 100 850, 150 950, 300 950 L 900 950 C 1050 950, 1100 1050, 1100 1150 C 1100 1250, 1050 1350, 900 1350 L 300 1350 C 150 1350, 100 1450, 100 1550 C 100 1650, 150 1750, 300 1750 L 900 1750";

export const SVG_VIEWBOX = "0 0 1200 1900";
