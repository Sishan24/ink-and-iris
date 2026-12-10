import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Page from "../components/Page.jsx";
import { LINKS } from "../data/books.js";

const TOPICS = ["A note to the author", "A school or institution invitation", "Media", "Something else"];
const field = "rounded-lg border border-line bg-bg px-3 py-2.5 font-read text-[17px] text-ink";

export default function Letter() {
  const [f, setF] = useState({ name: "", email: "", topic: TOPICS[0], message: "", website: "" });
  const [st, setSt] = useState({ busy: false, ok: null, msg: "" });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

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
    <Page title="Write to Jaya">
      <p>Your letter goes straight to her inbox. She will reply by email.</p>
      <form onSubmit={submit} className="mt-6 grid max-w-xl gap-4 rounded-2xl bg-surf p-6 sm:p-8">
        <label className="grid gap-1 font-ui text-sm font-medium">Your name<input className={field} required maxLength={100} autoComplete="name" value={f.name} onChange={set("name")} /></label>
        <label className="grid gap-1 font-ui text-sm font-medium">Your email<input className={field} type="email" required maxLength={160} autoComplete="email" value={f.email} onChange={set("email")} /></label>
        <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={f.website} onChange={set("website")} style={{ position: "absolute", left: "-9999px", opacity: 0 }} />
        <label className="grid gap-1 font-ui text-sm font-medium">This letter is about
          <select className={field} value={f.topic} onChange={set("topic")}>{TOPICS.map((t) => <option key={t}>{t}</option>)}</select>
        </label>
        <label className="grid gap-1 font-ui text-sm font-medium">Your message<textarea className={field} rows={6} required minLength={10} maxLength={4000} value={f.message} onChange={set("message")} /></label>
        <div className="flex flex-wrap items-center gap-3">
          <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }} disabled={st.busy} type="submit"
            className="rounded-full bg-teal px-6 py-2.5 font-ui text-[15px] font-medium text-bg disabled:opacity-60">Send letter</motion.button>
          <a className="rounded-full border border-line px-5 py-2.5 font-ui text-[15px] font-medium" target="_blank" rel="noopener noreferrer" href={LINKS.instagram}>Open Instagram</a>
          <a className="rounded-full border border-line px-5 py-2.5 font-ui text-[15px] font-medium" target="_blank" rel="noopener noreferrer" href={LINKS.linkedin}>Open LinkedIn</a>
        </div>
        <AnimatePresence mode="wait">
          <motion.p key={st.msg} role="status" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className={`min-h-6 font-ui text-[15px] font-medium ${st.ok === false ? "text-coral" : "text-gold"}`}>{st.msg}</motion.p>
        </AnimatePresence>
      </form>
    </Page>
  );
}
