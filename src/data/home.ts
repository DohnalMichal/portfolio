export type Entry = {
  name: string;
  /** Years, or nothing. */
  when?: string;
  href?: string;
  text: string;
};

export const PROJECTS: Entry[] = [
  {
    name: "My Home in 3D",
    when: "2026",
    href: "/blog/building-a-3d-twin-of-my-flat-with-ai",
    text: "A 3D model of my flat that switches the real lamps. I wrote the brief and directed up to twelve Claude Code agents at once. It took a week.",
  },
  {
    name: "AI Mood Journal",
    href: "https://ai-mood-journal-psi.vercel.app/",
    text: "A journal that reads the mood of each entry and answers questions about them. Next.js and OpenAI.",
  },
];

export const WORK: Entry[] = [
  {
    name: "Custom Ink",
    when: "2026–now",
    text: "Senior Software Engineer. I connected the design system to AI coding assistants through Figma Code Connect and our MCP server, so they can find the right component.",
  },
  {
    name: "Direct",
    when: "2024–2026",
    text: "Frontend Developer. I built insurance forms in React and Next.js, and cut their loading time (LCP) by 55%.",
  },
  {
    name: "MapTiler",
    when: "2022–2024",
    text: "Frontend Developer. I helped build an online map editor and a Progressive Web App.",
  },
];
