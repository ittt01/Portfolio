import { useState } from "react";

const FILTERS = [
  { id: "all", label: "ทั้งหมด" },
  { id: "web-app", label: "Web App" },
  { id: "landing-page", label: "Landing Page" },
  { id: "portfolio", label: "Portfolio" },
];

export default function Projects({ items }) {
  const [filter, setFilter] = useState("all");
  const visible = items.filter(
    (p) => filter === "all" || p.type === filter
  );

  return (
    <section className="section" id="projects">
      <div className="section-heading reveal">
        <p className="eyebrow">Selected Work</p>
        <h2>ผลงานเด่น</h2>
        <p className="section-lead">ตัวอย่างงานที่เน้นประสบการณ์ผู้ใช้และโครงสร้างที่ดูแลง่าย</p>
      </div>
      <div className="project-filters reveal">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            className={`filter-btn${filter === f.id ? " active" : ""}`}
            onClick={() => setFilter(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>
      <div className="project-grid">
        {items.map((project) => {
          const show = filter === "all" || project.type === filter;
          return (
            <article
              className={`project-card tilt-card reveal${show ? "" : " is-filtered-out"}`}
              key={project._id}
              data-type={project.type}
            >
              <div
                className={`project-thumb project-thumb--${project.thumbVariant}`}
                aria-hidden="true"
              >
                <span className="project-thumb-icon">{project.icon}</span>
                <span className="project-hover-overlay">ดูรายละเอียด</span>
              </div>
              <span className="project-type">{project.typeLabel}</span>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <ul className="project-tags">
                {project.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              <a className="project-link" href="#contact">
                สอบถามรายละเอียด →
              </a>
            </article>
          );
        })}
      </div>
      {visible.length === 0 && (
        <p className="section-lead" style={{ textAlign: "center" }}>
          ไม่มีผลงานในหมวดนี้
        </p>
      )}
    </section>
  );
}
