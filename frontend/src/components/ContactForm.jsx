import { useState } from "react";
import { api } from "../api/client";

export default function ContactForm({ onToast }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [sending, setSending] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      await api.sendMessage(form);
      onToast("ส่งข้อความเรียบร้อยแล้ว ✓");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      onToast(err.message || "ส่งข้อความไม่สำเร็จ");
    } finally {
      setSending(false);
    }
  };

  return (
    <form className="contact-form reveal" onSubmit={handleSubmit}>
      <div className="form-row">
        <label>
          ชื่อ
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            autoComplete="name"
          />
        </label>
        <label>
          อีเมล
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
            autoComplete="email"
          />
        </label>
      </div>
      <label>
        หัวข้อ
        <input name="subject" value={form.subject} onChange={handleChange} />
      </label>
      <label>
        ข้อความ
        <textarea
          name="message"
          rows={4}
          value={form.message}
          onChange={handleChange}
          required
        />
      </label>
      <button className="btn primary" type="submit" disabled={sending}>
        {sending ? "กำลังส่ง..." : "ส่งข้อความ"}
      </button>
    </form>
  );
}
