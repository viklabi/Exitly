"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Building2,
  Check,
  DollarSign,
  Landmark,
  Search,
  ShieldCheck,
  User,
} from "lucide-react";
import AuthLayout from "./AuthLayout";
import OAuthButtons from "./OAuthButtons";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

export type UserRole = "seller" | "buyer";

interface SignUpFormProps {
  initialRole?: UserRole;
}

const ROLE_BRAND_CONTENT: Record<
  UserRole,
  {
    badge: string;
    headline: string;
    features: { title: string; desc: string; icon: typeof DollarSign }[];
    footerNote: string;
  }
> = {
  seller: {
    badge: "For founders",
    headline: "Sell to buyers who are ready to wire.",
    features: [
      {
        title: "Free to list",
        desc: "4% success fee only when you close — capped at $40,000.",
        icon: DollarSign,
      },
      {
        title: "Verified buyers only",
        desc: "Every buyer passes ID and proof-of-funds checks.",
        icon: ShieldCheck,
      },
      {
        title: "Escrow on every deal",
        desc: "Get paid once the handover is confirmed.",
        icon: Landmark,
      },
    ],
    footerNote: "2,300+ verified buyers joined in the last 12 months",
  },
  buyer: {
    badge: "For acquirers",
    headline: "Acquire profitable, Stripe-verified startups.",
    features: [
      {
        title: "Verified revenue & profit",
        desc: "Direct Stripe, Paddle & bank connections on every listing.",
        icon: ShieldCheck,
      },
      {
        title: "Instant NDA data rooms",
        desc: "Sign an NDA in one click to inspect cohorts and P&L.",
        icon: Building2,
      },
      {
        title: "Escrow-protected closing",
        desc: "Funds stay safe until code, domain & accounts transfer.",
        icon: Landmark,
      },
    ],
    footerNote: "1,284 revenue-verified startups open for offers today",
  },
};

function SignUpBrandPanel({ role }: { role: UserRole }) {
  const content = ROLE_BRAND_CONTENT[role];

  return (
    <div>
      <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-indigo-100">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
        <span>{content.badge}</span>
      </div>

      <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
        {content.headline}
      </h2>

      <div className="mt-7 space-y-3">
        {content.features.map((feat) => {
          const Icon = feat.icon;
          return (
            <div
              key={feat.title}
              className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xs"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-500/20 text-indigo-300">
                <Icon className="h-4 w-4" />
              </span>
              <div>
                <h3 className="text-sm font-semibold text-white">
                  {feat.title}
                </h3>
                <p className="mt-0.5 text-xs leading-relaxed text-indigo-200">
                  {feat.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Metrics Row */}
      <div className="mt-8 grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
        <div>
          <p className="text-xl font-bold text-white">$412M</p>
          <p className="text-[11px] text-indigo-300">Closed deals</p>
        </div>
        <div>
          <p className="text-xl font-bold text-white">38 days</p>
          <p className="text-[11px] text-indigo-300">Median close</p>
        </div>
        <div>
          <p className="text-xl font-bold text-emerald-400">1,140</p>
          <p className="text-[11px] text-indigo-300">Startups sold</p>
        </div>
      </div>

      {/* Avatar Stack */}
      <div className="mt-6 flex items-center gap-3">
        <div className="flex -space-x-2">
          {["AO", "MC", "DK", "SR"].map((initials, idx) => (
            <span
              key={initials}
              className={`flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#1E1B4B] text-[10px] font-bold text-white ${
                [
                  "bg-indigo-500",
                  "bg-emerald-500",
                  "bg-amber-500",
                  "bg-sky-500",
                ][idx]
              }`}
            >
              {initials}
            </span>
          ))}
        </div>
        <p className="text-xs text-indigo-200">{content.footerNote}</p>
      </div>
    </div>
  );
}

export default function SignUpForm({
  initialRole = "seller",
}: SignUpFormProps) {
  const router = useRouter();
  const [role, setRole] = useState<UserRole>(initialRole);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agreed, setAgreed] = useState(true);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const passwordChecks = useMemo(
    () => [
      { label: "8+ characters", met: password.length >= 8 },
      { label: "A number", met: /\d/.test(password) },
      {
        label: "Upper & lower case",
        met: /[a-z]/.test(password) && /[A-Z]/.test(password),
      },
      { label: "A symbol", met: /[^A-Za-z0-9]/.test(password) },
    ],
    [password]
  );

  const metCount = passwordChecks.filter((c) => c.met).length;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !password.trim()) {
      setError("Please fill in your name, work email, and password.");
      return;
    }
    if (!agreed) {
      setError("Please agree to Exitly's Terms and Privacy Policy.");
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
      topPromptText="Already a member?"
      topLinkLabel="Log in"
      topLinkHref="/login"
      brandPanel={<SignUpBrandPanel role={role} />}
    >
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Create your account
        </h1>
        <p className="mt-1.5 text-sm text-slate-500">
          Free to join. You only pay when a deal closes.
        </p>

        {/* Role Selector Cards */}
        <div className="mt-5">
          <p className="mb-2 text-xs font-medium text-slate-700">
            I&apos;m joining to...
          </p>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setRole("seller")}
              className={`flex items-start gap-2.5 rounded-xl border p-3 text-left transition-all cursor-pointer ${
                role === "seller"
                  ? "border-brand bg-indigo-50/50 ring-2 ring-[#4338CA]/15"
                  : "border-slate-200 bg-white hover:border-slate-300"
              }`}
            >
              <span
                className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                  role === "seller"
                    ? "bg-brand text-white"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                <Building2 className="h-3.5 w-3.5" />
              </span>
              <div>
                <p className="text-xs font-semibold text-slate-900">
                  Sell a startup
                </p>
                <p className="text-[10px] text-slate-500">
                  List &amp; receive offers
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setRole("buyer")}
              className={`flex items-start gap-2.5 rounded-xl border p-3 text-left transition-all cursor-pointer ${
                role === "buyer"
                  ? "border-brand bg-indigo-50/50 ring-2 ring-[#4338CA]/15"
                  : "border-slate-200 bg-white hover:border-slate-300"
              }`}
            >
              <span
                className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                  role === "buyer"
                    ? "bg-brand text-white"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                <Search className="h-3.5 w-3.5" />
              </span>
              <div>
                <p className="text-xs font-semibold text-slate-900">
                  Buy a startup
                </p>
                <p className="text-[10px] text-slate-500">
                  Browse &amp; make offers
                </p>
              </div>
            </button>
          </div>
        </div>

        <div className="mt-4">
          <OAuthButtons
            onGoogleClick={() => router.push("/browse")}
            onGithubClick={() => router.push("/browse")}
          />
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
          <Input
            id="signup-name"
            type="text"
            label="Full name"
            placeholder="Jordan Ellis"
            leftIcon={<User className="h-4 w-4" />}
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
          />

          <Input
            id="signup-email"
            type="email"
            label="Work email"
            placeholder="you@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <div>
            <Input
              id="signup-password"
              type="password"
              label="Password"
              placeholder="••••••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            {/* 4-Segment Password Strength Bar */}
            <div className="mt-2.5 grid grid-cols-4 gap-1.5">
              {[0, 1, 2, 3].map((segment) => (
                <span
                  key={segment}
                  className={`h-1 rounded-full transition-colors ${
                    segment < metCount
                      ? metCount >= 3
                        ? "bg-emerald-500"
                        : "bg-amber-400"
                      : "bg-slate-100"
                  }`}
                />
              ))}
            </div>

            <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
              {passwordChecks.map((rule) => (
                <span
                  key={rule.label}
                  className={`inline-flex items-center gap-1 text-[10px] ${
                    rule.met ? "text-emerald-600 font-medium" : "text-slate-400"
                  }`}
                >
                  <Check className="h-2.5 w-2.5" />
                  {rule.label}
                </span>
              ))}
            </div>
          </div>

          <label className="flex items-start gap-2.5 pt-1 text-[11px] leading-relaxed text-slate-600 cursor-pointer">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-brand"
            />
            <span>
              I agree to Exitly&apos;s{" "}
              <Link href="/terms" className="text-brand hover:underline">
                Terms
              </Link>{" "}
              and{" "}
              <Link href="/privacy" className="text-brand hover:underline">
                Privacy Policy
              </Link>
              , and to NDA confidentiality rules.
            </span>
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
            {isSubmitting ? "Creating account..." : "Create account"}
          </Button>
        </form>

        <p className="mt-5 text-center text-xs text-slate-500">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-brand hover:text-brand-hover"
          >
            Log in
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}