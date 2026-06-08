"use client";

import { motion } from "framer-motion";
import { FaWhatsapp, FaDownload } from "react-icons/fa";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden flex items-center">

      {/* Fondo Espacial */}

      <div id="hero" className="absolute inset-0 bg-[#080312]" />

      {/* Planeta 1 */}

      <motion.div
        animate={{
          y: [0, -20, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
        }}
        className="
        absolute
        w-64
        h-64
        rounded-full
        bg-purple-700/30
        blur-3xl
        top-20
        left-20
      "
      />

      {/* Planeta 2 */}

      <motion.div
        animate={{
          y: [0, 25, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
        }}
        className="
        absolute
        w-80
        h-80
        rounded-full
        bg-indigo-700/30
        blur-3xl
        bottom-10
        right-10
      "
      />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-10 items-center relative z-10">

        {/* Texto */}

        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >


          <h1 className="text-6xl lg:text-8xl font-black mt-6 leading-tight">
            Jade
            <span className="block bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
              Ramírez
            </span>
          </h1>

          <p className="text-xl text-gray-300 mt-6">
            Software Engineer · Full Stack Developer · Mobile Developer
          </p>

          <p className="text-gray-400 mt-4 max-w-xl">
            Desarrollo aplicaciones web, móviles y empresariales
            utilizando tecnologías modernas para construir soluciones
            innovadoras y escalables.
          </p>

          <div className="flex flex-wrap gap-4 mt-10">

            <a
              href="/cv/CV_Jade_Ramirez.pdf"
              download
              className="
                flex items-center gap-2
                px-8 py-4
                rounded-2xl
                bg-purple-600
                hover:bg-purple-700
                transition
              "
            >
              <FaDownload />
              Descargar CV
            </a>

            <a
              href="https://wa.me/593998030287?text=Hola%20Jade,%20vi%20tu%20portafolio"
              target="_blank"
              className="
                flex items-center gap-2
                px-8 py-4
                rounded-2xl
                border border-green-500
                hover:bg-green-500/20
                transition
              "
            >
              <FaWhatsapp />
              WhatsApp
            </a>
          </div>
        </motion.div>

        {/* Avatar */}

        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 2, 0, -2, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
          }}
        >
          <img
            src="https://cdn.dribbble.com/users/1787323/screenshots/10091971/media/d43c019bfeff34be8816481e843ea8c1.png"
            alt="Developer"
            className="
              w-[450px]
              mx-auto
              drop-shadow-[0_0_40px_rgba(168,85,247,0.8)]
            "
          />
        </motion.div>
      </div>
    </section>
  );
}