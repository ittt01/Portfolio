import { useTyping } from "../hooks/useTyping";

export default function Hero({ profile, reducedMotion }) {
  const typingText = useTyping(profile?.heroPhrases || [], reducedMotion);
  const techItems = profile?.techStack || [];
  const marqueeItems = [...techItems, ...techItems];

  return (
    <section className="hero" id="top">
      <div className="hero-copy reveal">
        <p className="eyebrow">
          <span className="eyebrow-dot" aria-hidden="true" />
          {profile?.eyebrow}
          <span className="status-badge" title="เปิดรับโอกาสใหม่">
            <span className="status-pulse" aria-hidden="true" />
            {profile?.statusText}
          </span>
        </p>
        <h1>
          <span className="typing-text">{typingText}</span>
          <span className="typing-cursor" aria-hidden="true" />
        </h1>
        <p className="hero-text">{profile?.heroText}</p>
        <div className="hero-actions">
          <a className="btn primary magnetic-btn" href="#projects">
            ดูผลงาน
          </a>
          <a className="btn secondary magnetic-btn" href="#contact">
            ติดต่อฉัน
          </a>
        </div>
        <ul className="hero-tags" aria-label="จุดเด่น">
          {(profile?.heroTags || []).map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <div className="tech-marquee reveal" aria-label="เทคโนโลยีที่ใช้">
          <div className="tech-marquee-track">
            {marqueeItems.map((item, i) => (
              <span key={`${item}-${i}`}>{item}</span>
            ))}
          </div>
        </div>
      </div>

      <aside className="profile-panel tilt-card reveal reveal-delay" aria-label="ข้อมูลย่อ">
        <div className="avatar avatar-interactive" aria-hidden="true" title="ดับเบิลคลิกดูลูกเล่น">
          {profile?.avatarInitials}
        </div>
        <div>
          <h2>{profile?.name}</h2>
          <p>{profile?.bio}</p>
        </div>
        <dl className="quick-stats">
          {(profile?.stats || []).map((stat) => (
            <div key={stat.label}>
              <dt>
                <span
                  className="counter"
                  data-target={stat.value}
                  data-suffix={stat.suffix || ""}
                >
                  0
                </span>
              </dt>
              <dd>{stat.label}</dd>
            </div>
          ))}
        </dl>
      </aside>
    </section>
  );
}
