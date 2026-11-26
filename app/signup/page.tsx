import { Suspense } from "react";
import type { Metadata } from "next";
import SignUpForm, { type UserRole } from "@/components/auth/SignUpForm";

export const metadata: Metadata = {
  title: "Create account",
  description: "Join Exitly for free to buy or sell revenue-verified startups.",
};

interface SignUpPageProps {
  searchParams: Promise<{ role?: string }>;
}

async function SignUpContent({ searchParams }: SignUpPageProps) {
  const params = await searchParams;
  const initialRole: UserRole =
    params.role === "buyer" ? "buyer" : "seller";

  return <SignUpForm initialRole={initialRole} />;
}

export default function SignUpPage({ searchParams }: SignUpPageProps) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <SignUpContent searchParams={searchParams} />
    </Suspense>
  );
}