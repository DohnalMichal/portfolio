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
    text: "A 3D model of my flat that switches the real lamps. I wrote the brief and directed up to twelve Claude Code agents at once.",
  },
];

export const WORK: Entry[] = [
  {
    name: "Custom Ink",
    when: "2026–now",
    text: "Senior Software Engineer. I build the AI-native layer of the design system: agentic workflows, MCP tooling and design-to-code context that help coding agents ship production-ready UI.",
  },
  {
    name: "Direct",
    when: "2024–2026",
    text: "Frontend Developer. I drove performance and modernization across customer-facing insurance products, through a company-wide rebrand, and built features for internal tools in Angular alongside React.",
  },
  {
    name: "Coders Lab",
    when: "2025",
    text: "Lecturer and Mentor. I empowered the next generation of engineers, demystifying the craft of modern web development through hands-on workshops and personal mentorship.",
  },
  {
    name: "MapTiler",
    when: "2022–2024",
    text: "Frontend Developer. I shaped complex, interactive mapping experiences across web and mobile, and scaled the component library behind them.",
  },
];
