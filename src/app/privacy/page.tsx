import { Metadata } from "next";
import Link from "next/link";
import Strings from "@/constants/strings";
import { baseURL } from "@/utils/api";

export const metadata: Metadata = {
  title: "Privacy Policy | Utkarsh Sorathia",
  description: "What data utkarshsorathia.in collects, why, and how to get it removed.",
  alternates: { canonical: `${baseURL}/privacy` },
};

const LAST_UPDATED = "30 September 2026";

const linkClass = "font-medium text-ink underline decoration-highlight/50 underline-offset-4 transition-colors hover:text-highlight";

const sections: { heading: string; body: React.ReactNode }[] = [
  {
    heading: "Visiting the site",
    body: (
      <>
        When you load a page, your IP address and the approximate location derived from it
        (city, region, country) are logged, along with the time of the visit. Anonymous usage
        and performance statistics are also collected through Vercel Analytics, Vercel Speed
        Insights, NavigationPulse and, where enabled, Google Analytics.
      </>
    ),
  },
  {
    heading: "AI chat assistant",
    body: (
      <>
        Messages you send to the chat assistant are processed by Groq to generate a reply. The
        message, the reply, your IP address and your browser&apos;s user agent are stored so I can
        review conversations and improve the assistant. Please don&apos;t share sensitive personal
        information in the chat.
      </>
    ),
  },
  {
    heading: "Contact form",
    body: (
      <>
        When you send a message through the contact form, your name, email, subject and message
        are stored and forwarded to my inbox by email (sent through Resend), so I can reply to you.
      </>
    ),
  },
  {
    heading: "Newsletter",
    body: (
      <>
        If you subscribe, your email address is stored and used only to send you new blog posts,
        through Resend. Every email has an unsubscribe link, which deletes your address
        immediately.
      </>
    ),
  },
  {
    heading: "Spam protection",
    body: (
      <>
        The contact form, newsletter sign-up and chat are protected by Google reCAPTCHA, which is
        subject to Google&apos;s{" "}
        <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className={linkClass}>
          Privacy Policy
        </a>{" "}
        and{" "}
        <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer" className={linkClass}>
          Terms of Service
        </a>
        .
      </>
    ),
  },
  {
    heading: "What I don't do",
    body: <>I don&apos;t sell your data or use it for advertising.</>,
  },
  {
    heading: "Your data",
    body: (
      <>
        To ask what data I hold about you, or to have it deleted, email{" "}
        <a href={`mailto:${Strings.email}`} className={linkClass}>
          {Strings.email}
        </a>
        .
      </>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <section className="mx-auto max-w-[84rem] px-4 pb-16 pt-28 sm:px-6 sm:pt-32 lg:px-10">
      <div className="mx-auto max-w-3xl">
        <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-muted">
          <span className="text-highlight">Legal</span>
          <span className="h-px w-10 bg-line" />
          Updated {LAST_UPDATED}
        </p>
        <h1 className="mt-5 font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-tight text-ink sm:text-6xl">
          Privacy <em className="font-serif font-normal normal-case italic text-highlight">policy.</em>
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-muted">
          This page explains what data{" "}
          <Link href="/" className={linkClass}>utkarshsorathia.in</Link>{" "}
          collects and why.
        </p>

        <ol className="mt-12 divide-y divide-line border-y border-line">
          {sections.map(({ heading, body }, i) => (
            <li key={heading} className="grid gap-2 py-7 sm:grid-cols-[3.5rem_1fr] sm:gap-6">
              <span aria-hidden="true" className="font-mono text-xs text-muted sm:pt-1.5">
                {String(i + 1).padStart(2, "0")}
              </span>
              <section>
                <h2 className="font-display text-xl font-bold text-ink">{heading}</h2>
                <p className="mt-2 leading-relaxed text-muted">{body}</p>
              </section>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
