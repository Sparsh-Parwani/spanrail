import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { TopNav } from "@/components/layout/TopNav";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Spanrail handles website telemetry, demo requests, and customer trace data.",
};

const PRIVACY_SUMMARY = [
  "No sale of customer contact or telemetry data.",
  "No foundation model training on ingested OpenTelemetry spans.",
  "Customer-controlled 30, 90, or 365-day retention with EU/UK regional pinning.",
] as const;

export default function PrivacyPage() {
  return (
    <div className="min-h-dvh">
      <TopNav />
      <main id="main-content" className="pt-20 pb-16 md:pt-28 md:pb-20">
        <div className="spanrail-container max-w-[740px]">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-[13px] font-medium text-[var(--ink-secondary)] transition-colors duration-200 lg:text-[13.5px] [@media(hover:hover)]:hover:text-[var(--ink-primary)]"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" />
            <span>Back to Spanrail</span>
          </Link>

          <h1 className="display-h2 mt-3">Privacy policy</h1>
          <p className="tabular-telemetry mt-2 text-[11.5px] text-[var(--ink-muted)] lg:text-[12.5px]">
            Updated November 2026
          </p>

          <div className="mt-6 rounded-2xl border border-[var(--border-whisper)] bg-[var(--bg-surface)] p-4 sm:p-5">
            <p className="text-[13px] font-medium text-[var(--ink-primary)]">
              Core commitments
            </p>
            <ul className="mt-2.5 space-y-2 text-[12.5px] leading-[1.55] md:text-[13px] lg:text-[14px]">
              {PRIVACY_SUMMARY.map((line) => (
                <li
                  key={line}
                  className="flex items-start gap-2.5 text-[var(--ink-secondary)]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--status-pass-dot)]"
                  />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 max-w-[62ch] space-y-7 divide-y divide-[var(--border-whisper)] text-[13.5px] leading-[1.65] text-[var(--ink-secondary)] md:text-[14px] lg:text-[15px] lg:leading-[1.7]">
            <p>
              Spanrail Inc. collects only the minimum information required to
              operate the platform and respond to architecture briefing
              requests. We never sell customer data or train foundation models
              on ingested OpenTelemetry spans.
            </p>

            <section className="pt-7">
              <h2 className="text-[16.5px] font-medium text-[var(--ink-primary)] lg:text-[18px]">
                1. Information submitted via briefing requests
              </h2>
              <p className="mt-2">
                The request form on this site is a sample. Your work email,
                estimated monthly trace volume, and selected runtime stack are
                used once to create a starter configuration. They are not saved
                or sent to anyone, and no meeting is booked.
              </p>
            </section>

            <section className="pt-7">
              <h2 className="text-[16.5px] font-medium text-[var(--ink-primary)] lg:text-[18px]">
                2. Telemetry and data retention
              </h2>
              <p className="mt-2">
                Production trace payloads are subject to customer-selected
                retention windows (30, 90, or 365 days) and inline edge PII
                redaction policies. EU and UK customers may pin ingestion and
                storage exclusively within EU regions under GDPR Standard
                Contractual Clauses.
              </p>
            </section>
          </div>

          <div className="mt-10 flex flex-wrap gap-3 border-t border-[var(--border-whisper)] pt-6">
            <Link
              href="/security"
              className="btn-tactile inline-flex min-h-[44px] items-center rounded-full border border-[var(--border-whisper)] bg-[var(--bg-surface)] px-4 text-[13.5px] font-medium text-[var(--ink-primary)] [@media(hover:hover)]:hover:border-[var(--border-hover)]"
            >
              Security architecture
            </Link>
            <Link
              href="/terms"
              className="btn-tactile inline-flex min-h-[44px] items-center rounded-full border border-[var(--border-whisper)] bg-[var(--bg-surface)] px-4 text-[13.5px] font-medium text-[var(--ink-primary)] [@media(hover:hover)]:hover:border-[var(--border-hover)]"
            >
              Terms of service
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}