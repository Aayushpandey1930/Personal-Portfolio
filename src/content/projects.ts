/**
 * Projects — edit case-study content here.
 * Any field left as `null` renders an honest "Details coming soon" placeholder.
 * Never add metrics, users, awards, or outcomes that aren't verified.
 */

export type ProjectVisual = "bigquery" | "touraddict" | "community" | "sooch";

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  category: string;
  context: string;
  overview?: {
    facts: { label: string; value: string }[];
    context: string;
    feature: string;
  };
  summary: string;
  tags: string[];
  visual: ProjectVisual;
  caseStudy: {
    problem: string | null;
    approach: string | null;
    role: string | null;
    process: string[] | null;
    stack: string[] | null;
    outcomes: string | null;
  };
  links: { label: string; url: string | null }[];
};

export const projects: Project[] = [
  {
    slug: "touraddict",
    title: "TourAddict",
    tagline: "Find the hidden gems.",
    category: "Travel platform · Product design & development",
    context: "Featured project",
    summary:
      "A travel-tech concept designed to make travel affordable, trustworthy, and stress-free by helping travellers discover hidden gems, explore authentic local experiences, and plan meaningful journeys through a user-centric platform built around the idea of “Locals to Vocals.”",
    tags: ["Product design", "React", "TypeScript", "Travel planning"],
    visual: "touraddict",
    overview: {
      facts: [
        { label: "Project", value: "TourAddict" },
        { label: "Category", value: "Travel-Tech / Product Design" },
        { label: "Type", value: "Featured Project" },
        { label: "Focus", value: "Travel Discovery, User Experience & Product Ideation" },
        { label: "Status", value: "In development" },
      ],
      context: "A travel-tech concept focused on affordable travel, trusted recommendations, and discovering hidden local experiences.",
      feature: "A user-centric travel discovery platform connecting travellers with local gems and personalized travel experiences.",
    },
    caseStudy: {
      problem:
        "Travel planning often becomes complicated due to scattered information, expensive travel packages, unreliable recommendations, and limited awareness of hidden destinations. Travellers need a simpler way to discover affordable destinations and authentic local experiences.",
      approach:
        "TourAddict is a travel-tech product concept designed around four core principles: Affordable, Trustable, Stress-Free, and Locals to Vocals. The idea is to create a centralized travel discovery experience that helps users explore destinations, discover hidden gems, and access authentic local recommendations.",
      role:
        "I worked on the product concept, ideation, feature planning, and user experience direction. My focus was understanding travellers' challenges, defining the product vision, and identifying features that could make travel discovery more convenient and engaging.",
      process: [
        "Identify user pain points and explore existing travel experiences.",
        "Brainstorm solutions and define the product's unique value proposition.",
        "Plan core features with an emphasis on accessibility, simplicity, affordability, and user trust.",
      ],
      stack: ["React", "TypeScript", "Tailwind CSS", "Figma (UI/UX Design)"],
      outcomes:
        "The project resulted in a clearly defined travel-tech product concept with a user-centric vision. TourAddict aims to bridge the gap between travellers and local experiences while encouraging affordable tourism, hidden-gem discovery, and more personalized travel planning.",
    },
    links: [{ label: "Live Demo", url: null }, { label: "Source Code", url: null }],
  },
  {
    slug: "community-hero",
    title: "Community Hero",
    tagline: "Small fixes, close to home.",
    category: "Civic tech · Hyperlocal",
    context: "Hackathon project",
    summary:
      "A hackathon project exploring hyperlocal problem-solving helping neighbourhoods surface everyday issues and work on them together.",
    tags: ["Hackathon", "Hyperlocal", "Problem solving", "Community"],
    visual: "community",
    caseStudy: {
      problem:
        "Everyday neighbourhood problems are easy to notice and hard to act on. Community Hero explores how people nearby could raise and resolve them together.",
      approach: null,
      role: null,
      process: null,
      stack: null,
      outcomes: null,
    },
    links: [
      { label: "Source code", url: null },
      { label: "Hackathon submission", url: null },
    ],
  },
  {
    slug: "sooch",
    title: "Sooch",
    tagline: "Think Beyond the Headline.",
    category: "Digital Media / Editorial",
    context: "Independent Instagram Page",
    summary: "An evidence-led editorial platform making current affairs, history, research and economic developments easier to understand through informative visual content.",
    tags: ["Research", "Fact-checking", "Visual Storytelling"],
    visual: "sooch",
    overview: {
      facts: [
        { label: "Project", value: "Sooch" },
        { label: "Category", value: "Digital Media / Editorial" },
        { label: "Type", value: "Independent Instagram Page" },
        { label: "Focus", value: "Research, Fact-checking & Visual Storytelling" },
        { label: "Status", value: "Live" },
      ],
      context: "An evidence-led editorial platform making current affairs, history, research and economic developments easier to understand through informative visual content.",
      feature: 'An independent digital publication built around the philosophy of "Think Beyond the Headline", sharing research-backed stories through structured content series and Instagram carousels.',
    },
    caseStudy: {
      problem: "In the fast-moving digital world, misinformation, sensational headlines, and information overload make it difficult to distinguish facts from opinions. Sooch aims to bridge this gap by making Indian affairs, history, research, and economic developments easier to understand.",
      approach: 'Sooch is an evidence-led digital media and editorial platform built around the tagline "Think Beyond the Headline." It transforms complex information into research-backed, visually engaging Instagram content, focusing on facts, context, credible sources, and meaningful explanations.',
      role: "I founded and manage Sooch, handling editorial strategy, topic research, fact-checking, content writing, visual storytelling, graphic design, and social media planning. I also develop its content identity and publishing strategy.",
      process: [
        "The Sunday 10: Weekly news and current affairs.",
        "Sooch Unpacked: Historical events and their significance.",
        "The Sooch Record: Investigations, organizations, research, and documented findings.",
        "Sooch by Numbers: Markets, economy, and financial developments.",
        "Each post follows a research → source verification → content structuring → visual design → publishing workflow.",
      ],
      stack: ["Adobe Express", "Canva", "Content Research & Fact-checking", "Visual Storytelling", "Instagram"],
      outcomes: "Established a structured four-pillar editorial framework with a consistent weekly publishing schedule. Developed a recognizable content identity focused on evidence-based storytelling, historical awareness, research, and financial literacy, creating a foundation for an informed digital community.",
    },
    links: [{ label: "@sooch.in", url: "https://www.instagram.com/sooch.in/" }],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getNextProject(slug: string): Project {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length] ?? projects[0]!;
}
