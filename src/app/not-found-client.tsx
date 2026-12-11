"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import HeroTreeline from "@/Components/seasonal/christmas/HeroTreeline";
import SantaSleigh from "@/Components/seasonal/christmas/SantaSleigh";
import SantaHat from "@/Components/seasonal/christmas/SantaHat";
import { useChristmas } from "@/Components/seasonal/christmas/ChristmasContext";

export default function NotFoundClient() {
  const { decor } = useChristmas();

  return (
    <div className="relative overflow-hidden min-h-screen min-h-svh flex flex-col items-center justify-center px-6 text-center">
      <HeroTreeline />
      <SantaSleigh />

      <motion.h1
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`relative z-10 font-bold text-white mb-4 ${decor ? "text-8xl sm:text-9xl" : "text-6xl"}`}
      >
        4<span className="relative inline-block">0<SantaHat variant="lost" /></span>4
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1, duration: 0.5 }}
        className="relative z-10 text-lg text-gray-300 mb-8 max-w-md"
      >
        {decor
          ? "Looks like this page got lost in the snow. Even Santa couldn’t find it on his list."
          : "Oops! The page you’re looking for doesn’t exist."}
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="relative z-10 flex flex-col sm:flex-row gap-4 justify-center items-center"
      >
        <Link
          href="/"
          className="xmas-btn inline-block bg-[var(--primaryColor)] text-white px-6 py-3 rounded-full font-medium shadow-md hover:opacity-90 transition-colors"
        >
          Back to Home
        </Link>
        <Link
          href="/blogs"
          className="xmas-btn inline-block border border-[var(--primaryColor)] text-[var(--primaryColor)] hover:text-white px-6 py-3 rounded-full font-medium hover:bg-[var(--primaryColor)] transition-all duration-300"
        >
          Read Blogs
        </Link>
      </motion.div>
    </div>
  );
}
