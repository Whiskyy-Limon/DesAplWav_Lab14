// app/about/page.tsx
import type { Metadata } from "next";
import Image from "next/image";
import { personalInfo } from "@/lib/data";

export const metadata: Metadata = {
  title: "Sobre mí | Portafolio de Sergio Reyes Guerra",
  description:
    "Conoce más sobre la experiencia, formación y enfoque profesional de Sergio Reyes Guerra.",
};

export default function AboutPage() {
  return (
    <main className="max-w-4xl mx-auto py-16 px-4 grid gap-8 md:grid-cols-[1fr,2fr] items-start">
      <div className="flex justify-center">
        <Image
          src={personalInfo.avatar}
          alt={personalInfo.name}
          width={260}
          height={260}
          className="rounded-full object-cover"
          loading="lazy"
        />
      </div>

      <div>
        <h1 className="text-3xl font-bold mb-4">Sobre mí</h1>
        <p className="text-gray-300 mb-3">
          Soy {personalInfo.name}, desarrollador full stack con interés en crear
          aplicaciones web modernas, mantenibles y enfocadas en la experiencia
          de usuario.
        </p>
        <p className="text-gray-400 mb-3">
          Me gusta trabajar con tecnologías como React, Next.js, Node.js y
          bases de datos modernas, integrando buenas prácticas de arquitectura y
          SEO técnico.
        </p>
        <p className="text-gray-400">
          Actualmente sigo mejorando mis habilidades construyendo proyectos
          reales, aprendiendo sobre rendimiento, accesibilidad y despliegue en
          la nube.
        </p>
      </div>
    </main>
  );
}
