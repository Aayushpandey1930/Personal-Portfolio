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
      "A travel planning platform designed to help travellers discover destinations, explore curated itineraries and plan trips through a responsive interface.",
    tags: ["Product design", "React", "TypeScript", "Travel planning"],
    visual: "touraddict",
    caseStudy: {
      problem:
        "Travellers need a clear way to discover destinations and compare trip options while planning their next journey.",
      approach:
        "The interface combines destination discovery, trip details and a travel planner with responsive layouts and clear navigation.",
      role: null,
      process: ["Organize destination and itinerary information", "Design responsive discovery cards", "Build a trip planner with destination, date and guest inputs"],
      stack: ["React", "TypeScript", "Tailwind CSS", "TanStack Start"],
      outcomes: null,
    },
    links: [{ label: "Live demo", url: null }],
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
