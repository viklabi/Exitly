"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, CheckCircle2, Star } from "lucide-react";
import AuthLayout from "./AuthLayout";
import OAuthButtons from "./OAuthButtons";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import AppImage from "@/components/ui/AppImage";

function LoginBrandPanel() {
  return (
    <div>
      <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-indigo-100">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
        <span>$412M in closed acquisitions</span>
      </div>

      <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
        The trusted way to buy and sell startups.
      </h2>

      {/* Snapquote Deal Card */}
      <div className="relative mt-8 rounded-2xl bg-white p-5 text-slate-900 shadow-2xl">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500 font-bold text-white">
              S
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Snapquote</h3>
              <p className="text-xs text-slate-500">
                Invoicing SaaS for freelancers
              </p>
            </div>
          </div>
          <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
            ✓ Sold
          </span>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2.5">
          <div className="rounded-xl bg-slate-50 p-2.5">
            <p className="text-[10px] text-slate-400">Asking price</p>
            <p className="mt-0.5 text-sm font-bold text-slate-900">$780,000</p>
          </div>
          <div className="rounded-xl bg-slate-50 p-2.5">
            <p className="text-[10px] text-slate-400">YoY growth</p>
            <p className="mt-0.5 text-sm font-bold text-emerald-600">127%</p>
          </div>
          <div className="rounded-xl bg-slate-50 p-2.5">
            <p className="text-[10px] text-slate-400">Time to close</p>
            <p className="mt-0.5 text-sm font-bold text-slate-900">28 days</p>
          </div>
        </div>

        {/* Floating Escrow Settled Badge */}
        <div className="mt-3 flex justify-end sm:-mb-8">
          <div className="inline-flex items-center gap-2 rounded-xl border border-slate-100 bg-white px-3 py-1.5 text-xs shadow-lg">
            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
            <div>
              <p className="font-semibold text-slate-900">Escrow settled</p>
              <p className="text-[10px] text-slate-400">Aug 14, 2025</p>
            </div>
          </div>
        </div>
      </div>

      {/* Founder Testimonial */}
      <div className="mt-10 border-t border-white/10 pt-6">
        <div className="flex items-center gap-1 text-amber-400">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="h-3.5 w-3.5 fill-amber-400" />
          ))}
        </div>
        <blockquote className="mt-3 text-sm leading-relaxed text-indigo-100">
          &ldquo;Every buyer who reached out was already verified. I sold
          Snapquote above asking in under a month — without a single tire
          kicker.&rdquo;
        </blockquote>
        <div className="mt-4 flex items-center gap-3">
          <AppImage
            src="/images/avatars/maya-chen.png"
            alt="Maya Chen"
            width={34}
            height={34}
            fallbackText="Maya Chen"
            containerClassName="h-8 w-8 rounded-full border border-white/20"
          />
          <div>
            <p className="text-xs font-semibold text-white">Maya Chen</p>
            <p className="text-[11px] text-indigo-300">
              Founder, Snapquote · Sold on Exitly
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError("Please enter both your work email and password.");
      return;
    }
    setError("");
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      router.push("/browse");
    }, 450);
  };

  return (
    <AuthLayout
      topPromptText="New to Exitly?"
      topLinkLabel="Create account"
      topLinkHref="/signup"
      brandPanel={<LoginBrandPanel />}
    >
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Welcome back
        </h1>
        <p className="mt-1.5 text-sm text-slate-500">
          Log in to manage your listings, offers and saved startups.
        </p>

        <div className="mt-6">
          <OAuthButtons
            onGoogleClick={() => router.push("/browse")}
            onGithubClick={() => router.push("/browse")}
          />
        </div>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <Input
            id="login-email"
            type="email"
            label="Work email"
            placeholder="maya@snapquote.io"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <Input
            id="login-password"
            type="password"
            label="Password"
            placeholder="••••••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            labelRight={
              <Link
                href="/login?reset=1"
                className="text-xs font-medium text-brand hover:text-brand-hover"
              >
                Forgot password?
              </Link>
            }
            required
          />

          <label className="flex items-center gap-2.5 pt-0.5 text-xs text-slate-600 cursor-pointer">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 accent-brand"
            />
            <span>Keep me logged in for 30 days</span>
          </label>

          {error && (
            <p className="rounded-lg bg-rose-50 px-3 py-2 text-xs text-rose-600">
              {error}
            </p>
          )}

          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            disabled={isSubmitting}
            rightIcon={<ArrowRight className="h-4 w-4" />}
          >
            {isSubmitting ? "Logging in..." : "Log in"}
          </Button>
        </form>

        <p className="mt-6 text-center text-xs text-slate-500">
          Don&apos;t have an account?{" "}
          <Link
            href="/signup"
            className="font-semibold text-brand hover:text-brand-hover"
          >
            Sign up for free
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}