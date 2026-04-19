import { motion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

export function Card({
  children,
  className = "",
  ...props
}: HTMLMotionProps<"div"> & { children: ReactNode; className?: string }) {
  return (
    <motion.div
      className={`glass rounded-card p-6 ${className}`}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45 }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
