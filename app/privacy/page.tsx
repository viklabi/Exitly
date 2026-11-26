import type { Metadata } from "next";
import LegalLayout from "@/components/layout/LegalLayout";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Exitly protects founder financial data, NDA rooms, and buyer verification records.",
};

const PRIVACY_SECTIONS = [
  {
    heading: "1. Information We Collect",
    body: "We collect account details (name, work email, role) along with read-only revenue verification metrics (via Stripe, Paddle, or banking integrations) for sellers and proof-of-funds verification records for buyers.",
  },
  {
    heading: "2. NDA-Gated Financial Confidentiality",
    body: "Sensitive startup metrics, domains, and P&L documents remain masked from public visitors and are only shared with verified buyers after you explicitly approve their NDA request.",
  },
  {
    heading: "3. Security & Encryption",
    body: "All data rooms, verification tokens, and escrow records are protected with 256-bit encryption in transit and at rest under SOC 2 Type II controls.",
  },
  {
    heading: "4. Contact & Data Requests",
    body: "You may request export or deletion of your account and connected financial tokens at any time by contacting privacy@exitly.io.",
  },
];

export default function PrivacyPage() {
  return (
    <LegalLayout
      badge="Legal · Privacy"
      title="Privacy Policy"
      lastUpdated="January 2025"
      summary="This placeholder summarizes how Exitly handles founder financial connections, NDA-protected data rooms, and verified acquirer credentials."
      sections={PRIVACY_SECTIONS}
    />
  );
}