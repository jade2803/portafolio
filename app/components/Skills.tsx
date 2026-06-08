"use client";

import { motion } from "framer-motion";

const skills = [
    {
        name: "Spring Boot",
        icon: "https://skillicons.dev/icons?i=spring",
        level: 90,
        category: "Backend",
    },
    {
        name: "NestJS",
        icon: "https://skillicons.dev/icons?i=nestjs",
        level: 85,
        category: "Backend",
    },
    {
        name: "React",
        icon: "https://skillicons.dev/icons?i=react",
        level: 85,
        category: "Frontend",
    },
    {
        name: "Next.js",
        icon: "https://skillicons.dev/icons?i=nextjs",
        level: 85,
        category: "Frontend",
    },
    {
        name: "Angular",
        icon: "https://skillicons.dev/icons?i=angular",
        level: 80,
        category: "Frontend",
    },
    {
        name: "Flutter",
        icon: "https://skillicons.dev/icons?i=flutter",
        level: 80,
        category: "Mobile",
    },
    {
        name: "MySQL",
        icon: "https://skillicons.dev/icons?i=mysql",
        level: 90,
        category: "Database",
    },
    {
        name: "Oracle",
        icon: "https://skillicons.dev/icons?i=postgres",
        level: 85,
        category: "Database",
    },
];



export default function Skills() {
    return (
        <section
            id="skills"
            className="min-h-screen py-24 px-6 relative"
        >
            <div className="text-center mb-20">

                <span
                    className="
          px-5 py-2
          rounded-full
          bg-purple-500/10
          border border-purple-500/30
          text-purple-300
        "
                >
                    🚀 Technologies
                </span>

                <h2
                    className="
          mt-6
          text-6xl
          font-black
          bg-gradient-to-r
          from-purple-400
          via-pink-400
          to-cyan-400
          text-transparent
          bg-clip-text
        "
                >
                    Tech Galaxy
                </h2>

                <p className="text-gray-400 mt-4">
                    Technologies I use to build modern solutions
                </p>

            </div>

            <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-8">

                {skills.map((skill, index) => (
                    <motion.div
                        key={index}
                        whileHover={{
                            scale: 1.05,
                            rotateY: 10,
                            rotateX: 10,
                        }}
                        className="
              relative
              overflow-hidden
              rounded-3xl
              bg-white/5
              backdrop-blur-xl
              border
              border-purple-500/20
              p-8
              shadow-xl
              hover:shadow-purple-500/40
            "
                    >
                        <div
                            className="
              absolute
              inset-0
              bg-gradient-to-br
              from-purple-600/10
              to-transparent
            "
                        />

                        <div className="relative z-10">

                            <img
                                src={skill.icon}
                                className="w-20 h-20 mx-auto mb-6"
                            />

                            <h3 className="text-2xl font-bold text-center">
                                {skill.name}
                            </h3>

                            <p className="text-purple-300 text-center mt-2">
                                {skill.category}
                            </p>

                            <div className="mt-6">

                                <div className="flex justify-between text-sm mb-2">
                                    <span>Level</span>
                                    <span>{skill.level}%</span>
                                </div>

                                <div className="w-full bg-gray-800 rounded-full h-3">

                                    <motion.div
                                        initial={{ width: 0 }}
                                        whileInView={{
                                            width: `${skill.level}%`,
                                        }}
                                        transition={{
                                            duration: 1,
                                        }}
                                        className="
                      h-3
                      rounded-full
                      bg-gradient-to-r
                      from-purple-500
                      to-pink-500
                    "
                                    />

                                </div>

                            </div>

                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="mt-24 text-center">

                <img
                    src="https://i.pinimg.com/originals/f2/42/ba/f242bac4512325947a7284b1afd4d32b.gif"
                    alt="Astronaut"
                    className="mx-auto w-52"
                />

                <h3
                    className="
      mt-6
      text-5xl
      font-black
      bg-gradient-to-r
      from-cyan-400
      via-purple-400
      to-pink-400
      text-transparent
      bg-clip-text
    "
                >
                    Exploring New Technologies
                </h3>

                <p className="text-gray-400 mt-4">
                    Always learning and building modern software solutions.
                </p>

            </div>

        </section>
    );
}