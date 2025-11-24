// app/page.tsx
import { personalInfo, projects } from "@/lib/data";
import ProjectCard from "@/components/ProjectCard";

export default function HomePage() {
  const featured = projects.filter((p) => p.featured);

  return (
    <main className="max-w-4xl mx-auto py-20 px-4">
      {/* Información personal */}
      <section className="mb-16 text-center">
        <img
          src={personalInfo.avatar}
          alt={personalInfo.name}
          className="w-28 h-28 rounded-full mx-auto mb-6 object-cover"
        />

        <h1 className="text-4xl font-bold">{personalInfo.name}</h1>
        <h2 className="text-xl text-gray-400 mt-1">{personalInfo.title}</h2>

        <p className="mt-4 text-gray-300 max-w-2xl mx-auto">
          {personalInfo.description}
        </p>

        <div className="flex justify-center gap-6 mt-6">
          <a href={personalInfo.github} target="_blank" className="underline">
            GitHub
          </a>
          <a href={personalInfo.linkedin} target="_blank" className="underline">
            LinkedIn
          </a>
          <a href={`mailto:${personalInfo.email}`} className="underline">
            Email
          </a>
        </div>
      </section>

      {/* Proyectos Destacados */}
      <section>
        <h3 className="text-2xl font-semibold mb-6">Proyectos destacados</h3>

        <div className="grid gap-8 md:grid-cols-2">
          {featured.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>
    </main>
  );
}
