import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BOOKS } from "../data/books.js";

export default function BookDialog({ id, onClose }) {
  const b = id == null ? null : BOOKS[id];
  useEffect(() => {
    if (!b) return;
    const k = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [b, onClose]);
  return (
    <AnimatePresence>
      {b && (
        <motion.div className="fixed inset-0 z-50 grid place-items-center bg-[rgba(10,34,48,.72)] p-4" onClick={onClose}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.div role="dialog" aria-modal="true" aria-label={b.title} onClick={(e) => e.stopPropagation()}
            initial={{ scale: 0.85, y: 40, rotate: -2 }} animate={{ scale: 1, y: 0, rotate: 0 }} exit={{ scale: 0.9, y: 20, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            className="w-full max-w-lg rounded-2xl bg-bg p-8 shadow-2xl">
            <div className="mb-4 h-2 rounded" style={{ background: b.color }} />
            <h3 className="font-display text-3xl font-bold leading-tight">{b.title}</h3>
            <p className="mt-1 font-ui text-sm text-mut">{[b.kind, b.year, b.isbn].filter(Boolean).join(", ")}</p>
            <p className="mt-4">{b.blurb}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {b.url && <a href={b.url} target="_blank" rel="noopener noreferrer" className="rounded-full bg-teal px-5 py-2.5 font-ui text-[15px] font-medium text-bg">Find this book</a>}
              <button onClick={onClose} className="rounded-full border border-line px-5 py-2.5 font-ui text-[15px] font-medium">Close</button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
