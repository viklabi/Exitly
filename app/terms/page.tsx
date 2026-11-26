import type { Metadata } from "next";
import LegalLayout from "@/components/layout/LegalLayout";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Marketplace rules, NDA confidentiality, and escrow settlement terms on Exitly.",
};

const TERMS_SECTIONS = [
  {
    heading: "1. Marketplace Eligibility",
    body: "Sellers represent that financial metrics connected to Exitly accurately reflect business performance. Buyers agree to complete identity and proof-of-funds verification prior to accessing confidential data rooms.",
  },
  {
    heading: "2. Non-Disclosure & Confidentiality",
    body: "Information accessed inside an NDA-gated data room may only be used to evaluate a potential acquisition and may not be shared with third parties or used competitively.",
  },
  {
    heading: "3. Success Fees & Escrow Settlement",
    body: "Listing on Exitly is free. Upon closing an acquisition introduced through the platform, sellers pay a 4% success fee (minimum $1,500, capped at $40,000), settled via our licensed escrow partner.",
  },
  {
    heading: "4. Asset Handover",
    body: "Escrow funds are released to the seller once agreed code repositories, domains, customer accounts, and intellectual property have been verified as transferred by the buyer.",
  },
];

export default function TermsPage() {
  return (
    <LegalLayout
      badge="Legal · Terms"
      title="Terms of Service"
      lastUpdated="January 2025"
      summary="These placeholder terms govern startup listings, buyer proof-of-funds verification, NDA confidentiality, and escrow closings on Exitly."
      sections={TERMS_SECTIONS}
    />
  );
}