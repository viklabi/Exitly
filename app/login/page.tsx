import type { Metadata } from "next";
import LoginForm from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: "Log in",
  description: "Log in to manage your Exitly listings, offers, and saved startups.",
};

export default function LoginPage() {
  return <LoginForm />;
}