import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    number: "01",
    type: "CRM / SAAS",
    name: "Gifts360",
    description:
      "A purpose-built CRM for a corporate gifting business — streamlining client relationships, order workflows and day-to-day operations.",
    stack: ["Node.js", "Express", "MongoDB", "React"],
    outcome: "Lead backend engineering",
    visual: "crm",
  },
  {
    number: "02",
    type: "BUSINESS PLATFORM",
    name: "Silicon Park CRM",
    description:
      "A business management platform for a global box manufacturer and supplier, designed around practical operational workflows.",
    stack: ["Node.js", "REST APIs", "MongoDB", "React"],
    outcome: "Full-stack development",
    visual: "data",
  },
  {
    number: "03",
    type: "MOBILE / MOBILITY",
    name: "Travelo",
    description:
      "Ride-hailing experience covering booking, driver matching, live trip tracking, fare estimation, payments and notifications.",
    stack: ["Node.js", "Express", "MongoDB", "Firebase"],
    outcome: "Backend engineering",
    visual: "travel",
  },
];

const Work = () => {
  return (
    <>
      <section className="work-section section-wrap" id="work">
        <div className="section-heading">
          <div>
            <div className="section-kicker">
              <span>02</span> / SELECTED WORK
            </div>
            <h2>
              Things I've <span className="muted">helped build.</span>
            </h2>
          </div>
          <span className="section-aside">
            A FEW PROJECTS
            <br />
            FROM THE JOURNEY
          </span>
        </div>
        <div className="project-list">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className={`project-visual ${project.visual}`}>
                <div className="visual-top">
                  <span>CASE STUDY / {project.number}</span>
                  <span>↗</span>
                </div>
                {project.visual === "crm" && (
                  <div className="mock-dashboard">
                    <div className="mock-sidebar">
                      <i />
                      <i />
                      <i />
                      <i />
                    </div>
                    <div className="mock-main">
                      <div className="mock-title" />
                      <div className="mock-stats">
                        <i />
                        <i />
                        <i />
                      </div>
                      <div className="mock-chart">
                        <span />
                        <span />
                        <span />
                        <span />
                        <span />
                        <span />
                        <span />
                      </div>
                      <div className="mock-row">
                        <i />
                        <i />
                        <i />
                      </div>
                    </div>
                  </div>
                )}
                {project.visual === "data" && (
                  <div className="data-visual">
                    <div className="data-ring">
                      <span>∞</span>
                    </div>
                    <div className="data-bars">
                      <i />
                      <i />
                      <i />
                      <i />
                      <i />
                    </div>
                    <div className="data-chip">OPERATIONS / 360°</div>
                  </div>
                )}
                {project.visual === "travel" && (
                  <div className="travel-visual">
                    <div className="map-road road-a" />
                    <div className="map-road road-b" />
                    <div className="map-road road-c" />
                    <div className="map-pin pin-a" />
                    <div className="map-pin pin-b" />
                    <div className="route-line" />
                    <div className="travel-card">
                      <span>YOUR RIDE</span>
                      <strong>On the way</strong>
                      <small>Driver matched · 2 min</small>
                    </div>
                  </div>
                )}
                <div className="visual-index">{project.number} — 03</div>
              </div>
              <div className="project-info">
                <div className="project-type">{project.type}</div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="tag-row">
                  {project.stack.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <div className="project-foot">
                  <span>{project.outcome}</span>
                  <span className="project-arrow">
                    <ArrowUpRight size={19} />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="project-note">
          More work and detailed case studies can be added here as your
          portfolio grows.
        </p>
      </section>
    </>
  );
};

export default Work;
