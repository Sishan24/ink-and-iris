import { motion } from "framer-motion";
import Page from "../components/Page.jsx";

const STEPS = [
  ["Dow Hill, Kurseong", "She calls herself, above all, a Dow Hillian. Her piece “Dow Hill to Thee” was presented at the alumni meet in Kurseong in November 2011."],
  ["1974", "Best Speaker at the debate organised by the Darjeeling Cultural Institute, and a regular at Darjeeling inter-school elocution contests."],
  ["On the air", "A radio announcer with All India Radio, Siliguri and Darjeeling."],
  ["In the classroom", "Decades of teaching and academic work, observing learning environments across India and Bhutan."],
  ["2019 onward", "Publishes Inscriptions and Of Kings and Queens and Saints and Rogues with Notion Press, then Anecdotes, Dewy Dells Hazy Hills and Trotting the Terra Firma."]
];

export default function About() {
  return (
    <Page title="Her story">
      <p>Jaya Roy Chowdhury is an educationist with more than four decades of experience, with some of the best-known institutions in India and abroad. She holds a master’s in English with a specialisation in American literature, and has written several books on academic and non-academic subjects.</p>
      <div className="relative mt-10 border-l-2 border-gold pl-7">
        {STEPS.map(([h, t], i) => (
          <motion.div key={h} className="relative mb-8"
            initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.6, delay: i * 0.05 }}>
            <span className="absolute -left-[37px] top-2.5 h-3 w-3 rounded-full border-2 border-gold bg-bg" />
            <b className="block font-ui text-base font-semibold text-gold">{h}</b>
            {t}
          </motion.div>
        ))}
      </div>
      <p className="font-ui text-sm text-mut">Compiled from public book listings and author bios. Her own words will replace this.</p>
    </Page>
  );
}
