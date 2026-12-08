"use client";

import { Mail, Send } from "lucide-react";
import { useState } from "react";
import { mailtoLink, whatsappLink } from "@/lib/site";
import { WhatsappIcon } from "./BrandIcons";

/**
 * No backend: this composes a message and opens the visitor's own WhatsApp or
 * email app with it. Nothing is sent from this site, so there is no fake "sent" state.
 */
export function ContactComposer({ email, whatsapp }: { email: string; whatsapp: string }) {
  const [name, setName] = useState("");
  const [topic, setTopic] = useState("Job opportunity");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);

  const compose = () => `Hi Chai, I'm ${name.trim()}.\n\nTopic: ${topic}\n\n${message.trim()}`;

  const open = (channel: "whatsapp" | "email") => {
    if (!name.trim() || !message.trim()) {
      setError("Please add your name and a short message.");
      return;
    }
    setError(null);
    const href =
      channel === "whatsapp"
        ? whatsappLink(whatsapp, compose())
        : mailtoLink(email, `${topic} — from ${name.trim()}`, compose());
    if (channel === "whatsapp") window.open(href, "_blank", "noopener,noreferrer");
    else window.location.href = href;
  };

  const field =
    "mt-2 w-full rounded-md border border-line bg-bg px-3.5 py-2.5 text-sm text-fg placeholder:text-muted/70 transition-colors focus:border-accent focus:outline-none";

  return (
    <form
      className="rounded-xl border border-line bg-surface p-6 md:p-8"
      onSubmit={(e) => {
        e.preventDefault();
        open("whatsapp");
      }}
      noValidate
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-medium">
          Your name
          <input className={field} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required placeholder="Jane Doe" />
        </label>
        <label className="block text-sm font-medium">
          Topic
          <select className={field} value={topic} onChange={(e) => setTopic(e.target.value)}>
            <option>Job opportunity</option>
            <option>Freelance project</option>
            <option>Collaboration</option>
            <option>Other</option>
          </select>
        </label>
      </div>
      <label className="mt-5 block text-sm font-medium">
        Message
        <textarea
          className={`${field} min-h-32 resize-y`}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
          placeholder="A few lines about the role or project…"
        />
      </label>

      {error && (
        <p role="alert" className="mt-4 text-sm text-warn">
          {error}
        </p>
      )}

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button type="submit" className="inline-flex h-11 items-center gap-2 rounded-md bg-fg px-5 text-sm font-medium text-bg transition-opacity hover:opacity-90">
          <WhatsappIcon className="size-4" /> Continue in WhatsApp
        </button>
        <button
          type="button"
          onClick={() => open("email")}
          className="inline-flex h-11 items-center gap-2 rounded-md border border-line-strong px-5 text-sm font-medium transition-colors hover:border-fg"
        >
          <Mail className="size-4" /> Continue by email
        </button>
      </div>
      <p className="mt-4 flex items-start gap-2 text-xs text-muted">
        <Send className="mt-px size-3.5 shrink-0" aria-hidden="true" />
        Nothing is sent from this page — your WhatsApp or email app opens with the message ready to review and send.
      </p>
    </form>
  );
}
