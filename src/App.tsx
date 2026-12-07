import { useEffect, useState } from "react";
import Cursor from "./components/Cursor";
import Footer from "./components/Footer";
import Header, { type Page } from "./components/Header";
import Home from "./pages/Home";
import Projects from "./pages/Projects";

// Tiny hash router, so no extra dependency is needed:
//   "#/"          → Home
//   "#/projects"  → Projects page
//   "#services"   → scrolls to that section on Home
// Section anchors that live on the Projects page (everything else is on Home).
const PROJECT_ANCHORS = ["#live-work", "#upcoming"];
const pageFromHash = (hash: string): Page =>
  hash.startsWith("#/projects") || PROJECT_ANCHORS.includes(hash) ? "projects" : "home";

export default function App() {
  const [hash, setHash] = useState(window.location.hash);
  const page = pageFromHash(hash);

  useEffect(() => {
    const onHash = () => setHash(window.location.hash);
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  // After every navigation: update the tab title, then scroll to the right place.
  useEffect(() => {
    document.title =
      page === "projects"
        ? "Our Projects | Pixel Creation South Africa"
        : "Pixel Creation South Africa | Websites & Apps";

    const isAnchor = hash.length > 1 && !hash.startsWith("#/");
    const target = isAnchor ? document.getElementById(hash.slice(1)) : null;
    if (target) {
      requestAnimationFrame(() => target.scrollIntoView({ behavior: "smooth" }));
    } else if (!isAnchor) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [page, hash]);

  return (
    <div className="min-h-dvh bg-[#08171d] text-white">
      <Cursor />
      <Header page={page} />
      <main>{page === "projects" ? <Projects /> : <Home />}</main>
      <Footer />
    </div>
  );
}
