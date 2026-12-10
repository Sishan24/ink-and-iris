import { motion } from "framer-motion";
// One book = one floating island. Bobs forever, grows on hover, opens the book on click.
export default function Island({ book, index, onOpen }) {
  return (
    <motion.button aria-label={book.title} onClick={() => onOpen(book.id)}
      className="absolute w-[clamp(90px,12vw,150px)] cursor-pointer text-center font-ui text-[13px] font-medium leading-tight text-[#FBEBDD]"
      style={{ left: `${book.x}%`, top: `${book.y}%` }}
      initial={{ opacity: 0, scale: 0.4, y: 60 }}
      animate={{ opacity: 1, scale: 1, y: [0, -18, 0], rotate: [0, 1.5, 0] }}
      transition={{
        opacity: { delay: 1 + index * 0.18, duration: 0.8 },
        scale: { delay: 1 + index * 0.18, type: "spring", stiffness: 120 },
        y: { duration: 7, repeat: Infinity, ease: "easeInOut", delay: index * 0.9 },
        rotate: { duration: 7, repeat: Infinity, ease: "easeInOut", delay: index * 0.9 }
      }}
      whileHover={{ scale: 1.14, rotate: -3 }} whileTap={{ scale: 0.95 }}>
      <svg viewBox="0 0 120 100" aria-hidden="true" className="block w-full drop-shadow-[0_14px_12px_rgba(0,0,0,.35)]">
        <rect x="46" y="14" width="28" height="36" rx="3" fill={book.color} stroke="#FBEBDD" strokeWidth="2" />
        <rect x="52" y="20" width="16" height="3" fill="#FBEBDD" />
        <ellipse cx="60" cy="56" rx="54" ry="14" fill="#2E8B6F" />
        <path d="M8 58Q60 74 112 58Q96 84 66 92Q60 100 54 92Q24 84 8 58Z" fill="#4A2260" />
      </svg>
      <span>{book.title}</span>
    </motion.button>
  );
}
