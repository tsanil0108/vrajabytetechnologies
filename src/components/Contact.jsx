import { useState } from "react";
import emailjs from "@emailjs/browser";
const EMAILJS_SERVICE_ID = "service_s157tkm";
const EMAILJS_TEMPLATE_ID = "template_fw1i5at";
const EMAILJS_PUBLIC_KEY = "eOZoZTm93KEmnzfUx";
export default function Contact({ services, initialService }) {
  return (
    <section id="contact">
      <div className="wrap split">
        <div>
          <label>● CONTACT</label>
          <h2>Let’s talk.</h2>
          <p>
            What would you like to make easier for your customers? Tell us how
            it works today and where they get stuck.
          </p>
          <p>
            <a href="tel:+917304603314">+91 73046 03314</a>
            <br />
            <a href="mailto:vrajabytetechnologies@gmail.com">
              vrajabytetechnologies@gmail.com
            </a>
          </p>
          <a className="btn" href="https://wa.me/917304603314">
            Chat on WhatsApp ↗
          </a>
        </div>
        <LeadForm services={services} initialService={initialService} />
      </div>
    </section>
  );
}

export function LeadForm({
  services,
  quote,
  onClientChange,
  initialService = "",
}) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    service: initialService,
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setSubmitted(false);
    setError("");
    const { name, value } = e.currentTarget;
    if (name === "name") onClientChange?.(value);
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (loading) return;
    if (!form.name.trim() || (!quote && !form.message.trim())) {
      setError("Please complete the required fields.");
      return;
    }
    const service = quote ? "Quotation request: " + quote.title : form.service;
    const details = [
      quote ? "Quotation request" : "Website enquiry",
      "Name: " + form.name.trim(),
      "Email: " + form.email,
      "Phone: " + (form.phone.trim() || "Not provided"),
      quote?.details || "Service: " + service,
      form.message.trim(),
    ]
      .filter(Boolean)
      .join("\n");
    setLoading(true);
    setError("");

    emailjs
      .send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          phone: form.phone.trim(),
          service,
          message: details,
        },
        EMAILJS_PUBLIC_KEY,
      )
      .then(() => {
        setSubmitted(true);
        setForm({
          name: "",
          phone: "",
          email: "",
          service: initialService,
          message: "",
        });
      })
      .catch(() =>
        setError(
          "Could not send. Retry or email vrajabytetechnologies@gmail.com.",
        ),
      )
      .finally(() => setLoading(false));
  };

  return (
    <form className="lead" onSubmit={handleSubmit}>
      <input
        name="name"
        autoComplete="name"
        aria-label="Your name"
        placeholder="Your name"
        value={form.name}
        onChange={handleChange}
        required
      />
      <input
        type="email"
        name="email"
        autoComplete="email"
        aria-label="Email"
        placeholder="Email address"
        value={form.email}
        onChange={handleChange}
        required
      />
      <label className="phoneField">
        <span>
          Mobile number <small>(optional)</small>
        </span>
        <input
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          enterKeyHint="next"
          dir="ltr"
          onFocus={(e) => {
            const field = e.currentTarget;
            setTimeout(() => {
              if (document.activeElement === field)
                field.scrollIntoView({ block: "center", behavior: "instant" });
            }, 300);
          }}
          name="phone"
          placeholder="+91 98765 43210"
          aria-label="Phone"
          value={form.phone}
          onChange={handleChange}
          maxLength={30}
        />
      </label>
      {!quote && (
        <select
          aria-label="Service"
          name="service"
          required
          value={form.service}
          onChange={handleChange}
        >
          <option value="">Choose a service</option>
          {services.map(([s]) => (
            <option key={s}>{s}</option>
          ))}
          <option>Free website audit</option>
          <option>Custom project</option>
        </select>
      )}
      <textarea
        name="message"
        aria-label="Project brief"
        required={!quote}
        maxLength={2000}
        rows={quote ? 2 : 4}
        placeholder={
          quote ? "Anything else? (optional)" : "What would you like to build?"
        }
        value={form.message}
        onChange={handleChange}
      />
      <small>
        We use EmailJS to receive your enquiry. Please leave out passwords and
        private customer data.
      </small>
      <button className="btn" disabled={loading}>
        {loading
          ? "Sending…"
          : quote
            ? "Request quotation by email ↗"
            : "Send enquiry ↗"}
      </button>
      <div role="status">
        {submitted
          ? quote
            ? "Quote request sent. We’ll reply by email."
            : "Thanks! Your enquiry was sent."
          : error}
      </div>
    </form>
  );
}
