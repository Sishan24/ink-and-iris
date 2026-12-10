import { motion, useTransform } from "framer-motion";
// A scene layer that slides against the pointer. Bigger depth = moves more.
export default function Layer({ px, py, depth, children, className = "" }) {
  const x = useTransform(px, [-0.5, 0.5], [depth * 2, -depth * 2]);
  const y = useTransform(py, [-0.5, 0.5], [depth, -depth]);
  return <motion.div style={{ x, y }} className={`absolute inset-0 ${className}`}>{children}</motion.div>;
}
