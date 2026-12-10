import Page from "../components/Page.jsx";
import { motion } from "framer-motion";

export default function Education({ openBook }) {
  return (
    <Page title="Education" wide>
      <div className="grid gap-10 md:grid-cols-2">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
          <p>Her nonfiction speaks to teachers, administrators and the students they serve, in private and government institutions alike. <em>Trotting the Terra Firma</em> grows from decades of watching how learning actually happens in India and Bhutan, and includes her students’ own creative writing.</p>
          <p>Readers describe it as practical guidance for people who run schools and shape what is taught.</p>
          <button onClick={() => openBook(4)} className="mt-2 rounded-full bg-teal px-6 py-2.5 font-ui text-[15px] font-medium text-bg">See the book</button>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <h3 className="mb-2 font-display text-2xl font-bold">For schools and teachers</h3>
          <p>Workshops, talks and guest sessions on school leadership, curriculum planning, and teaching English and Shakespeare. She is also listed as the author of a companion to <em>The Tempest</em> for students.</p>
          <a href="#/letter" className="inline-block rounded-full border border-line px-6 py-2.5 font-ui text-[15px] font-medium">Invite her to speak</a>
        </motion.div>
      </div>
    </Page>
  );
}
