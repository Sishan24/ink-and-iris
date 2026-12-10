import { useMemo } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import Layer from "../components/Layer.jsx";
import Island from "../components/Island.jsx";
import { BOOKS } from "../data/books.js";

const NAME = "Jaya Roy Chowdhury";
const letters = { hidden: {}, show: { transition: { staggerChildren: 0.045, delayChildren: 0.3 } } };
const letter = { hidden: { opacity: 0, y: 30, filter: "blur(12px)" }, show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.9, ease: "easeOut" } } };

const Mist = ({ bottom, dur }) => (
  <motion.div className="pointer-events-none absolute -left-[30%] h-[22%] w-[160%] blur-[18px]"
    style={{ bottom, background: "radial-gradient(ellipse at center,rgba(251,235,221,.55),transparent 70%)" }}
    animate={{ x: ["0%", "14%"] }} transition={{ duration: dur, repeat: Infinity, repeatType: "reverse", ease: "linear" }} />
);

export default function Home({ openBook }) {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0), my = useMotionValue(0);
  const px = useSpring(mx, { stiffness: 40, damping: 18 }), py = useSpring(my, { stiffness: 40, damping: 18 });
  const dew = useMemo(() => Array.from({ length: 26 }, () => ({
    left: Math.random() * 100, size: 3 + Math.random() * 7, dur: 14 + Math.random() * 20, delay: -Math.random() * 30
  })), []);
  const move = (e) => { mx.set(e.clientX / window.innerWidth - 0.5); my.set(e.clientY / window.innerHeight - 0.5); };

  return (
    <motion.div exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
      <div className="sky relative h-screen min-h-[620px] overflow-hidden text-[#FBEBDD]" onPointerMove={move}>
        <Layer px={px} py={py} depth={4}>
          <svg className="absolute left-[-10%] top-0 h-[30%] w-[120%] -scale-y-100 opacity-30" viewBox="0 0 1440 300" preserveAspectRatio="none" aria-hidden="true">
            <path fill="#14607F" d="M0 300V180L140 70l120 90 130-120 150 150 120-80 150 110 140-130 160 140 160-90 170 110v90z" />
          </svg>
        </Layer>

        <motion.div className="absolute left-1/2 top-[30%] aspect-square w-[min(34vw,300px)] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{ background: "radial-gradient(circle at 40% 35%,#FFF3D0,#F0B33A 55%,#E0573F)", boxShadow: "0 0 90px 30px rgba(240,179,58,.5)" }}
          animate={reduce ? {} : { scale: [1, 1.07, 1] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}>
          <motion.span className="absolute -inset-[18%] rounded-full border border-dashed border-[rgba(255,243,208,.6)]"
            animate={reduce ? {} : { rotate: 360 }} transition={{ duration: 60, repeat: Infinity, ease: "linear" }} />
          <span className="absolute inset-0 rounded-full bg-[#2B1B4B] opacity-90" style={{ clipPath: "circle(42% at 72% 50%)" }} />
        </motion.div>

        <Layer px={px} py={py} depth={8}>
          <svg className="absolute bottom-0 left-[-10%] h-[56%] w-[120%]" viewBox="0 0 1440 400" preserveAspectRatio="none" aria-hidden="true">
            <path fill="#4A2260" d="M0 400V220L120 120l110 80 140-150 140 160 120-70 160 130 130-110 150 120 150-130 120 110V400z" />
          </svg>
        </Layer>
        <Mist bottom="30%" dur={28} />
        <Layer px={px} py={py} depth={14}>
          <svg className="absolute bottom-0 left-[-10%] h-[42%] w-[120%]" viewBox="0 0 1440 400" preserveAspectRatio="none" aria-hidden="true">
            <path fill="#14607F" d="M0 400V200L160 90l140 120 150-100 130 110 150-80 140 110 170-100 140 90 120-60V400z" />
          </svg>
        </Layer>
        <Mist bottom="14%" dur={36} />
        <Layer px={px} py={py} depth={22}>
          <svg className="absolute bottom-0 left-[-10%] h-[26%] w-[120%]" viewBox="0 0 1440 300" preserveAspectRatio="none" aria-hidden="true">
            <path fill="#0A2230" d="M0 300V140Q180 60 360 130T720 110T1080 140T1440 90V300z" />
          </svg>
        </Layer>

        <Layer px={px} py={py} depth={12}>
          {BOOKS.map((b, i) => <Island key={b.id} book={b} index={i} onOpen={openBook} />)}
        </Layer>

        {dew.map((d, i) => (
          <motion.i key={i} className="absolute bottom-[-10px] rounded-full bg-[rgba(255,243,208,.75)]"
            style={{ left: `${d.left}%`, width: d.size, height: d.size }}
            animate={reduce ? {} : { y: "-110vh", opacity: [1, 1, 0] }}
            transition={{ duration: d.dur, repeat: Infinity, ease: "linear", delay: d.delay }} />
        ))}

        <div className="pointer-events-none absolute inset-x-0 bottom-[18%] px-4 text-center">
          <motion.h1 className="font-display text-[clamp(42px,8.5vw,110px)] font-extrabold leading-none tracking-tight [text-shadow:0_4px_30px_rgba(43,27,75,.6)]"
            variants={letters} initial="hidden" animate="show" aria-label={NAME}>
            {NAME.split("").map((c, i) => <motion.span key={i} variants={letter} className="inline-block" aria-hidden="true">{c === " " ? "\u00A0" : c}</motion.span>)}
          </motion.h1>
          <motion.p className="mt-3 font-ui text-[clamp(15px,2vw,20px)] font-medium" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8, duration: 1 }}>
            Educationist. Storyteller. Dow Hillian.
          </motion.p>
        </div>
        <motion.p className="absolute inset-x-0 bottom-4 text-center font-ui text-[13px] opacity-80" initial={{ opacity: 0 }} animate={{ opacity: 0.8 }} transition={{ delay: 2.6 }}>
          Each floating island is one of her books. Select one.
        </motion.p>
      </div>

      <motion.blockquote className="px-6 py-24 text-center" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.9 }}>
        <p className="mx-auto mb-4 max-w-3xl text-balance font-read text-[clamp(26px,4.4vw,50px)] font-medium leading-tight">
          “Everyone should strive to <em className="font-bold text-teal">do better</em> but one must understand that no one can do better than <em className="font-bold text-teal">his/her best</em>.”
        </p>
        <cite className="font-ui text-[15px] font-medium not-italic text-mut">Jaya Roy Chowdhury</cite>
      </motion.blockquote>
    </motion.div>
  );
}
