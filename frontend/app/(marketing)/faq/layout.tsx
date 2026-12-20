import type { Metadata } from "next";


const FAQ_ENTRIES = [
  ["How do I start using Hirevix without a credit card?", "Create a free account with email or Google sign-in. The Free tier gives you A4 Resume Studio access, baseline 28-point ATS diagnostics, public template browsing, and job pipeline tracking with zero card required."],
  ["What happens to my resumes if I stay on or return to Free?", "Your documents, skill milestones, and saved items remain intact in your account. You can always view and export your existing work on the Free tier."],
  ["How does Hirevix compute ATS compatibility scores?", "Hirevix runs a deterministic 28-point check inspecting reading order, structural headings, contact parseability, quantified impact density, and keyword overlap against a target job description. Scores reflect structural and keyword checks rather than a guarantee of recruiter selection."],
  ["Does AI rewrite or invent resume claims automatically?", "No. Suggestions appear side-by-side in a review diff grounded strictly in facts you provide. Nothing is written to your document without explicit accept/edit confirmation, and zero employers, degrees, or numbers are invented."],
  ["Which formats do Resume Studio exports support?", "Resume Studio exports clean selectable vector A4 PDFs designed for parser compatibility with Workday, Greenhouse, Lever, and iCIMS."],
  ["Are Pro subscriptions billed with automatic recurring charges?", "No. Pro (???99 / 30 days) and Pro Plus (???199 / 30 days) support transparent UPI / QR and card payments verified cleanly without automatic lock-in auto-debits."],
  ["How long does UPI UTR payment verification take?", "Submit your 12-digit UTR reference after completing payment inside the Pricing dialog. Verified receipts activate Pro immediately upon confirmation by the Finance verification queue."],
  ["Who can view my resumes, interview transcripts, and saved jobs?", "Your workspace data stays private to your account. We do not sell candidate resumes to third-party recruiters or external brokers."],
] as const;

export const metadata: Metadata = {
  alternates: { canonical: "/faq" },
  title: "Frequently Asked Questions",
  description: "Find clear answers about Hirevix accounts, resume tools, ATS checks, billing, privacy, and career features.",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FAQ_ENTRIES.map(([question, answer]) => ({
              "@type": "Question",
              name: question,
              acceptedAnswer: { "@type": "Answer", text: answer },
            })),
          }).replace(/</g, "\\u003c"),
        }}
      />
      {children}
    </>
  );
}
