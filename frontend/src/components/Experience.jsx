export default function Experience({ items }) {
  return (
    <section className="section" id="experience">
      <div className="section-heading reveal">
        <p className="eyebrow">Experience</p>
        <h2>ประสบการณ์และการศึกษา</h2>
        <p className="section-lead">เส้นทางการทำงานและการเรียนรู้ที่สะท้อนทักษะปัจจุบัน</p>
      </div>
      <div className="timeline">
        {items.map((item) => (
          <article className="timeline-item reveal" key={item._id}>
            <span className="timeline-date">{item.period}</span>
            <div className="timeline-body">
              <h3>{item.title}</h3>
              <p className="meta">{item.organization}</p>
              <p>{item.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
