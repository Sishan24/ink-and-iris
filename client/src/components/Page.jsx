import { motion } from "framer-motion";
// Wraps every inner page: fades and rises in, drifts out.
export default function Page({ title, children, wide }) {
  return (
    <motion.section initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.45, ease: "easeOut" }} className="min-h-screen">
      <div className={`mx-auto px-4 pb-16 pt-28 sm:px-10 ${wide ? "max-w-5xl" : "max-w-4xl"}`}>
        <h2 className="mb-6 font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl">{title}</h2>
        {children}
      </div>
    </motion.section>
  );
}
