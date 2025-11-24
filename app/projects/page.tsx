// app/projects/page.tsx
import type { Metadata } from "next";
import { projects } from "@/lib/data";
import ProjectCard from "@/components/ProjectCard";

export const metadata: Metadata = {
  title: "Proyectos | Portafolio de Sergio Reyes Guerra",
  description:
    "Listado completo de proyectos desarrollados por Sergio Reyes Guerra.",
};

export default function ProjectsPage() {
  return (
    <main className="max-w-4xl mx-auto py-16 px-4">
      <h1 className="text-3xl font-bold mb-8">Todos los proyectos</h1>

      <div className="grid gap-8 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </main>
  );
}
