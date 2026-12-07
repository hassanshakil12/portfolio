import {
  Navbar,
  HeroSection,
  About,
  Work,
  Expertise,
  Experience,
  Principles,
  Contact,
  Footer,
} from "./components";

export default function App() {
  return (
    <main>
      <div className="noise" aria-hidden="true" />

      <Navbar />

      <HeroSection />

      <About />

      <Work />

      <Expertise />

      <Experience />

      <Principles />

      <Contact />

      <Footer />
    </main>
  );
}
