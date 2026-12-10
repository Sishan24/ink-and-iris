import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Page from "../components/Page.jsx";
import { BOOKS, KINDS } from "../data/books.js";

export default function Books({ openBook }) {
  const [kind, setKind] = useState("All");
  const list = BOOKS.filter((b) => kind === "All" || b.kind === kind);
  return (
    <Page title="The books" wide>
      <p className="font-ui text-sm text-mut">Six titles found in public listings. Select a book for details and where to find it.</p>
      <div className="my-6 flex flex-wrap gap-2" role="group" aria-label="Filter books">
        {KINDS.map((k) => (
          <button key={k} onClick={() => setKind(k)} aria-pressed={kind === k}
            className="relative rounded-full border border-line px-5 py-2 font-ui text-[15px] font-medium">
            {kind === k && <motion.span layoutId="chip" className="absolute inset-0 rounded-full bg-teal" />}
            <span className={`relative ${kind === k ? "text-bg" : ""}`}>{k}</span>
          </button>
        ))}
      </div>
      <motion.div layout className="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-5">
        <AnimatePresence mode="popLayout">
          {list.map((b, i) => (
            <motion.button key={b.id} layout onClick={() => openBook(b.id)}
              initial={{ opacity: 0, y: 30, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1, transition: { delay: i * 0.06 } }}
              exit={{ opacity: 0, scale: 0.9 }} whileHover={{ y: -8, rotate: -0.8 }} whileTap={{ scale: 0.97 }}
              className="flex min-h-[230px] flex-col gap-2 rounded-2xl bg-surf p-6 text-left">
              <span className="h-2 rounded" style={{ background: b.color }} />
              <small className="mt-2 font-ui text-[13px] font-medium text-mut">{[b.kind, b.year].filter(Boolean).join(", ")}</small>
              <h3 className="font-display text-2xl font-bold leading-tight">{b.title}</h3>
              <p className="text-[17px] text-mut">{b.blurb.split(". ")[0].replace(/\.$/, "")}.</p>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>
    </Page>
  );
}
