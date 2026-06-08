"use client";

import { motion } from "framer-motion";

export default function Stats() {
  return (
    <section className="py-20">
      <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8">

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="glass p-10 rounded-3xl text-center"
        >
          <h2 className="text-6xl font-black text-purple-400">
            10+
          </h2>
          <p>Projects</p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="glass p-10 rounded-3xl text-center"
        >
          <h2 className="text-6xl font-black text-purple-400">
            3+
          </h2>
          <p>Years Learning</p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="glass p-10 rounded-3xl text-center"
        >
          <h2 className="text-6xl font-black text-purple-400">
            100%
          </h2>
          <p>Passion</p>
        </motion.div>

      </div>
    </section>
  );
}