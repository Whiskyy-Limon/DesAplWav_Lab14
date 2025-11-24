import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/types";

interface Props {
  project: Project;
}

export default function ProjectCard({ project }: Props) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="border border-gray-800 p-5 rounded-xl block hover:bg-gray-900 transition"
    >
      <div className="relative w-full h-56 mb-4 overflow-hidden rounded-lg">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover"
          loading="lazy"
        />
      </div>

      <h2 className="text-xl font-semibold">{project.title}</h2>
      <p className="text-gray-400 mt-1 line-clamp-2">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-2 mt-3">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="px-2 py-1 bg-gray-800 rounded text-xs"
          >
            {tech}
          </span>
        ))}
      </div>
    </Link>
  );
}
