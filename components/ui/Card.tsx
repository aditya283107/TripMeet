"use client";

import { motion } from "framer-motion";

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export default function Card({ children, className }: CardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.4 }}
      className={`bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-md hover:shadow-xl transition ${className}`}
    >
      {children}
    </motion.div>
  );
}