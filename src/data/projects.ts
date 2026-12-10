import {
  siClaude,
  siJavascript,
  siNextdotjs,
  siOpenai,
  siPrisma,
  siReact,
  siTailwindcss,
  siThreedotjs,
  siTypescript,
  siVite,
} from "simple-icons/icons";

export const PROJECTS = [
  {
    title: "My Home in 3D",
    description:
      "A low-poly 3D twin of my flat that is also my light remote. It follows the real sun and weather, and it switches my real IKEA and TP-Link lamps through a small bridge at home. I built it in a week by directing Claude Code and its subagents.",
    article: "/blog/building-a-3d-twin-of-my-flat-with-ai",
    icons: [siThreedotjs, siNextdotjs, siReact, siTypescript, siClaude],
  },
  {
    title: "Klipsch RP-5000F II Ebony",
    description:
      "A Three.js visualization of the Klipsch RP-5000F II Ebony floor-standing speaker that I have at home. It has a speaker cabinet with an ebony wood texture, a beveled rubber grille, and dual woofers with brushed copper cones. Orbit controls let you explore it in 3D, and a debug GUI lets you tweak lights, materials and geometry.",
    link: "https://klipsch-speaker.vercel.app/",
    github: "https://github.com/DohnalMichal/klipsch-speaker",
    icons: [siThreedotjs, siVite, siJavascript],
  },
  {
    title: "AI Mood Journal",
    description:
      "A Next.js application, powered by OpenAI, for tracking daily emotions and experiences through journal entries. It includes sentiment analysis, question answering, and graphical visualization.",
    link: "https://ai-mood-journal-psi.vercel.app/",
    github: "https://github.com/DohnalMichal/ai-mood-journal",
    icons: [
      siNextdotjs,
      siOpenai,
      siTypescript,
      siTailwindcss,
      siReact,
      siPrisma,
    ],
  },
  {
    title: "Personal Portfolio",
    description:
      "My personal portfolio website, built with Next.js and Tailwind CSS.",
    github: "https://github.com/DohnalMichal/portfolio",
    icons: [siNextdotjs, siReact, siTailwindcss, siTypescript],
  },
];
