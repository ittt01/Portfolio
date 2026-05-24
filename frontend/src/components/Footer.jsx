import ContactForm from "./ContactForm";

export default function Footer({ contact, onToast }) {
  const copyEmail = async (e) => {
    e.preventDefault();
    if (!contact?.email || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(contact.email);
      onToast("คัดลอกอีเมลแล้ว ✓");
    } catch {
      onToast("ไม่สามารถคัดลอกได้");
    }
  };

  return (
    <footer className="footer" id="contact">
      <div className="footer-copy reveal">
        <p className="eyebrow">Contact</p>
        <h2>{contact?.heading}</h2>
        <p>{contact?.subtext}</p>
        <ContactForm onToast={onToast} />
      </div>
      <div className="contact-links reveal">
        <a
          href={`mailto:${contact?.email}`}
          className="contact-copy"
          onClick={copyEmail}
        >
          <span className="contact-label">Email</span>
          {contact?.email}
        </a>
        <a href={contact?.linkedin} target="_blank" rel="noreferrer">
          <span className="contact-label">Social</span>
          LinkedIn
        </a>
        <a href={contact?.github} target="_blank" rel="noreferrer">
          <span className="contact-label">Code</span>
          GitHub
        </a>
      </div>
      <p className="footer-note">
        © 2026 Portfolio. สร้างด้วย React + Node.js + MongoDB
      </p>
    </footer>
  );
}
