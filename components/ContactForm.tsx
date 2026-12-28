"use client";

import { useState, type FormEvent } from "react";

const TO = "kngsley2018@gmail.com";

// Web3Forms emails each submission straight to the address the key was created for.
// The key is meant to be public. Without one, the form falls back to opening the
// visitor's email app with the message filled in.
const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

type Status = "idle" | "sending" | "sent" | "error";

function mailtoFor(
  name: string,
  email: string,
  company: string,
  message: string,
  comments: string,
) {
  const subject = `Automation enquiry from ${name}${company ? `, ${company}` : ""}`;
  const details = [`Name: ${name}`, `Email: ${email}`];
  if (company) details.push(`Company: ${company}`);
  const extra = comments ? `\n\nAdditional comments:\n${comments}` : "";
  const body = `${message}${extra}\n\n—\n${details.join("\n")}`;
  return `mailto:${TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const company = String(data.get("company") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const comments = String(data.get("comments") ?? "").trim();

    if (!WEB3FORMS_KEY) {
      window.location.href = mailtoFor(name, email, company, message, comments);
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `Automation enquiry from ${name}${company ? `, ${company}` : ""}`,
          from_name: "Portfolio contact form",
          name,
          email,
          company: company || "—",
          message,
          comments: comments || "—",
          botcheck: data.get("botcheck") ? true : "",
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { success?: boolean };
      if (!res.ok || !json.success) throw new Error("Send failed");
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  // The outer wrapper is what scrolls into view and animates in, so swapping between
  // the form and the thanks message doesn't leave a hidden element behind.
  return (
    <div className="contact-form-wrap" id="contact">
      {status === "sent" ? (
        <div className="contact-form cf-done" role="status">
          <h2>Thank you for your message.</h2>
        </div>
      ) : (
        <form className="contact-form" onSubmit={handleSubmit}>
          <p className="kicker">Start a conversation</p>
          <div className="cf-fields">
            <label>
              <span>Name</span>
              <input name="name" type="text" autoComplete="name" required placeholder="Your name" />
            </label>
            <label>
              <span>Email</span>
              <input
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="you@company.com"
              />
            </label>
            <label>
              <span>
                Company <em>· optional</em>
              </span>
              <input
                name="company"
                type="text"
                autoComplete="organization"
                placeholder="Company name"
              />
            </label>
            <label>
              <span>The work</span>
              <textarea
                name="message"
                rows={5}
                required
                placeholder="What's taking up your team's time? e.g. we copy invoices from email into our accounting tool by hand every week."
              />
            </label>
            <label>
              <span>
                Anything else <em>· optional</em>
              </span>
              <textarea
                name="comments"
                rows={3}
                className="cf-short"
                placeholder="Timelines, tools you already use, budget, or anything I should know."
              />
            </label>
          </div>
          {/* Spam trap: hidden from people, filled in by bots */}
          <input
            className="cf-trap"
            type="checkbox"
            name="botcheck"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />
          <div className="cf-foot">
            <button className="button" type="submit" disabled={status === "sending"}>
              {status === "sending" ? "Sending…" : "Send message →"}
            </button>
            {status === "error" && (
              <p className="cf-note cf-error" role="alert">
                That didn&apos;t send. Please try again, or email me at{" "}
                <a href={`mailto:${TO}`}>{TO}</a>.
              </p>
            )}
          </div>
        </form>
      )}
    </div>
  );
}
