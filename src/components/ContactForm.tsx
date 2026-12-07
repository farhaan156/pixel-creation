import { useState, type FormEvent } from "react";
import { CONTACT_EMAIL, services } from "../data/content";

// Messages are emailed to CONTACT_EMAIL via FormSubmit (https://formsubmit.co).
// To use another service (e.g. Formspree) set VITE_FORM_ENDPOINT in .env.
const FORM_ENDPOINT =
  (import.meta.env.VITE_FORM_ENDPOINT as string | undefined) || `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm({ service, onServiceChange }: { service: string; onServiceChange: (v: string) => void }) {
  const [status, setStatus] = useState<Status>("idle");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");
    try {
      const response = await fetch(FORM_ENDPOINT, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(form) });
      if (!response.ok) throw new Error(`Form endpoint responded with ${response.status}`);
      form.reset();
      onServiceChange("");
      setStatus("sent");
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  }

  return (
    <form onSubmit={submit} className="rounded-2xl border border-white/10 bg-[#0c222b] p-6 shadow-[0_30px_70px_-40px_rgb(16_45_58/0.5)] sm:p-8">
      <h3 className="font-display text-[24px] font-medium">Tell us what you have in mind.</h3>
      <input type="hidden" name="_subject" value="New website enquiry – Pixel Creation" />
      <input type="hidden" name="_template" value="table" />
      <input type="hidden" name="_captcha" value="false" />
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: "none" }} />
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label>Your name<input required name="name" placeholder="e.g. Alex" /></label>
        <label>Email address<input required type="email" name="email" placeholder="you@example.com" /></label>
      </div>
      <label className="mt-5">
        What are you looking for?
        <select required name="service" value={service} onChange={(e) => onServiceChange(e.target.value)}>
          <option value="" disabled>Choose a service</option>
          {services.map((s) => <option key={s.name}>{s.name}</option>)}
          <option>Something else / not sure yet</option>
        </select>
      </label>
      <label className="mt-5">Your message<textarea required name="message" placeholder="A little about your idea, goals, or project…" /></label>
      <button
        disabled={status === "sending"}
        className="mt-5 flex w-full items-center justify-between rounded-full bg-[#007e89] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#00929f] disabled:opacity-60"
        type="submit"
      >
        <span>{status === "sending" ? "Sending…" : status === "sent" ? "Message received, thank you" : "Send message"}</span>
        <span>↗</span>
      </button>
      <p role="status" aria-live="polite" className={`mt-3 text-[13px] ${status === "error" ? "text-[#ff8a80]" : "text-[#4fd1d9]"}`}>
        {status === "sent" && "Thanks! We’ll get back to you shortly."}
        {status === "error" && "Sorry, your message didn’t go through. Please try again in a moment."}
      </p>
    </form>
  );
}
