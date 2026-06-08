"use client";

import { motion } from "framer-motion";

import {
  FaGithub,
  FaLinkedin,
  FaWhatsapp,
  FaEnvelope,
  FaFilePdf,
} from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative py-32 overflow-hidden"
    >
      {/* Glow */}
      <div className="absolute left-0 top-0 w-[400px] h-[400px] bg-purple-700/20 blur-[180px]" />

      <div className="absolute right-0 bottom-0 w-[400px] h-[400px] bg-cyan-700/20 blur-[180px]" />

      <div className="max-w-7xl mx-auto px-6">

        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="
            text-center
            text-6xl
            font-black
            mb-6
            bg-gradient-to-r
            from-purple-400
            to-cyan-400
            bg-clip-text
            text-transparent
          "
        >
          🌌 Let's Connect
        </motion.h2>

        <p className="text-center text-gray-400 text-xl mb-20">
          Ready to collaborate on amazing projects
        </p>

        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
          >
            <div
              className="
                glass
                rounded-3xl
                p-10
                border
                border-purple-500/20
              "
            >
              <h3 className="text-4xl font-black mb-6">
                🚀 Let's Build Something Amazing
              </h3>

              <p className="text-gray-300 text-lg leading-8">
                Actualmente estoy abierta a
                oportunidades laborales,
                proyectos freelance,
                colaboraciones y nuevos retos
                tecnológicos.
              </p>

              <div className="mt-8 space-y-4">

                <a
                  href="mailto:jaderamirezmoreta@gmail.com"
                  className="
                    flex
                    items-center
                    gap-4
                    glass
                    p-4
                    rounded-2xl
                    hover:border-purple-400
                  "
                >
                  <FaEnvelope size={24} />
                  <span>
                    jaderamirezmoreta@gmail.com
                  </span>
                </a>

                <a
                  href="https://wa.me/593998030287"
                  target="_blank"
                  className="
                    flex
                    items-center
                    gap-4
                    glass
                    p-4
                    rounded-2xl
                    hover:border-green-400
                  "
                >
                  <FaWhatsapp size={24} />
                  <span>
                    WhatsApp Direct
                  </span>
                </a>

              </div>

              <a
                href="/CV_Jade_Ramirez.pdf"
                download
                className="
                  inline-flex
                  items-center
                  gap-3
                  mt-8
                  px-8
                  py-4
                  rounded-2xl
                  bg-gradient-to-r
                  from-purple-600
                  to-cyan-600
                  font-bold
                "
              >
                <FaFilePdf />
                Download CV
              </a>
            </div>
          </motion.div>

          {/* Right */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="text-center"
          >

            <img
              src="https://i.pinimg.com/originals/9e/a7/2e/9ea72ef078139ced289852e8a4ea0c5c.gif"
              className="w-[260px] mx-auto"
            />

            <div className="flex justify-center gap-8 mt-10">

              <button
                onClick={() => window.open("https://github.com/jade2803", "_blank")}
                className="
      text-5xl
      hover:text-purple-400
      hover:scale-125
      transition
      cursor-pointer
    "
              >
                <FaGithub />
              </button>

              <button
                onClick={() =>
                  window.open(
                    "https://www.linkedin.com/in/jade-ram%C3%ADrez-b5aa19380/",
                    "_blank"
                  )
                }
                className="
      text-5xl
      hover:text-cyan-400
      hover:scale-125
      transition
      cursor-pointer
    "
              >
                <FaLinkedin />
              </button>

            </div>

            <div className="grid grid-cols-3 gap-4 mt-12">

              <div className="glass rounded-2xl p-5">
                <h3 className="text-3xl font-black text-purple-400">
                  10+
                </h3>
                <p className="text-sm">
                  Projects
                </p>
              </div>

              <div className="glass rounded-2xl p-5">
                <h3 className="text-3xl font-black text-cyan-400">
                  4+
                </h3>
                <p className="text-sm">
                  Years Learning
                </p>
              </div>

              <div className="glass rounded-2xl p-5">
                <h3 className="text-3xl font-black text-pink-400">
                  B1
                </h3>
                <p className="text-sm">
                  English
                </p>
              </div>

            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}