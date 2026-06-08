"use client";

import { motion } from "framer-motion";
import CountUp from "react-countup";
import Tilt from "react-parallax-tilt";

const certificates = [
  {
    title: "Node.js API Development",
    issuer: "CEII UCA",
    icon: "🚀",
    color: "from-green-500 to-emerald-600",
    description:
      "Development of REST APIs using Node.js and backend best practices.",
  },
  {
    title: "Google Career Certificates",
    issuer: "Google",
    icon: "🏆",
    color: "from-blue-500 to-cyan-600",
    description:
      "Professional training focused on technology and digital skills.",
  },
  {
    title: "Programming Contest",
    issuer: "Universidad Técnica de Ambato",
    icon: "💻",
    color: "from-purple-500 to-pink-600",
    description:
      "Participation in university programming competitions and problem solving.",
  },
  {
    title: "Cemetery Management System",
    issuer: "GAD Píllaro",
    icon: "⚡",
    color: "from-orange-500 to-red-600",
    description:
      "Recognition for participation in the development of the municipal management system.",
  },
];

export default function Certificates() {
  return (
    <section
      id="certificates"
      className="relative py-32 overflow-hidden"
    >
      {/* Glow Background */}
      <div className="absolute left-0 top-0 w-[400px] h-[400px] bg-purple-700/20 blur-[160px]" />
      <div className="absolute right-0 bottom-0 w-[400px] h-[400px] bg-cyan-700/20 blur-[160px]" />

      <div className="max-w-7xl mx-auto px-6">

        {/* Title */}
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
          🏅 Achievements & Certifications
        </motion.h2>

        <p className="text-center text-gray-400 text-xl mb-16">
          Milestones collected throughout my learning journey
        </p>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-8 mb-24">

          <div className="glass rounded-3xl p-8 text-center">
            <h3 className="text-6xl font-black text-purple-400">
              <CountUp end={4} duration={3} />+
            </h3>

            <p className="text-gray-300 mt-3">
              Certifications
            </p>
          </div>

          <div className="glass rounded-3xl p-8 text-center">
            <h3 className="text-6xl font-black text-cyan-400">
              <CountUp end={2} duration={3} />+
            </h3>

            <p className="text-gray-300 mt-3">
              Institutions
            </p>
          </div>

          <div className="glass rounded-3xl p-8 text-center">
            <h3 className="text-6xl font-black text-pink-400">
              <CountUp end={1} duration={3} />
            </h3>

            <p className="text-gray-300 mt-3">
              National Contest
            </p>
          </div>

        </div>

        {/* Certificates Grid */}
        <div className="grid md:grid-cols-2 gap-10">

          {certificates.map((cert, index) => (
            <motion.div
              key={index}
              initial={{
                opacity: 0,
                y: 80,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.8,
              }}
            >
              <Tilt
                glareEnable={true}
                glareMaxOpacity={0.2}
                tiltMaxAngleX={12}
                tiltMaxAngleY={12}
              >
                <div
                  className="
                    glass
                    rounded-3xl
                    p-8
                    border
                    border-purple-500/20
                    hover:border-cyan-400
                    transition-all
                    h-full
                  "
                >
                  <div
                    className={`
                      w-20
                      h-20
                      rounded-full
                      flex
                      items-center
                      justify-center
                      text-4xl
                      bg-gradient-to-r
                      ${cert.color}
                      shadow-lg
                    `}
                  >
                    {cert.icon}
                  </div>

                  <h3 className="text-3xl font-black mt-6">
                    {cert.title}
                  </h3>

                  <p className="text-purple-300 mt-2 font-semibold">
                    {cert.issuer}
                  </p>

                  <p className="text-gray-400 mt-5 leading-7">
                    {cert.description}
                  </p>
                </div>
              </Tilt>
            </motion.div>
          ))}

        </div>

        {/* Bottom Animation */}
        <div className="text-center mt-24">

          <img
            src="https://media.tenor.com/lNtmoshuUI8AAAAj/badge-award.gif"
            className="mx-auto w-40"
            alt="Awards"
          />

          <h3 className="text-4xl font-black mt-6 bg-gradient-to-r from-purple-400 to-cyan-400 text-transparent bg-clip-text">
            Keep Learning. Keep Growing.
          </h3>

        </div>

      </div>
    </section>
  );
}