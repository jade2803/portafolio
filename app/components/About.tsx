"use client";

import { motion } from "framer-motion";
import CountUp from "react-countup";

export default function About() {
    return (
        <section
            id="about"
            className="relative py-32 overflow-hidden"
        >
            {/* Glow Effects */}

            <div className="absolute top-20 left-20 w-72 h-72 bg-purple-600/20 rounded-full blur-[120px]" />

            <div className="absolute bottom-20 right-20 w-72 h-72 bg-cyan-500/20 rounded-full blur-[120px]" />

            <div className="max-w-7xl mx-auto px-6">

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
                        👨‍🚀 Developer Profile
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
                        About Me
                    </h2>

                </div>

                <div className="grid lg:grid-cols-2 gap-14 items-center">

                    {/* Left */}

                    <motion.div
                        initial={{ opacity: 0, x: -80 }}
                        whileInView={{ opacity: 1, x: 0 }}
                    >
                        <div
                            className="
                p-10
                rounded-[40px]
                bg-white/5
                backdrop-blur-xl
                border
                border-purple-500/20
              "
                        >

                            <div className="flex items-center gap-5">

                                <img
                                    src="https://i.pinimg.com/originals/79/9e/0d/799e0d7779f6ea6c3a89885ff60c55af.gif"
                                    className="w-[320px] mx-auto"
                                />

                                <div>

                                    <h3 className="text-3xl font-bold">
                                        Jade Ramírez
                                    </h3>

                                    <p className="text-purple-300">
                                        Software Engineer
                                    </p>

                                </div>

                            </div>

                            <p className="mt-8 text-gray-300 leading-8 text-lg">

                                Estudiante de Ingeniería en Software con experiencia en desarrollo Full Stack, aplicaciones móviles y sistemas empresariales.

                                He participado en proyectos para SOLCA, Empresa Eléctrica Ambato y GAD Píllaro desarrollando soluciones modernas con tecnologías web y móviles.

                            </p>

                            <div className="flex flex-wrap gap-3 mt-8">

                                <span className="px-4 py-2 rounded-full bg-purple-500/20">
                                    Spring Boot
                                </span>

                                <span className="px-4 py-2 rounded-full bg-purple-500/20">
                                    NestJS
                                </span>

                                <span className="px-4 py-2 rounded-full bg-purple-500/20">
                                    React
                                </span>

                                <span className="px-4 py-2 rounded-full bg-purple-500/20">
                                    Flutter
                                </span>

                            </div>

                        </div>
                    </motion.div>

                    {/* Right */}

                    <motion.div
                        initial={{ opacity: 0, x: 80 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        className="grid grid-cols-2 gap-6"
                    >

                        <div className="glass rounded-3xl p-8 text-center">

                            <h3 className="text-6xl font-black text-purple-400">

                                <CountUp end={15} duration={3} />+

                            </h3>

                            <p>Projects</p>

                        </div>

                        <div className="glass rounded-3xl p-8 text-center">

                            <h3 className="text-6xl font-black text-cyan-400">

                                <CountUp end={3} duration={3} />+

                            </h3>

                            <p>Institutions</p>

                        </div>

                        <div className="glass rounded-3xl p-8 text-center">

                            <h3 className="text-6xl font-black text-pink-400">

                                <CountUp end={12} duration={3} />+

                            </h3>

                            <p>Technologies</p>

                        </div>

                        <div className="glass rounded-3xl p-8 text-center">

                            <h3 className="text-6xl font-black text-green-400">
                                B1
                            </h3>

                            <p>English</p>

                        </div>

                    </motion.div>

                </div>

                {/* Career Path */}

                <div className="mt-24">

                    <h3
                        className="
              text-center
              text-4xl
              font-black
              mb-12
              text-purple-300
            "
                    >
                        🚀 Career Journey
                    </h3>

                    <div className="grid md:grid-cols-3 gap-6">

                        <div className="glass p-6 rounded-3xl">
                            <h4 className="font-bold text-xl">
                                🎓 UTA
                            </h4>
                            <p className="text-gray-400 mt-2">
                                Software Engineering
                            </p>
                        </div>

                        <div className="glass p-6 rounded-3xl">
                            <h4 className="font-bold text-xl">
                                ⚡ Empresa Eléctrica
                            </h4>
                            <p className="text-gray-400 mt-2">
                                Software Development Intern
                            </p>
                        </div>

                        <div className="glass p-6 rounded-3xl">
                            <h4 className="font-bold text-xl">
                                🏥 SOLCA
                            </h4>
                            <p className="text-gray-400 mt-2">
                                Systems Area Intern
                            </p>
                        </div>

                    </div>

                </div>

            </div>
        </section>
    );
}