import type { Metadata } from "next";
import { ProjectsCards } from "@/components/ProjectsCards";
import { PROJECTS } from "@/data/projects";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Projects",
  description:
    "A collection of things that I built: a 3D twin of my flat that switches my real lamps, 3D visualizations with Three.js, AI-powered apps with Next.js and OpenAI, and this portfolio.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <main
      id="main-content"
      data-section="projects"
      className="min-h-screen antialiased"
    >
      <div className="relative mx-auto flex max-w-5xl flex-col justify-start px-8 md:mt-20">
        <h1 className="text-left font-bold text-gray-100 sm:text-xl md:text-4xl lg:h-24 lg:text-5xl">
          Projects
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-loose tracking-wide text-gray-400 md:text-base">
          A collection of things that I built.
        </p>
        <ProjectsCards items={PROJECTS} className="mt-10" headingLevel="h2" />
      </div>
    </main>
  );
}
