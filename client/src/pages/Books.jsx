import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BOOKS, KINDS } from "../data/books.js";

const TITLE = "The books".split("");
const letters = { hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.25 } } };
const letter = { hidden: { opacity: 0, y: 28, filter: "blur(10px)" }, show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: "easeOut" } } };

const Mist = ({ bottom, dur }) => (
  <motion.div className="pointer-events-none absolute -left-[30%] h-[40%] w-[160%] blur-[18px]"
    style={{ bottom, background: "radial-gradient(ellipse at center,rgba(251,235,221,.5),transparent 70%)" }}
    animate={{ x: ["0%", "14%"] }} transition={{ duration: dur, repeat: Infinity, repeatType: "reverse", ease: "linear" }} />
);

// Dark card background: deep plum -> midnight teal, tinted by the book's own colour
const cardBg = (c) =>
  `radial-gradient(120% 90% at 100% 0%, color-mix(in srgb, ${c} 38%, transparent), transparent 60%),
   linear-gradient(155deg, #2B1B4B 0%, #1B1338 45%, #0A2230 100%)`;

export default function Books({ openBook }) {
  const reduce = useReducedMotion();
  const [kind, setKind] = useState("All");
  const list = BOOKS.filter((b) => kind === "All" || b.kind === kind);
  const dew = useMemo(() => Array.from({ length: 14 }, () => ({
    left: Math.random() * 100, size: 3 + Math.random() * 6, dur: 12 + Math.random() * 14, delay: -Math.random() * 20
  })), []);

  return (
    <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.45 }} className="min-h-screen">
      {/* Hero scene */}
      <div className="relative h-[52vh] min-h-[360px] overflow-hidden text-[#FBEBDD]"
        style={{ background: "linear-gradient(180deg,#1B1338 0%,#4A2260 40%,#B04A4F 82%,#F0B33A 100%)" }}>
        <motion.div className="absolute left-[12%] top-[24%] aspect-square w-[min(18vw,130px)] rounded-full"
          style={{ background: "radial-gradient(circle at 40% 35%,#FFF3D0,#F0B33A 55%,#E0573F)", boxShadow: "0 0 70px 24px rgba(240,179,58,.4)" }}
          animate={reduce ? {} : { scale: [1, 1.08, 1], y: [0, -10, 0] }} transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }} />
        <motion.svg className="absolute bottom-0 left-[-6%] h-[58%] w-[112%]" viewBox="0 0 1440 400" preserveAspectRatio="none" aria-hidden="true"
          animate={reduce ? {} : { x: ["0%", "3%"] }} transition={{ duration: 30, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}>
          <path fill="#3A1A52" d="M0 400V180L140 90l130 90 130-130 150 150 120-60 150 120 140-100 150 110 140-120 130 100L1440 120V400z" />
        </motion.svg>
        <Mist bottom="20%" dur={30} />
        <motion.svg className="absolute bottom-0 left-[-6%] h-[40%] w-[112%]" viewBox="0 0 1440 400" preserveAspectRatio="none" aria-hidden="true"
          animate={reduce ? {} : { x: ["0%", "-3%"] }} transition={{ duration: 24, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}>
          <path fill="#14607F" d="M0 400V200L160 90l140 120 150-100 130 110 150-80 140 110 170-100 140 90 120-60L1440 70V400z" />
        </motion.svg>
        <Mist bottom="6%" dur={38} />
        <svg className="absolute bottom-0 left-0 h-[20%] w-full" viewBox="0 0 1440 300" preserveAspectRatio="none" aria-hidden="true">
          <path fill="#0A2230" d="M0 300V140Q180 60 360 130T720 110T1080 140T1440 90V300z" />
        </svg>
        {dew.map((d, i) => (
          <motion.i key={i} className="absolute bottom-[-10px] rounded-full bg-[rgba(255,243,208,.75)]"
            style={{ left: `${d.left}%`, width: d.size, height: d.size }}
            animate={reduce ? {} : { y: "-48vh", opacity: [1, 1, 0] }} transition={{ duration: d.dur, repeat: Infinity, ease: "linear", delay: d.delay }} />
        ))}
        <div className="absolute inset-x-0 top-[34%] px-6 text-center sm:px-10">
          <motion.h1 className="font-display text-[clamp(44px,8vw,92px)] font-extrabold leading-none tracking-tight [text-shadow:0_4px_30px_rgba(43,27,75,.6)]"
            variants={letters} initial="hidden" animate="show" aria-label="The books">
            {TITLE.map((c, i) => <motion.span key={i} variants={letter} className="inline-block" aria-hidden="true">{c === " " ? "\u00A0" : c}</motion.span>)}
          </motion.h1>
          <motion.p className="mx-auto mt-4 max-w-md font-ui text-[clamp(15px,2vw,19px)] font-medium" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 0.9 }}>
            Six islands of ink. Pick one and land.
          </motion.p>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 pb-20 pt-12 sm:px-10">
        <p className="text-center font-ui text-sm text-mut">Six titles found in public listings. Select a book for details and where to find it.</p>

        {/* Filters */}
        <div className="my-8 flex flex-wrap justify-center gap-2" role="group" aria-label="Filter books">
          {KINDS.map((k) => (
            <button key={k} onClick={() => setKind(k)} aria-pressed={kind === k}
              className="relative rounded-full border border-line px-5 py-2 font-ui text-[15px] font-medium transition-colors hover:border-teal">
              {kind === k && (
                <motion.span layoutId="chip" className="absolute inset-0 rounded-full"
                  style={{ background: "linear-gradient(135deg,#14607F,#2B1B4B)" }} />
              )}
              <span className={`relative ${kind === k ? "text-[#FBEBDD]" : ""}`}>{k}</span>
            </button>
          ))}
        </div>

        {/* Cards */}
        <motion.div layout className="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-5">
          <AnimatePresence mode="popLayout">
            {list.map((b, i) => (
              <motion.button key={b.id} layout onClick={() => openBook(b.id)}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1, transition: { delay: i * 0.06 } }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ y: -8, rotate: -0.8 }} whileTap={{ scale: 0.97 }}
                className="group relative flex min-h-[250px] flex-col gap-2 overflow-hidden rounded-2xl p-6 text-left text-[#FBEBDD] shadow-lg ring-1 ring-white/10 transition-shadow hover:shadow-2xl"
                style={{ background: cardBg(b.color) }}>
                {/* glow */}
                <span aria-hidden="true" className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-40 blur-2xl transition-opacity group-hover:opacity-70"
                  style={{ background: b.color }} />
                {/* big faded index */}
                <span aria-hidden="true" className="pointer-events-none absolute bottom-[-18px] right-3 select-none font-display text-[96px] font-extrabold leading-none text-white/[0.06]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="relative h-1.5 w-14 rounded-full" style={{ background: `linear-gradient(90deg,${b.color},#F0B33A)` }} />
                <small className="relative mt-2 font-ui text-[13px] font-medium text-[#FBEBDD]/70">{[b.kind, b.year].filter(Boolean).join(", ")}</small>
                <h3 className="relative font-display text-2xl font-bold leading-tight">{b.title}</h3>
                <p className="relative text-[17px] text-[#FBEBDD]/75">{b.blurb.split(". ")[0].replace(/\.$/, "")}.</p>
                <span className="relative mt-auto font-ui text-sm font-semibold text-[#F0B33A] opacity-0 transition-opacity group-hover:opacity-100">Open →</span>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.section>
  );
}