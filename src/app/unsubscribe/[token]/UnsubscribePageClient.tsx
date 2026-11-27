"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, Loader2, MailX, TriangleAlert } from "lucide-react";
import GlassCard from "@/Components/v2/fx/GlassCard";

type Status = "loading" | "valid" | "invalid" | "submitting" | "done" | "error";

export default function UnsubscribePageClient({ token }: { token: string }) {
  const [status, setStatus] = useState<Status>("loading");
  const [email, setEmail] = useState<string | null>(null);

  // Verify token on load
  useEffect(() => {
    const verify = async () => {
      try {
        const res = await fetch(`/api/unsubscribe/verify?token=${encodeURIComponent(token)}`);
        if (!res.ok) throw new Error("Invalid token");

        const data = await res.json();
        if (data.email) {
          setEmail(data.email);
          setStatus("valid");
        } else {
          setStatus("invalid");
        }
      } catch {
        setStatus("invalid");
      }
    };

    verify();
  }, [token]);

  const handleUnsubscribe = async () => {
    setStatus("submitting");
    try {
      const res = await fetch("/api/unsubscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });
      const data = await res.json();
      setStatus(res.ok && data.success ? "done" : "error");
    } catch {
      setStatus("error");
    }
  };

  const view = {
    loading: { icon: Loader2, spin: true, kicker: "Newsletter", title: "Checking", accent: "your link…", body: null },
    valid: {
      icon: MailX,
      kicker: "Newsletter",
      title: "Leaving",
      accent: "so soon?",
      body: (
        <>
          This will remove <span className="break-all font-semibold text-ink">{email}</span> from the newsletter. You
          won&apos;t get any more emails about new posts.
        </>
      ),
    },
    submitting: { icon: Loader2, spin: true, kicker: "Newsletter", title: "Removing", accent: "you…", body: null },
    done: {
      icon: Check,
      kicker: "Unsubscribed",
      title: "You're",
      accent: "off the list.",
      body: <>Your address has been deleted. Thanks for reading. You&apos;re welcome back any time.</>,
    },
    invalid: {
      icon: TriangleAlert,
      kicker: "Link problem",
      title: "Invalid",
      accent: "link.",
      body: <>This unsubscribe link is invalid or has expired.</>,
    },
    error: {
      icon: TriangleAlert,
      kicker: "Something broke",
      title: "Not",
      accent: "this time.",
      body: <>Something went wrong. Please try again later.</>,
    },
  }[status];

  const Icon = view.icon;
  const busy = status === "loading" || status === "submitting";

  return (
    <section className="mx-auto flex min-h-[85vh] max-w-[84rem] items-center justify-center px-4 pb-16 pt-28 sm:px-6 lg:px-10">
      <GlassCard frost className="w-full max-w-lg p-7 sm:p-10">
        <div aria-live="polite" className="rise">
          <span
            className={`grid h-14 w-14 place-items-center rounded-full ${
              status === "done" ? "bg-highlight text-on-highlight" : "bg-ink text-canvas"
            }`}
          >
            <Icon className={`h-6 w-6 ${"spin" in view && view.spin ? "animate-spin" : ""}`} aria-hidden="true" />
          </span>

          <p className="mt-7 font-mono text-xs uppercase tracking-[0.2em] text-muted">{view.kicker}</p>
          <h1 className="mt-3 font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight text-ink sm:text-5xl">
            {view.title} <em className="font-serif font-normal normal-case italic text-highlight">{view.accent}</em>
          </h1>
          {view.body && <p className="mt-5 leading-relaxed text-muted">{view.body}</p>}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          {(status === "valid" || status === "submitting") && (
            <button
              onClick={handleUnsubscribe}
              disabled={busy}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-4 font-bold text-on-accent shadow-[0_0_40px_-8px_var(--fx-glow)] transition-transform hover:-translate-y-0.5 disabled:opacity-60"
            >
              {status === "submitting" ? "Unsubscribing…" : "Yes, unsubscribe"}
            </button>
          )}
          {status === "error" && (
            <button
              onClick={handleUnsubscribe}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-4 font-bold text-on-accent transition-transform hover:-translate-y-0.5"
            >
              Try again
            </button>
          )}
          {!busy && (
            <Link
              href={status === "done" ? "/blogs" : "/"}
              className="glass glass-lite inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:text-highlight"
            >
              <ArrowLeft className="h-4 w-4" />
              {status === "valid" ? "Keep me subscribed" : status === "done" ? "Read the blog" : "Back to home"}
            </Link>
          )}
        </div>
      </GlassCard>
    </section>
  );
}
