import { LINKS } from "../data/books.js";
export default function Footer() {
  return (
    <footer className="flex flex-wrap justify-between gap-4 border-t border-line px-4 py-8 font-ui text-sm text-mut sm:px-10">
      <span>© Jaya Roy Chowdhury</span>
      <span className="flex gap-5">
        <a href={LINKS.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
        <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
      </span>
    </footer>
  );
}
