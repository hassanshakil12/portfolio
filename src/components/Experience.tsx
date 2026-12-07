import { Terminal } from "lucide-react";

const experience = [
  {
    role: "Executive Software Engineer",
    company: "Probyte (Pvt.) Ltd.",
    period: "2026 — Present",
    detail:
      "Building MERN-stack applications and CRM systems for clients across healthcare, e-commerce and finance. Working across API design, frontend/backend integration and delivery workflows.",
  },
  {
    role: "Full Stack Developer",
    company: "Craftify Technologies Inc.",
    period: "2025 — Present",
    detail:
      "Developing web applications, mobile products and websites with an international remote team, contributing across the frontend and backend.",
  },
  {
    role: "Software Engineer",
    company: "Binate Digital Inc.",
    period: "2025",
    detail:
      "Focused on mobile application backends using Node.js, Express and MongoDB, integrating services including Firebase, Stripe and Twilio.",
  },
  {
    role: "Full Stack Developer",
    company: "Stellers",
    period: "2024 — 2025",
    detail:
      "Delivered web application features including dashboards, authentication and REST API integrations using React and Node.js.",
  },
];

const Experience = () => {
  return (
    <>
      <section className="experience-section section-wrap" id="experience">
        <div className="section-heading">
          <div>
            <div className="section-kicker">
              <span>04</span> / THE PATH SO FAR
            </div>
            <h2>
              Experience<span className="accent-dot">.</span>
            </h2>
          </div>
          <span className="section-aside">
            LEARNING BY
            <br />
            BUILDING
          </span>
        </div>
        <div className="timeline">
          {experience.map((job, index) => (
            <article className="timeline-item" key={job.company}>
              <div className="timeline-marker">
                {index === 0 ? (
                  <span className="status-dot" />
                ) : (
                  "0" + (index + 1)
                )}
              </div>
              <div className="timeline-main">
                <div className="timeline-title">
                  <div>
                    <h3>{job.role}</h3>
                    <span>{job.company}</span>
                  </div>
                  <time>{job.period}</time>
                </div>
                <p>{job.detail}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="education">
          <div className="education-icon">
            <Terminal size={19} />
          </div>
          <div>
            <span className="mini-label">EDUCATION</span>
            <h3>Bachelor of Software Engineering</h3>
            <p>
              Hamdard University, Karachi <span>·</span> 2021 — 2025{" "}
              <span>·</span> CGPA 3.3
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default Experience;
