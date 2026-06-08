"use client";

import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";

const projects = [
  {
    title: "Satisfaction Survey System",
    image:
      "https://media.tenor.com/2uyENRmiUt0AAAAC/coding.gif",
    tech: "PHP • MySQL • JavaScript",
    description:
      "Sistema de encuestas de satisfacción para pacientes con exportación Excel, reportes y dashboard administrativo.",
    github: "https://github.com/jade2803/Encuesta",
  },

  {
    title: "Cemetery Management System",
    image:
      "https://media.tenor.com/GfSX-u7VGM4AAAAC/coding.gif",
    tech: "NestJS • React • MySQL",
    description:
      "Sistema completo para la gestión del cementerio municipal con administración de registros y reportes.",
    github: "https://github.com/devjaes/cementery_web",
  },

  {
    title: "VetControl System",
    image:
      "https://media.tenor.com/rePDfDWO3XoAAAAd/hacking.gif",
    tech: "React • TypeScript • Vite",
    description:
      "Sistema web para gestión veterinaria desarrollado con React, TypeScript y Vite.",
    github:
      "https://github.com/jade2803/VetControl-Frontend",
  },

  {
    title: "Mobile Applications",
    image:
      "https://media.tenor.com/qJ5evVs-_uUAAAAC/coding.gif",
    tech: "Flutter • Android Studio",
    description:
      "Aplicaciones móviles desarrolladas para proyectos académicos y empresariales.",
    github:
      "https://github.com/jade2803/AplicacionMovil",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative py-24 px-6"
    >
      <div className="text-center mb-20">

        <span
          className="
            px-6 py-2
            rounded-full
            border border-purple-500/30
            bg-purple-500/10
            text-purple-300
          "
        >
          🚀 Portfolio
        </span>

        <h2
          className="
            mt-6
            text-5xl
            md:text-6xl
            font-black
            bg-gradient-to-r
            from-purple-400
            via-pink-400
            to-cyan-400
            text-transparent
            bg-clip-text
          "
        >
          Featured Projects
        </h2>

        <p className="text-gray-400 mt-4">
          Algunos proyectos desarrollados durante mi formación y experiencia profesional.
        </p>

      </div>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10">

        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            whileHover={{
              y: -10,
            }}
            className="
              group
              overflow-hidden
              rounded-3xl
              border
              border-purple-500/20
              bg-black/40
              backdrop-blur-xl
              shadow-[0_0_30px_rgba(168,85,247,0.15)]
            "
          >
            <div className="overflow-hidden">

              <img
                src={project.image}
                alt={project.title}
                className="
                  h-72
                  w-full
                  object-cover
                  transition-all
                  duration-700
                  group-hover:scale-110
                "
              />

            </div>

            <div className="p-8">

              <h3 className="text-3xl font-bold text-white">
                {project.title}
              </h3>

              <p className="text-purple-300 mt-2">
                {project.tech}
              </p>

              <p className="text-gray-400 mt-4 leading-relaxed">
                {project.description}
              </p>

              <div className="flex gap-4 mt-8">

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="
                    flex items-center gap-2
                    px-6 py-3
                    rounded-xl
                    bg-purple-600
                    hover:bg-purple-700
                    transition-all
                  "
                >
                  <FaGithub />
                  Ver Proyecto
                </a>

              </div>

            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}