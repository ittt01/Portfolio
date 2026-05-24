export default function Skills({ items }) {
  return (
    <section className="section split-section" id="skills">
      <div className="section-heading reveal">
        <p className="eyebrow">Skills</p>
        <h2>ทักษะที่ใช้ทำงาน</h2>
        <p className="section-lead">เครื่องมือและแนวทางที่ใช้บ่อยในโปรเจกต์จริง</p>
      </div>
      <div className="skills-grid">
        {items.map((skill) => (
          <article className="skill-card tilt-card reveal" key={skill._id}>
            <div className="skill-icon" aria-hidden="true">
              {skill.code}
            </div>
            <h3>{skill.title}</h3>
            <ul>
              {skill.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="skill-progress">
              {skill.progress.map((p) => (
                <div className="skill-progress-item" key={p.label}>
                  <span>{p.label}</span>
                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{ "--progress": `${p.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
