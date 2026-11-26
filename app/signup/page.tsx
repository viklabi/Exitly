import type { Metadata } from "next";
import SignUpForm, { type UserRole } from "@/components/auth/SignUpForm";

export const metadata: Metadata = {
  title: "Create account",
  description: "Join Exitly for free to buy or sell revenue-verified startups.",
};

interface SignUpPageProps {
  searchParams: Promise<{ role?: string }>;
}

export default async function SignUpPage({ searchParams }: SignUpPageProps) {
  const params = await searchParams;
  const initialRole: UserRole =
    params.role === "buyer" ? "buyer" : "seller";

  return <SignUpForm initialRole={initialRole} />;
}