import { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";

const TITLE = "Education".split("");
const letters = { hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.25 } } };
const letter = { hidden: { opacity: 0, y: 28, filter: "blur(10px)" }, show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: "easeOut" } } };

const TOPICS = ["School leadership", "Curriculum planning", "Teaching English", "Shakespeare"];

const Mist = ({ bottom, dur }) => (
  <motion.div className="pointer-events-none absolute -left-[30%] h-[40%] w-[160%] blur-[18px]"
    style={{ bottom, background: "radial-gradient(ellipse at center,rgba(255,243,225,.55),transparent 70%)" }}
    animate={{ x: ["0%", "14%"] }} transition={{ duration: dur, repeat: Infinity, repeatType: "reverse", ease: "linear" }} />
);

const rise = (delay) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-40px" },
  transition: { duration: 0.7, delay, ease: "easeOut" }
});

export default function Education({ openBook }) {
  const reduce = useReducedMotion();
  const dew = useMemo(() => Array.from({ length: 14 }, () => ({
    left: Math.random() * 100, size: 3 + Math.random() * 6, dur: 12 + Math.random() * 14, delay: -Math.random() * 20
  })), []);

  return (
    <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.45 }} className="min-h-screen">
      {/* Hero scene */}
      <div className="relative h-[52vh] min-h-[360px] overflow-hidden text-[#FFF6E8]"
        style={{ background: "linear-gradient(180deg,#0E7C9B 0%,#2FB5A8 30%,#F6A63A 68%,#FF6B4A 100%)" }}>
        <motion.div className="absolute right-[12%] top-[22%] aspect-square w-[min(20vw,150px)] rounded-full"
          style={{ background: "radial-gradient(circle at 40% 35%,#FFFBE0,#FFC93C 55%,#FF7A45)", boxShadow: "0 0 80px 30px rgba(255,201,60,.55)" }}
          animate={reduce ? {} : { scale: [1, 1.08, 1], y: [0, -10, 0] }} transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }} />
        <motion.svg className="absolute bottom-0 left-[-6%] h-[58%] w-[112%]" viewBox="0 0 1440 400" preserveAspectRatio="none" aria-hidden="true"
          animate={reduce ? {} : { x: ["0%", "-3%"] }} transition={{ duration: 30, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}>
          <path fill="#8A3FB0" d="M0 400V200L130 100l120 90 140-140 140 150 120-60 160 120 130-100 150 110 140-120 130 100L1440 130V400z" />
        </motion.svg>
        <Mist bottom="22%" dur={30} />
        <motion.svg className="absolute bottom-0 left-[-6%] h-[40%] w-[112%]" viewBox="0 0 1440 400" preserveAspectRatio="none" aria-hidden="true"
          animate={reduce ? {} : { x: ["0%", "3%"] }} transition={{ duration: 24, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}>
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
          <motion.h1 className="font-display text-[clamp(44px,8vw,92px)] font-extrabold leading-none tracking-tight [text-shadow:0_4px_30px_rgba(11,58,77,.55)]"
            variants={letters} initial="hidden" animate="show" aria-label="Education">
            {TITLE.map((c, i) => <motion.span key={i} variants={letter} className="inline-block" aria-hidden="true">{c}</motion.span>)}
          </motion.h1>
          <motion.p className="mx-auto mt-4 max-w-md font-ui text-[clamp(15px,2vw,19px)] font-medium" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 0.9 }}>
            For the people who run schools and shape what is taught.
          </motion.p>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 pb-20 pt-14 sm:px-10">
        <div className="grid gap-8 md:grid-cols-2">
          {/* Card 1: the book */}
          <motion.div {...rise(0.05)} whileHover={{ y: -6, rotate: -0.5 }}
            className="relative overflow-hidden rounded-3xl p-8 text-[#FFF6E8] shadow-xl ring-1 ring-white/20"
            style={{ background: "linear-gradient(145deg,#0E7C9B 0%,#1B9E9A 50%,#2B6FD0 100%)" }}>
            <span aria-hidden="true" className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#FFC93C] opacity-40 blur-3xl" />
            <span aria-hidden="true" className="pointer-events-none absolute bottom-[-24px] right-4 select-none font-display text-[110px] font-extrabold leading-none text-white/[0.12]">01</span>
            <span className="relative text-3xl" aria-hidden="true">📚</span>
            <h3 className="relative mb-3 mt-1 font-display text-2xl font-bold">From the classroom floor</h3>
            <p className="relative">Her nonfiction speaks to teachers, administrators and the students they serve, in private and government institutions alike. <em>Trotting the Terra Firma</em> grows from decades of watching how learning actually happens in India and Bhutan, and includes her students’ own creative writing.</p>
            <p className="relative">Readers describe it as practical guidance for people who run schools and shape what is taught.</p>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }} onClick={() => openBook(4)}
              className="relative mt-3 rounded-full bg-[#FFC93C] px-6 py-2.5 font-ui text-[15px] font-semibold text-[#0B3A4D] shadow-lg">
              See the book
            </motion.button>
          </motion.div>

          {/* Card 2: schools and teachers */}
          <motion.div {...rise(0.2)} whileHover={{ y: -6, rotate: 0.5 }}
            className="relative overflow-hidden rounded-3xl p-8 text-[#FFF6E8] shadow-xl ring-1 ring-white/20"
            style={{ background: "linear-gradient(145deg,#FF6B4A 0%,#E8458B 55%,#8A3FB0 100%)" }}>
            <span aria-hidden="true" className="pointer-events-none absolute -left-12 -top-12 h-40 w-40 rounded-full bg-[#FFC93C] opacity-40 blur-3xl" />
            <span aria-hidden="true" className="pointer-events-none absolute bottom-[-24px] right-4 select-none font-display text-[110px] font-extrabold leading-none text-white/[0.12]">02</span>
            <span className="relative text-3xl" aria-hidden="true">🎓</span>
            <h3 className="relative mb-3 mt-1 font-display text-2xl font-bold">For schools and teachers</h3>
            <p className="relative">Workshops, talks and guest sessions on school leadership, curriculum planning, and teaching English and Shakespeare. She is also listed as the author of a companion to <em>The Tempest</em> for students.</p>
            <div className="relative mb-4 mt-4 flex flex-wrap gap-2">
              {TOPICS.map((t) => (
                <span key={t} className="rounded-full bg-white/20 px-3 py-1 font-ui text-[13px] font-medium backdrop-blur-sm">{t}</span>
              ))}
            </div>
            <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }} href="#/letter"
              className="relative inline-block rounded-full bg-[#FFF6E8] px-6 py-2.5 font-ui text-[15px] font-semibold text-[#8A3FB0] shadow-lg">
              Invite her to speak
            </motion.a>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}