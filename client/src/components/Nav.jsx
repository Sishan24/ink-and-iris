import { motion } from "framer-motion";

const ITEMS = [["books", "Books"], ["about", "Her story"], ["education", "Education"], ["letter", "Write to her"]];

export default function Nav({ route }) {
  return (
    <nav aria-label="Main"
      className="fixed inset-x-0 z-30 flex flex-col gap-1 px-4 py-2 font-ui text-[#FBEBDD] sm:flex-row sm:items-center sm:gap-x-5 sm:px-10 sm:py-3 sm:text-[15px]"
      style={{
        top: "env(safe-area-inset-top,0px)",
        background: "linear-gradient(rgba(10,34,48,.92) 0%,rgba(10,34,48,.7) 70%,transparent 100%)"
      }}>
      <a href="#/" className="font-display text-xl font-extrabold no-underline sm:mr-auto">Ink-&-Iris</a>
      <div className="flex items-center justify-between gap-1 text-[13px] font-medium sm:justify-end sm:gap-x-5 sm:text-[15px]">
        {ITEMS.map(([k, label]) => (
          <a key={k} href={`#/${k}`} className="relative whitespace-nowrap px-1 py-1 no-underline opacity-90 hover:opacity-100">
            {label}
            {route === k && <motion.span layoutId="nav-dot" className="absolute inset-x-1 -bottom-0.5 h-0.5 rounded bg-[#F0B33A]" />}
          </a>
        ))}
      </div>
    </nav>
  );
}