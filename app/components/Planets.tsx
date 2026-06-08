"use client";

import { motion } from "framer-motion";

export default function Planets() {
  return (
    <>
      <motion.img
        src="https://cdn-icons-png.flaticon.com/512/3212/3212608.png"
        className="fixed top-20 left-20 w-32 opacity-60 z-0"
        animate={{
          y: [0, -20, 0],
          rotate: [0, 360],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
        }}
      />

      <motion.img
        src="https://cdn-icons-png.flaticon.com/512/2909/2909767.png"
        className="fixed bottom-20 right-10 w-44 opacity-60 z-0"
        animate={{
          y: [0, 20, 0],
          rotate: [360, 0],
        }}
        transition={{
          duration: 40,
          repeat: Infinity,
        }}
      />
    </>
  );
}