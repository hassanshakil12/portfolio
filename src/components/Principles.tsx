import { Sparkles } from "lucide-react";

const Principles = () => {
  return (
    <>
      <section className="principles section-wrap">
        <div className="principle-symbol">
          <Sparkles size={22} />
        </div>
        <div>
          <div className="section-kicker">
            <span>05</span> / HOW I THINK
          </div>
          <h2>
            Stay curious.
            <br />
            <span className="muted">Build with intention.</span>
          </h2>
        </div>
        <p>
          I value clear communication, thoughtful engineering and steady
          improvement. I like working with people who care about the details —
          and never lose sight of the people using what we build.
        </p>
      </section>
    </>
  );
};

export default Principles;
