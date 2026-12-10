import { useMemo, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { LINKS } from "../data/books.js";

const TOPICS = ["A note to the author", "A school or institution invitation", "Media", "Something else"];
const TITLE = "Write to Jaya".split("");
const letters = { hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.25 } } };
const letter = { hidden: { opacity: 0, y: 28, filter: "blur(10px)" }, show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: "easeOut" } } };

const field = "w-full border-0 border-b-2 border-[#C98A3A]/60 bg-transparent px-1 py-2 font-read text-[18px] text-[#3A1A2B] outline-none transition-colors focus:border-[#E8458B]";
const label = "grid gap-1 font-ui text-[13px] font-semibold uppercase tracking-wider text-[#8A3F2B]";

const Mist = ({ bottom, dur }) => (
  <motion.div className="pointer-events-none absolute -left-[30%] h-[40%] w-[160%] blur-[18px]"
    style={{ bottom, background: "radial-gradient(ellipse at center,rgba(255,243,225,.55),transparent 70%)" }}
    animate={{ x: ["0%", "14%"] }} transition={{ duration: dur, repeat: Infinity, repeatType: "reverse", ease: "linear" }} />
);

// Rolled end of the scroll
const Roll = ({ className = "" }) => (
  <div aria-hidden="true" className={`relative z-10 -mx-3 h-7 rounded-full shadow-lg ${className}`}
    style={{ background: "linear-gradient(180deg,#A8541A 0%,#F2B652 28%,#FFE9B8 50%,#E39A32 72%,#9A4A15 100%)" }}>
    <span className="absolute -left-1 top-1/2 h-5 w-3 -translate-y-1/2 rounded-full bg-[#7A3A12]" />
    <span className="absolute -right-1 top-1/2 h-5 w-3 -translate-y-1/2 rounded-full bg-[#7A3A12]" />
  </div>
);

export default function Letter() {
  const reduce = useReducedMotion();
  const [f, setF] = useState({ name: "", email: "", topic: TOPICS[0], message: "", website: "" });
  const [st, setSt] = useState({ busy: false, ok: null, msg: "" });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const dew = useMemo(() => Array.from({ length: 14 }, () => ({
    left: Math.random() * 100, size: 3 + Math.random() * 6, dur: 12 + Math.random() * 14, delay: -Math.random() * 20
  })), []);

  async function submit(e) {
    e.preventDefault();
    setSt({ busy: true, ok: null, msg: "Sending..." });
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(f) });
      const d = await r.json().catch(() => ({ ok: false, error: "Something went wrong. Please try again." }));
      if (d.ok) { setSt({ busy: false, ok: true, msg: "Thank you. Your letter has been sent to Jaya." }); setF({ name: "", email: "", topic: TOPICS[0], message: "", website: "" }); }
      else setSt({ busy: false, ok: false, msg: d.error || "Something went wrong." });
    } catch { setSt({ busy: false, ok: false, msg: "No connection. Please check your internet and try again." }); }
  }

  return (
    <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.45 }} className="min-h-screen">
      {/* Hero scene */}
      <div className="relative h-[52vh] min-h-[360px] overflow-hidden text-[#FFF6E8]"
        style={{ background: "linear-gradient(180deg,#6A2BA0 0%,#E8458B 38%,#FF8A4A 72%,#FFC93C 100%)" }}>
        <motion.div className="absolute left-[12%] top-[22%] aspect-square w-[min(20vw,150px)] rounded-full"
          style={{ background: "radial-gradient(circle at 40% 35%,#FFFBE0,#FFC93C 55%,#FF7A45)", boxShadow: "0 0 80px 30px rgba(255,201,60,.55)" }}
          animate={reduce ? {} : { scale: [1, 1.08, 1], y: [0, -10, 0] }} transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }} />
        <motion.svg className="absolute bottom-0 left-[-6%] h-[58%] w-[112%]" viewBox="0 0 1440 400" preserveAspectRatio="none" aria-hidden="true"
          animate={reduce ? {} : { x: ["0%", "3%"] }} transition={{ duration: 30, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}>
          <path fill="#7A2FA8" d="M0 400V190L140 95l130 90 130-135 150 145 120-60 150 120 140-100 150 110 140-120 130 100L1440 125V400z" />
        </motion.svg>
        <Mist bottom="22%" dur={30} />
        <motion.svg className="absolute bottom-0 left-[-6%] h-[40%] w-[112%]" viewBox="0 0 1440 400" preserveAspectRatio="none" aria-hidden="true"
          animate={reduce ? {} : { x: ["0%", "-3%"] }} transition={{ duration: 24, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}>
          <path fill="#12809E" d="M0 400V200L160 90l140 120 150-100 130 110 150-80 140 110 170-100 140 90 120-60L1440 70V400z" />
        </motion.svg>
        <Mist bottom="6%" dur={38} />
        <svg className="absolute bottom-0 left-0 h-[20%] w-full" viewBox="0 0 1440 300" preserveAspectRatio="none" aria-hidden="true">
          <path fill="#0B3A4D" d="M0 300V140Q180 60 360 130T720 110T1080 140T1440 90V300z" />
        </svg>
        {dew.map((d, i) => (
          <motion.i key={i} className="absolute bottom-[-10px] rounded-full bg-[rgba(255,251,224,.85)]"
            style={{ left: `${d.left}%`, width: d.size, height: d.size }}
            animate={reduce ? {} : { y: "-48vh", opacity: [1, 1, 0] }} transition={{ duration: d.dur, repeat: Infinity, ease: "linear", delay: d.delay }} />
        ))}
        <div className="absolute inset-x-0 top-[34%] px-6 text-center sm:px-10">
          <motion.h1 className="font-display text-[clamp(44px,8vw,92px)] font-extrabold leading-none tracking-tight [text-shadow:0_4px_30px_rgba(60,20,80,.55)]"
            variants={letters} initial="hidden" animate="show" aria-label="Write to Jaya">
            {TITLE.map((c, i) => <motion.span key={i} variants={letter} className="inline-block" aria-hidden="true">{c === " " ? "\u00A0" : c}</motion.span>)}
          </motion.h1>
          <motion.p className="mx-auto mt-4 max-w-md font-ui text-[clamp(15px,2vw,19px)] font-medium" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 0.9 }}>
            Your letter goes straight to her inbox. She will reply by email.
          </motion.p>
        </div>
      </div>

      {/* Scroll */}
      <div className="mx-auto max-w-2xl px-6 pb-24 pt-14 sm:px-10">
        <motion.div initial={{ opacity: 0, y: 40, scaleY: 0.92 }} animate={{ opacity: 1, y: 0, scaleY: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }} style={{ transformOrigin: "top" }}>
          <Roll />
          <form onSubmit={submit} className="relative -my-3 grid gap-5 px-6 pb-10 pt-12 sm:px-10"
            style={{
              background: "linear-gradient(180deg,#FFF4D8 0%,#FFE9B8 55%,#FBD9A0 100%)",
              boxShadow: "inset 0 0 50px rgba(201,138,58,.35), 0 20px 40px rgba(60,20,80,.25)"
            }}>
            <span aria-hidden="true" className="pointer-events-none absolute right-6 top-8 select-none font-display text-5xl text-[#E8458B]/25">✦</span>
            <p className="m-0 font-read text-xl italic text-[#8A3F2B]">Dear Jaya,</p>

            <label className={label}>Your name
              <input className={field} required maxLength={100} autoComplete="name" value={f.name} onChange={set("name")} />
            </label>
            <label className={label}>Your email
              <input className={field} type="email" required maxLength={160} autoComplete="email" value={f.email} onChange={set("email")} />
            </label>
            <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={f.website} onChange={set("website")} style={{ position: "absolute", left: "-9999px", opacity: 0 }} />
            <label className={label}>This letter is about
              <select className={field} value={f.topic} onChange={set("topic")}>{TOPICS.map((t) => <option key={t}>{t}</option>)}</select>
            </label>
            <label className={label}>Your message
              <textarea className={`${field} resize-y border-b-0`} rows={6} required minLength={10} maxLength={4000} value={f.message} onChange={set("message")}
                style={{ lineHeight: "32px", backgroundImage: "repeating-linear-gradient(transparent,transparent 31px,rgba(201,138,58,.5) 31px,rgba(201,138,58,.5) 32px)" }} />
            </label>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <motion.button whileHover={{ scale: 1.05, rotate: -2 }} whileTap={{ scale: 0.95 }} disabled={st.busy} type="submit"
                className="rounded-full px-7 py-3 font-ui text-[15px] font-semibold text-[#FFF6E8] shadow-lg ring-2 ring-[#FFC93C]/60 disabled:opacity-60"
                style={{ background: "radial-gradient(circle at 35% 30%,#FF8A5C,#E8458B 55%,#A0225F)" }}>
                ✉ Seal &amp; send
              </motion.button>
              <a className="rounded-full border-2 border-[#C98A3A] px-5 py-2.5 font-ui text-[15px] font-semibold text-[#8A3F2B] transition-colors hover:bg-[#FFC93C]/40" target="_blank" rel="noopener noreferrer" href={LINKS.instagram}>Open Instagram</a>
              <a className="rounded-full border-2 border-[#C98A3A] px-5 py-2.5 font-ui text-[15px] font-semibold text-[#8A3F2B] transition-colors hover:bg-[#FFC93C]/40" target="_blank" rel="noopener noreferrer" href={LINKS.linkedin}>Open LinkedIn</a>
            </div>
            <AnimatePresence mode="wait">
              <motion.p key={st.msg} role="status" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                className={`m-0 min-h-6 font-ui text-[15px] font-semibold ${st.ok === false ? "text-[#C0392B]" : st.ok ? "text-[#0E7C6B]" : "text-[#8A3F2B]"}`}>{st.msg}</motion.p>
            </AnimatePresence>
          </form>
          <Roll />
        </motion.div>
      </div>
    </motion.section>
  );
}