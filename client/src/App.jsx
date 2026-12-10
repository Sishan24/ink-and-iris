import { useEffect, useState } from "react";
import { AnimatePresence, MotionConfig } from "framer-motion";
import Nav from "./components/Nav.jsx";
import Footer from "./components/Footer.jsx";
import BookDialog from "./components/BookDialog.jsx";
import Home from "./pages/Home.jsx";
import Books from "./pages/Books.jsx";
import About from "./pages/About.jsx";
import Education from "./pages/Education.jsx";
import Letter from "./pages/Letter.jsx";

const ROUTES = { home: Home, books: Books, about: About, education: Education, letter: Letter };
const read = () => { const h = location.hash.replace("#/", ""); return ROUTES[h] ? h : "home"; };

export default function App() {
  const [route, setRoute] = useState(read);
  const [open, setOpen] = useState(null);
  useEffect(() => {
    const f = () => { setRoute(read()); window.scrollTo(0, 0); };
    window.addEventListener("hashchange", f);
    return () => window.removeEventListener("hashchange", f);
  }, []);
  const Page = ROUTES[route];
  return (
    <MotionConfig reducedMotion="user">
      <Nav route={route} />
      <main>
        <AnimatePresence mode="wait">
          <Page key={route} openBook={setOpen} />
        </AnimatePresence>
      </main>
      <Footer />
      <BookDialog id={open} onClose={() => setOpen(null)} />
    </MotionConfig>
  );
}
