"use client";

import { useEffect, useRef, useState } from "react";

// Messages written in for the visitor, picked by ?topic= in the link
function prefill(params: URLSearchParams) {
  const topic = params.get("topic");
  if (topic === "launch") {
    return "Hi! I'd like to be notified when Fight IQ launches on iPhone.";
  }
  if (topic === "order") {
    const order = (params.get("order") ?? "").replace(/[^A-Za-z0-9_-]/g, "").slice(0, 40);
    return order ? `Hi, I need help with my order ${order}.\n\n` : "Hi, I need help with my order.\n\n";
  }
  return "";
}

type State = "idle" | "sending" | "sent";

export default function ContactForm() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [topic, setTopic] = useState("");
  const [website, setWebsite] = useState(""); // hidden field, only bots fill it
  const [state, setState] = useState<State>("idle");
  const [error, setError] = useState("");
  const openedAt = useRef(0);
  const emailRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    openedAt.current = Date.now();
    const params = new URLSearchParams(window.location.search);
    const text = prefill(params);
    setTopic(params.get("topic") ?? "");
    if (text) {
      setMessage((m) => m || text);
      // Message is ready, so the only thing left to fill in is the email
      emailRef.current?.focus();
    }
  }, []);

  async function send() {
    setError("");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Enter a valid email so we can reply.");
      return;
    }
    if (message.trim().length < 2) {
      setError("Write a message first.");
      return;
    }
    setState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          message: message.trim(),
          topic,
          website,
          elapsed: Date.now() - openedAt.current,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Could not send your message. Try again.");
      setState("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send your message. Try again.");
      setState("idle");
    }
  }

  if (state === "sent") {
    return (
      <div className="rounded-[1.75rem] border border-[#7C3AED]/14 bg-white shadow-[0_12px_32px_-16px_rgba(60,30,120,0.18)] px-7 py-10">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#7C3AED]/10">
          <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 12.5l5 5L20 6.5" fill="none" stroke="#7C3AED" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h2 className="hm-d mt-6 text-[2.6rem]">Message sent</h2>
        <p className="mt-3 max-w-xs text-[#2a1f45]/60">
          {"Thanks! We'll reply to "}
          <span className="text-[#7C3AED]">{email.trim()}</span>.
        </p>
      </div>
    );
  }

  const field =
    "w-full rounded-2xl border border-[#7C3AED]/14 bg-white shadow-[0_12px_32px_-16px_rgba(60,30,120,0.18)] px-4 text-base text-[#7C3AED] placeholder:text-[#2a1f45]/30 outline-none transition focus:border-[#a855f7]/70 focus:bg-[#7C3AED]/[0.07]";

  return (
    <form
      className="space-y-5 rounded-[1.75rem] border border-[#7C3AED]/14 bg-white shadow-[0_12px_32px_-16px_rgba(60,30,120,0.18)] p-6 md:p-8"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        if (state !== "sending") send();
      }}
    >
      <div>
        <label htmlFor="contact-email" className="mb-2 block text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-[#2a1f45]/55">
          Email
        </label>
        <input
          ref={emailRef}
          id="contact-email"
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className={`${field} h-14`}
        />
      </div>

      <div>
        <label htmlFor="contact-message" className="mb-2 block text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-[#2a1f45]/55">
          Message
        </label>
        <textarea
          id="contact-message"
          required
          rows={6}
          maxLength={5000}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="How can we help?"
          className={`${field} resize-y py-4 leading-relaxed`}
        />
      </div>

      {/* Hidden from people, catches spam bots */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="contact-website">Website</label>
        <input id="contact-website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
      </div>

      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={state === "sending"}
        className="flex h-13 w-full items-center justify-center rounded-full bg-[#7C3AED] text-[0.9rem] font-bold uppercase tracking-[0.08em] text-white transition hover:shadow-[0_10px_30px_-10px_rgba(124,58,237,0.45)] disabled:opacity-60"
      >
        {state === "sending" ? "Sending..." : "Send"}
      </button>
    </form>
  );
}
