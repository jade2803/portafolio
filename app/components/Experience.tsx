"use client";

import { motion } from "framer-motion";
import CountUp from "react-countup";
import Tilt from "react-parallax-tilt";

const experiences = [
  {
    year: "2025 - Actualidad",
    title: "SOLCA Núcleo de Tungurahua",
    icon: "🏥",
    desc: "Desarrollo de aplicaciones con Next.js, digitalización de procesos y mantenimiento de sistemas institucionales.",
    tech: ["Next.js", "TypeScript", "MySQL"],
    color: "from-pink-500 to-purple-600",
  },
  {
    year: "2024 - 2025",
    title: "Empresa Eléctrica Ambato",
    icon: "⚡",
    desc: "Desarrollo empresarial utilizando Spring Boot, Angular, Oracle y Flutter.",
    tech: ["Spring Boot", "Angular", "Oracle", "Flutter"],
    color: "from-cyan-500 to-blue-600",
  },
  {
    year: "2022 - 2023",
    title: "GAD Píllaro",
    icon: "🏛️",
    desc: "Sistema de Gestión de Cementerio utilizando NestJS, React y MySQL.",
    tech: ["NestJS", "React", "MySQL"],
    color: "from-purple-500 to-fuchsia-600",
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative py-32 overflow-hidden"
    >
      {/* Glow */}
      <div className="absolute left-0 top-0 w-[500px] h-[500px] bg-purple-700/20 blur-[180px]" />

      <div className="max-w-7xl mx-auto px-6">

        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="
            text-center
            text-6xl
            font-black
            mb-8
            bg-gradient-to-r
            from-purple-400
            to-cyan-400
            text-transparent
            bg-clip-text
          "
        >
          🚀 Career Journey
        </motion.h2>

        <p className="text-center text-gray-400 text-xl mb-20">
          Unlocking new levels through real-world experience
        </p>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-8 mb-24">

          <div className="glass rounded-3xl p-8 text-center">
            <h3 className="text-6xl font-black text-purple-400">
              <CountUp end={3} duration={3} />+
            </h3>
            <p className="text-gray-300 mt-2">
              Institutions
            </p>
          </div>

          <div className="glass rounded-3xl p-8 text-center">
            <h3 className="text-6xl font-black text-cyan-400">
              <CountUp end={10} duration={3} />+
            </h3>
            <p className="text-gray-300 mt-2">
              Projects
            </p>
          </div>

          <div className="glass rounded-3xl p-8 text-center">
            <h3 className="text-6xl font-black text-pink-400">
              <CountUp end={4} duration={3} />
            </h3>
            <p className="text-gray-300 mt-2">
              Years Learning
            </p>
          </div>

        </div>

        {/* Timeline */}
        <div className="relative">

          <div
            className="
              absolute
              left-1/2
              top-0
              -translate-x-1/2
              w-2
              h-full
              bg-gradient-to-b
              from-purple-500
              via-cyan-500
              to-pink-500
              rounded-full
            "
          />

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{
                opacity: 0,
                x: index % 2 === 0 ? -100 : 100,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              transition={{ duration: 0.8 }}
              className={`
                relative
                flex
                mb-20
                ${
                  index % 2 === 0
                    ? "justify-start"
                    : "justify-end"
                }
              `}
            >
              {/* Planet */}
              <div
                className="
                  absolute
                  left-1/2
                  top-10
                  -translate-x-1/2
                  z-20
                "
              >
                <div
                  className="
                    w-16
                    h-16
                    rounded-full
                    bg-gradient-to-r
                    from-purple-500
                    to-cyan-500
                    flex
                    items-center
                    justify-center
                    text-3xl
                    shadow-[0_0_40px_#8b5cf6]
                  "
                >
                  {exp.icon}
                </div>
              </div>

              <Tilt
                tiltMaxAngleX={12}
                tiltMaxAngleY={12}
                glareEnable={true}
                glareMaxOpacity={0.2}
              >
                <div
                  className="
                    w-[480px]
                    bg-white/5
                    backdrop-blur-xl
                    border
                    border-purple-500/20
                    rounded-3xl
                    p-8
                    hover:border-cyan-400
                    transition-all
                  "
                >
                  <span
                    className={`
                      inline-block
                      px-4 py-2
                      rounded-full
                      text-sm
                      font-bold
                      bg-gradient-to-r
                      ${exp.color}
                    `}
                  >
                    {exp.year}
                  </span>

                  <h3 className="text-3xl font-black mt-5">
                    {exp.title}
                  </h3>

                  <p className="text-gray-300 mt-4 leading-8">
                    {exp.desc}
                  </p>

                  <div className="flex flex-wrap gap-3 mt-6">
                    {exp.tech.map((tech) => (
                      <span
                        key={tech}
                        className="
                          px-4 py-2
                          rounded-full
                          bg-purple-600/20
                          border
                          border-purple-400/30
                          text-purple-300
                        "
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </Tilt>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}