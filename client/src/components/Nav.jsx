import { motion } from "framer-motion";
const ITEMS = [["books", "Books"], ["about", "Her story"], ["education", "Education"], ["letter", "Write to her"]];
export default function Nav({ route }) {
  return (
    <nav aria-label="Main" className="fixed inset-x-0 z-30 flex flex-wrap items-center gap-x-5 gap-y-1 px-4 py-3 font-ui text-[15px] font-medium text-[#FBEBDD] sm:px-10"
      style={{ top: "env(safe-area-inset-top,0px)", background: "linear-gradient(rgba(10,34,48,.75),transparent)" }}>
      <a href="#/" className="mr-auto font-display text-xl font-extrabold no-underline">Through the Golden Glades</a>
      {ITEMS.map(([k, label]) => (
        <a key={k} href={`#/${k}`} className="relative py-1 no-underline opacity-90 hover:opacity-100">
          {label}
          {route === k && <motion.span layoutId="nav-dot" className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded bg-[#F0B33A]" />}
        </a>
      ))}
    </nav>
  );
}
