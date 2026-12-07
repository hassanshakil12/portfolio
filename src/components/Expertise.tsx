import { Code2, Layers3, BrainCircuit, Database } from "lucide-react";

const capabilities = [
  {
    icon: Code2,
    title: "Full-stack engineering",
    text: "Modern web applications with clean interfaces, robust APIs and maintainable architecture.",
    tags: ["Next.js", "React", "TypeScript", "Node.js"],
  },
  {
    icon: Database,
    title: "Backend & systems",
    text: "Secure APIs, data modeling, authentication and backend systems designed to scale.",
    tags: ["Express", "PostgreSQL", "MongoDB", "REST"],
  },
  {
    icon: BrainCircuit,
    title: "AI integration",
    text: "Practical AI features and intelligent workflows that make products more useful.",
    tags: ["OpenAI", "LangChain", "LLM APIs", "Python"],
  },
  {
    icon: Layers3,
    title: "Product delivery",
    text: "From architecture to deployment: turning requirements into dependable software.",
    tags: ["CI/CD", "AWS", "Azure", "NGINX"],
  },
];

const Expertise = () => {
  return (
    <>
      <section className="expertise-section section-wrap" id="expertise">
        <div className="section-kicker">
          <span>03</span> / WHAT I BRING
        </div>
        <div className="section-heading expertise-heading">
          <h2>
            Engineering with
            <br />
            <span className="muted">the bigger picture in mind.</span>
          </h2>
          <p>
            Versatile by design. Focused on the details that make products
            reliable, useful and ready to grow.
          </p>
        </div>
        <div className="capability-grid">
          {capabilities.map(({ icon: Icon, title, text, tags }, index) => (
            <article className="capability" key={title}>
              <div className="cap-top">
                <span>0{index + 1}</span>
                <Icon size={21} strokeWidth={1.5} />
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
              <div className="cap-tags">
                {tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
};

export default Expertise;
