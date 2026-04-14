"use client";

import { motion } from "framer-motion";
import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <section className="flex flex-col items-center justify-center text-center px-4 py-20">

      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-6xl font-bold text-primary"
      >
        Meet Your Next Journey 🚀
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-4 text-lg text-gray-600 max-w-xl"
      >
        AI-powered travel planning and hidden gems discovery.
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-6 flex gap-4"
      >
        <Button variant="accent">Start Planning</Button>
        <Button variant="outline">Explore Tours</Button>
      </motion.div>

    </section>
  );
}