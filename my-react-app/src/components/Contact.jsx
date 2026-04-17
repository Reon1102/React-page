import { useState } from "react";
import SectionTitle from "./SectionTitle";
import useReveal from "./useReveal";
import { useLang } from "../i18n/LangContext";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const ref = useReveal();
  const { tr } = useLang();
  const c = tr.contact;

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(c.alert);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section className="section" id="contact" ref={ref}>
      <div className="container">
        <SectionTitle title={c.title} />
        <div className="card contact-card reveal">
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">{c.nameLabel}</label>
              <input id="name" name="name" type="text" placeholder={c.namePlaceholder} value={form.name} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="email">{c.emailLabel}</label>
              <input id="email" name="email" type="email" placeholder={c.emailPlaceholder} value={form.email} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="message">{c.messageLabel}</label>
              <textarea id="message" name="message" placeholder={c.messagePlaceholder} value={form.message} onChange={handleChange} required />
            </div>
            <button type="submit" className="btn-submit">{c.submit}</button>
          </form>
        </div>
      </div>
    </section>
  );
}
