// app/projects/[slug]/page.tsx
import type { Metadata } from "next";
import { projects, personalInfo } from "@/lib/data";
import { notFound } from "next/navigation";

// 🧠 SEO dinámico para cada proyecto
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: "Proyecto no encontrado | Portafolio de Sergio Reyes Guerra",
    };
  }

  const baseUrl = personalInfo.siteUrl || "https://tuportafolio.com";
  const url = `${baseUrl}/projects/${project.slug}`;

  return {
    title: `${project.title} | Portafolio de ${personalInfo.name}`,
    description: project.description,
    openGraph: {
      title: `${project.title} | Portafolio de ${personalInfo.name}`,
      description: project.description,
      url,
      type: "article",
      images: [
        {
          url: project.image,
          alt: project.title,
        },
      ],
    },
  };
}

// 🖼️ Página de detalle del proyecto
export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="max-w-3xl mx-auto py-16 px-4">
      <img
        src={project.image}
        alt={project.title}
        className="rounded-xl mb-6 object-cover max-h-96 w-full"
      />

      <h1 className="text-4xl font-bold mb-3">{project.title}</h1>

      <p className="text-gray-300 mb-4">{project.description}</p>

      <div className="flex flex-wrap gap-2 mb-6">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="px-3 py-1 bg-gray-800 rounded-full text-sm"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="flex gap-4">
        {project.demoUrl && (
          <a
            href={project.demoUrl}
            target="_blank"
            className="underline"
          >
            Ver Demo
          </a>
        )}

        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            className="underline"
          >
            Código en GitHub
          </a>
        )}
      </div>
    </main>
  );
}
