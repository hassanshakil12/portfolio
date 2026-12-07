import { ArrowUpRight, ArrowDownRight } from "lucide-react";

const HeroSection = () => {
  return (
    <>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="status-dot" /> AVAILABLE FOR SELECT OPPORTUNITIES
          </div>
          <h1>
            Building the
            <br />
            <span className="gradient-text">next layer</span> of
            <br />
            the digital world<span className="accent-dot">.</span>
          </h1>
          <p className="hero-sub">
            I'm Muhammad Hassan — a software engineer focused on building
            thoughtful digital products, scalable backend systems and AI-powered
            experiences.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">
              Explore my work <ArrowUpRight size={16} />
            </a>
            <a className="text-link" href="#contact">
              Get in touch <ArrowDownRight size={16} />
            </a>
          </div>
          <div className="hero-meta">
            <span>BASED IN PAKISTAN</span>
            <span className="meta-line" />
            <span>WORKING WORLDWIDE</span>
          </div>
        </div>
        <div
          className="hero-art"
          aria-label="Abstract futuristic orbital graphic"
        >
          <div className="art-grid" />
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="orbit orbit-three" />
          <div className="core">
            <span>
              H<span className="core-dot">.</span>
            </span>
          </div>
          <div className="orbit-node node-one" />
          <div className="orbit-node node-two" />
          <div className="orbit-node node-three" />
          <div className="art-label label-top">SYSTEMS / 001</div>
          <div className="art-label label-bottom">IDEAS INTO INTERFACES</div>
          <div className="art-cross cross-one">+</div>
          <div className="art-cross cross-two">+</div>
        </div>
        <a className="scroll-cue" href="#about">
          <span /> SCROLL TO EXPLORE
        </a>
      </section>
    </>
  );
};

export default HeroSection;
