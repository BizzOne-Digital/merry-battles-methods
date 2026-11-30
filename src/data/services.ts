export type ServiceIcon = "parenting" | "growth" | "sobriety";

export type Service = {
  slug: string;
  title: string;
  icon: ServiceIcon;
  short: string;
  overview: string;
  intro: string;
  highlights: string[];
  note?: string;
  /** `position` = CSS object-position for cropping (e.g. "center 25%"). */
  image: { src: string; alt: string; position?: string };
};

export const services: Service[] = [
  {
    slug: "parenting-to-peace",
    title: "Parenting to Peace",
    icon: "parenting",
    short: "Helping parents create calmer homes and stronger connections with their children.",
    overview:
      "Practical, encouraging support for parents who want less stress at home and more meaningful moments with their children.",
    intro:
      "Parenting is one of life's most rewarding — and most demanding — roles. Parenting to Peace offers practical guidance and encouragement to help you respond with more calm, communicate with more clarity, and build a home where everyone feels connected.",
    highlights: [
      "Creating calmer home environments",
      "Strengthening parent-child relationships",
      "Building communication skills",
      "Encouraging positive parenting approaches",
      "Practical everyday guidance",
    ],
    image: { src: "/images/parenting.webp", alt: "Father lifting his smiling toddler on his shoulders at the beach while mom laughs" },
  },
  {
    slug: "personal-growth-life-transitions",
    title: "Personal Growth & Life Transitions",
    icon: "growth",
    short: "Helping individuals navigate change, build confidence, and move forward with clarity.",
    overview:
      "Support for life's turning points — building confidence, healthier habits, and a clearer sense of direction.",
    intro:
      "Life is full of transitions — a new season of parenting, a career change, a loss, or simply the feeling that it's time for something to change. Personal Growth & Life Transitions offers practical guidance and encouragement to help you understand where you are, decide where you want to go, and take steady steps forward.",
    highlights: [
      "Navigating major life changes",
      "Building confidence and self-awareness",
      "Setting healthy personal boundaries",
      "Developing healthier habits",
      "Creating a clear plan for moving forward",
    ],
    image: { src: "/images/personal-growth.webp", alt: "Smiling woman with glasses standing outdoors among green trees" },
  },
  {
    slug: "sobriety-coaching",
    title: "Substance Use & Sobriety Coaching",
    icon: "sobriety",
    short: "Encouragement, accountability, and support for people pursuing or maintaining sobriety.",
    overview:
      "Steady encouragement and accountability for people pursuing sobriety or working to maintain it.",
    intro:
      "Every sobriety journey is personal. This coaching offers consistent encouragement, accountability, and a supportive voice as you build positive habits, strengthen resilience, and keep moving forward.",
    highlights: [
      "Encouragement and accountability",
      "Support in pursuing sobriety",
      "Maintaining positive habits",
      "Personal growth",
      "Building resilience and consistency",
    ],
    note:
      "This is coaching and encouragement — not medical treatment, therapy, or a substitute for professional addiction care. If you are in crisis or need medical support, please contact a licensed provider or emergency services.",
    image: { src: "/images/sobriety-man-outdoors.webp", alt: "Smiling man sitting outdoors in tall golden grass", position: "center 30%" },
  },
];
