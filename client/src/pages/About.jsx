import { useMemo, useRef } from "react";
import { motion, useScroll, useSpring, useReducedMotion } from "framer-motion";

const NAME_WORDS = "Her story".split("");
const letters = { hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.25 } } };
const letter = { hidden: { opacity: 0, y: 28, filter: "blur(10px)" }, show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: "easeOut" } } };

const FACTS = [
  ["40+", "years in education"],
  ["MA", "English, American literature"],
  ["Dow Hillian", "Kurseong, Darjeeling"],
  ["6", "titles in public listings"]
];

const STEPS = [
  ["🏔️", "Dow Hill, Kurseong", "She calls herself, above all, a Dow Hillian. Her piece “Dow Hill to Thee” was presented at the alumni meet in Kurseong in November 2011."],
  ["🎤", "1974", "Best Speaker at the debate organised by the Darjeeling Cultural Institute, and a regular at Darjeeling inter-school elocution contests."],
  ["📻", "On the air", "A radio announcer with All India Radio, Siliguri and Darjeeling."],
  ["🍎", "In the classroom", "Decades of teaching and academic work, observing learning environments across India and Bhutan."],
  ["📖", "2019 onward", "Publishes Inscriptions and Of Kings and Queens and Saints and Rogues with Notion Press, then Anecdotes, Dewy Dells Hazy Hills and Trotting the Terra Firma."]
];

const Mist = ({ bottom, dur }) => (
  <motion.div className="pointer-events-none absolute -left-[30%] h-[40%] w-[160%] blur-[18px]"
    style={{ bottom, background: "radial-gradient(ellipse at center,rgba(251,235,221,.5),transparent 70%)" }}
    animate={{ x: ["0%", "14%"] }} transition={{ duration: dur, repeat: Infinity, repeatType: "reverse", ease: "linear" }} />
);

export default function About() {
  console.log("NEW ABOUT LOADED");
  const reduce = useReducedMotion();
  const tlRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: tlRef, offset: ["start 75%", "end 65%"] });
  const grow = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const dew = useMemo(() => Array.from({ length: 16 }, () => ({
    left: Math.random() * 100, size: 3 + Math.random() * 6, dur: 12 + Math.random() * 14, delay: -Math.random() * 20
  })), []);

  return (
    <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.45 }} className="min-h-screen">
      {/* Hero scene */}
      <div className="sky relative h-[62vh] min-h-[420px] overflow-hidden text-[#FBEBDD]"
        style={{ background: "linear-gradient(180deg,#2B1B4B 0%,#7A3A6B 45%,#E0573F 85%,#F0B33A 100%)" }}>
        <motion.div className="absolute right-[14%] top-[26%] aspect-square w-[min(22vw,170px)] rounded-full"
          style={{ background: "radial-gradient(circle at 40% 35%,#FFF3D0,#F0B33A 55%,#E0573F)", boxShadow: "0 0 70px 24px rgba(240,179,58,.45)" }}
          animate={reduce ? {} : { scale: [1, 1.08, 1], y: [0, -10, 0] }} transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }} />
        <motion.svg className="absolute bottom-0 left-[-6%] h-[58%] w-[112%]" viewBox="0 0 1440 400" preserveAspectRatio="none" aria-hidden="true"
          animate={reduce ? {} : { x: ["0%", "-3%"] }} transition={{ duration: 30, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}>
          <path fill="#4A2260" d="M0 400V220L120 120l110 80 140-150 140 160 120-70 160 130 130-110 150 120 150-130 120 110L1440 150V400z" />
        </motion.svg>
        <Mist bottom="22%" dur={30} />
        <motion.svg className="absolute bottom-0 left-[-6%] h-[40%] w-[112%]" viewBox="0 0 1440 400" preserveAspectRatio="none" aria-hidden="true"
          animate={reduce ? {} : { x: ["0%", "3%"] }} transition={{ duration: 24, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}>
          <path fill="#14607F" d="M0 400V200L160 90l140 120 150-100 130 110 150-80 140 110 170-100 140 90 120-60L1440 70V400z" />
        </motion.svg>
        <Mist bottom="6%" dur={38} />
        <svg className="absolute bottom-0 left-0 h-[20%] w-full" viewBox="0 0 1440 300" preserveAspectRatio="none" aria-hidden="true">
          <path fill="#0A2230" d="M0 300V140Q180 60 360 130T720 110T1080 140T1440 90V300z" />
        </svg>
        {dew.map((d, i) => (
          <motion.i key={i} className="absolute bottom-[-10px] rounded-full bg-[rgba(255,243,208,.75)]"
            style={{ left: `${d.left}%`, width: d.size, height: d.size }}
            animate={reduce ? {} : { y: "-62vh", opacity: [1, 1, 0] }} transition={{ duration: d.dur, repeat: Infinity, ease: "linear", delay: d.delay }} />
        ))}
        <div className="absolute inset-x-0 top-[32%] px-6 text-center sm:px-10">
          <motion.h1 className="font-display text-[clamp(44px,8vw,92px)] font-extrabold leading-none tracking-tight [text-shadow:0_4px_30px_rgba(43,27,75,.6)]"
            variants={letters} initial="hidden" animate="show" aria-label="Her story">
            {NAME_WORDS.map((c, i) => <motion.span key={i} variants={letter} className="inline-block" aria-hidden="true">{c === " " ? "\u00A0" : c}</motion.span>)}
          </motion.h1>
          <motion.p className="mx-auto mt-4 max-w-md font-ui text-[clamp(15px,2vw,19px)] font-medium" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 0.9 }}>
            Classrooms, microphones and misty mountains.
          </motion.p>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 pb-20 pt-14 sm:px-10">
        {/* Intro card */}
        <motion.div className="relative rounded-3xl bg-surf p-7 shadow-lg sm:p-10"
          initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.8 }}>
          <motion.span aria-hidden="true" className="absolute -top-5 left-8 grid h-10 w-10 place-items-center rounded-full bg-gold text-xl text-bg"
            animate={reduce ? {} : { rotate: [-6, 6, -6] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}>✦</motion.span>
          <p className="m-0">Jaya Roy Chowdhury is an educationist with more than four decades of experience, with some of the best-known institutions in India and abroad. She holds a master’s in English with a specialisation in American literature, and has written several books on academic and non-academic subjects.</p>
        </motion.div>

        {/* Fact chips */}
        <motion.ul className="mt-8 grid list-none grid-cols-2 gap-3 p-0 sm:grid-cols-4"
          initial="hidden" whileInView="show" viewport={{ once: true }} variants={{ show: { transition: { staggerChildren: 0.12 } } }}>
          {FACTS.map(([big, small], i) => (
            <motion.li key={big} variants={{ hidden: { opacity: 0, y: 24, scale: 0.9 }, show: { opacity: 1, y: 0, scale: 1 } }}
              whileHover={{ y: -6, rotate: i % 2 ? 1.5 : -1.5 }} className="rounded-2xl border border-line px-4 py-5 text-center">
              <b className="block font-display text-2xl font-bold leading-tight text-teal">{big}</b>
              <span className="font-ui text-[13px] font-medium text-mut">{small}</span>
            </motion.li>
          ))}
        </motion.ul>

        {/* Timeline */}
        <h2 className="mb-10 mt-20 text-center font-display text-3xl font-extrabold tracking-tight sm:text-5xl">The road so far</h2>
        <div ref={tlRef} className="relative">
          <div className="absolute bottom-0 left-4 top-0 w-0.5 bg-line md:left-1/2 md:-translate-x-1/2" aria-hidden="true" />
          <motion.div className="absolute bottom-0 left-4 top-0 w-0.5 origin-top bg-gradient-to-b from-gold via-coral to-teal md:left-1/2 md:-translate-x-1/2"
            style={{ scaleY: grow }} aria-hidden="true" />
          {STEPS.map(([icon, h, t], i) => {
            const left = i % 2 === 0;
            return (
              <motion.div key={h} className={`relative mb-10 pl-12 md:w-1/2 md:pl-0 ${left ? "md:pr-12" : "md:ml-auto md:pl-12"}`}
                initial={{ opacity: 0, x: left ? -50 : 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-70px" }} transition={{ duration: 0.7, ease: "easeOut" }}>
                <motion.span aria-hidden="true" className={`absolute top-5 left-[6px] grid h-5 w-5 place-items-center rounded-full border-2 border-gold bg-bg ${left ? "md:left-auto md:right-[-10px]" : "md:left-[-10px]"}`}
                  initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ type: "spring", stiffness: 300, damping: 14, delay: 0.2 }}>
                  <motion.span className="h-2 w-2 rounded-full bg-gold" animate={reduce ? {} : { scale: [1, 1.7, 1], opacity: [1, 0.5, 1] }} transition={{ duration: 3, repeat: Infinity, delay: i * 0.4 }} />
                </motion.span>
                <motion.div whileHover={{ y: -6, rotate: left ? -0.6 : 0.6 }} className="rounded-2xl bg-surf p-6 shadow-md">
                  <span className="text-2xl" aria-hidden="true">{icon}</span>
                  <h3 className="mb-1 mt-1 font-ui text-base font-semibold text-gold">{h}</h3>
                  <p className="m-0 text-[18px]">{t}</p>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* Closing */}
        <motion.div className="mt-16 text-center" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
          <p className="mx-auto max-w-2xl text-balance font-read text-2xl font-medium leading-snug sm:text-3xl">
            “Everyone should strive to <em className="font-bold text-teal">do better</em> but one must understand that no one can do better than <em className="font-bold text-teal">his/her best</em>.”
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }} href="#/books" className="rounded-full bg-teal px-6 py-2.5 font-ui text-[15px] font-medium text-bg">Read her books</motion.a>
            <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }} href="#/letter" className="rounded-full border border-line px-6 py-2.5 font-ui text-[15px] font-medium">Write to her</motion.a>
          </div>
          <p className="mt-8 font-ui text-sm text-mut">Compiled from public book listings and author bios. Her own words will replace this.</p>
        </motion.div>
      </div>
    </motion.section>
  );
}