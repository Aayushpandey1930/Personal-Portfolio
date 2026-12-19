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
    tagline: "Research first. Then the story.",
    category: "Editorial · Visual storytelling",
    context: "Instagram project",
    summary:
      "An investigative and current-affairs editorial project on Instagram covering Indian news built on careful research, verification, and visual storytelling.",
    tags: ["Research", "Fact verification", "Graphic design", "Storytelling"],
    visual: "sooch",
    caseStudy: {
      problem:
        "Current affairs move fast and misinformation moves faster. Sooch aims to slow down, check the facts, and explain stories clearly.",
      approach:
        "Each post starts with research and source verification, then becomes a visual story designed to be read and understood on Instagram.",
      role: null,
      process: ["Research the story", "Verify sources and claims", "Design the visual narrative"],
      stack: null,
      outcomes: null,
    },
    links: [{ label: "Instagram", url: null }],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getNextProject(slug: string): Project {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length] ?? projects[0]!;
}
