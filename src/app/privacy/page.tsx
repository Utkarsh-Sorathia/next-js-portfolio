import { Metadata } from "next";
import Link from "next/link";
import { Bot, Globe, HeartHandshake, Mail, Newspaper, ShieldCheck, UserRoundCheck, type LucideIcon } from "lucide-react";
import PageBox from "@/Components/core/PageBox";
import ResponsiveBox from "@/Components/core/ResponsiveBox";
import ConstrainedBox from "@/Components/core/constrained-box";
import CardBox from "@/Components/core/CardBox";
import SectionTitle from "@/Components/common/SectionTitle";
import { baseURL } from "@/utils/api";

export const metadata: Metadata = {
  title: "Privacy Policy | Utkarsh Sorathia",
  description: "What data utkarshsorathia.in collects, why, and how to get it removed.",
  alternates: { canonical: `${baseURL}/privacy` },
};

const LAST_UPDATED = "16 December 2026";

const sections: { heading: string; icon: LucideIcon; body: React.ReactNode }[] = [
  {
    heading: "Visiting the site",
    icon: Globe,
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
    icon: Bot,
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
    icon: Mail,
    body: (
      <>
        When you send a message through the contact form, your name, email, project type
        and message are stored and forwarded to my inbox by email
        (sent through Resend), so I can reply to you.
      </>
    ),
  },
  {
    heading: "Newsletter",
    icon: Newspaper,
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
    icon: ShieldCheck,
    body: (
      <>
        The contact form, newsletter sign-up and chat are protected by Google reCAPTCHA, which is
        subject to Google&apos;s{" "}
        <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="underline text-(--primaryColor)">
          Privacy Policy
        </a>{" "}
        and{" "}
        <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer" className="underline text-(--primaryColor)">
          Terms of Service
        </a>
        .
      </>
    ),
  },
  {
    heading: "What I don't do",
    icon: HeartHandshake,
    body: <>I don&apos;t sell your data or use it for advertising.</>,
  },
  {
    heading: "Your data",
    icon: UserRoundCheck,
    body: (
      <>
        To ask what data I hold about you, or to have it deleted, email{" "}
        <a href="mailto:utkarshsor03@gmail.com" className="underline text-(--primaryColor)">
          utkarshsor03@gmail.com
        </a>
        .
      </>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <PageBox>
      {/* No background here: the body is the same colour, and a solid one would hide the snow. */}
      <ResponsiveBox classNames="min-h-screen lg:px-12 xl:px-40">
        <ConstrainedBox classNames="px-4 pt-32 pb-16">
          <h1 className="sr-only">Privacy Policy</h1>
          <SectionTitle>
            Privacy <span className="text-(--primaryColor)">Policy</span>
          </SectionTitle>
          <div className="text-center">
            <p className="text-(--textColorLight) leading-relaxed">
              This page explains what data{" "}
              <Link href="/" className="underline text-(--primaryColor)">utkarshsorathia.in</Link>{" "}
              collects and why.
            </p>
            <p className="inline-block mt-4 px-3 py-1 rounded-full border border-white/15 bg-zinc-900 text-xs text-(--textColorLight)">
              Last updated: {LAST_UPDATED}
            </p>
          </div>

          <div className="w-full max-w-5xl mx-auto mt-10 grid gap-5 md:grid-cols-2">
            {sections.map(({ heading, icon: Icon, body }, i) => (
              // An odd last card takes the full row, so the grid never ends with a gap.
              <section key={heading} className={i === sections.length - 1 && i % 2 === 0 ? "md:col-span-2" : undefined}>
                <CardBox classNames="h-full p-5 pt-6 sm:p-6 sm:pt-7">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="flex items-center justify-center w-10 h-10 shrink-0 rounded-xl bg-(--primaryColor)/10 text-(--primaryColor)">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <h2 className="text-lg font-semibold text-(--textColor)">{heading}</h2>
                  </div>
                  <p className="text-[15px] text-(--textColorLight) leading-relaxed">{body}</p>
                </CardBox>
              </section>
            ))}
          </div>
        </ConstrainedBox>
      </ResponsiveBox>
    </PageBox>
  );
}
