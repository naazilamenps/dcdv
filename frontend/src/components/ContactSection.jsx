import React, { useState } from "react";
import { Mail, Send, Check } from "lucide-react";

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    // Mock submission — store locally
    try {
      const list = JSON.parse(localStorage.getItem("contact_messages") || "[]");
      list.push({ ...form, ts: Date.now() });
      localStorage.setItem("contact_messages", JSON.stringify(list));
    } catch (e) {
      // ignore
    }
    setSent(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 3500);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-inner">
        <div className="contact-copy">
          <span className="frame-label">FRAME 06</span>
          <h2>
            LET&apos;S
            <br />
            BUILD
            <br />
            TOGETHER
          </h2>
          <span className="accent-line" />
          <p>
            Have a brief, a brick, or a wild idea? Drop a message —
            I usually reply within 48 hours.
          </p>
          <a href="mailto:hello@example.com" className="contact-mail">
            <Mail size={16} /> hello@example.com
          </a>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            <span>Your Name</span>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g. Alex Carter"
            />
          </label>
          <label>
            <span>Email</span>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="alex@studio.com"
            />
          </label>
          <label>
            <span>Message</span>
            <textarea
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Tell me about your project..."
            />
          </label>
          <button type="submit" className="btn-primary contact-submit">
            {sent ? (
              <>
                <Check size={14} /> Sent
              </>
            ) : (
              <>
                Send Message <Send size={14} />
              </>
            )}
          </button>
        </form>
      </div>
      <div className="contact-footer">
        <span>© {new Date().getFullYear()} Naaxil Amen — Built with bricks &amp; pixels.</span>
      </div>
    </section>
  );
};

export default ContactSection;
