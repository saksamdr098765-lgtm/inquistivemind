"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { Eye, EyeOff, Lock, ShieldCheck, AlertCircle, Loader2, ArrowRight } from "lucide-react";
import {
  completePasswordSetupApi,
  verifyPasswordSetupTokenApi,
} from "../api/AuthApi";

const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?#&]).{8,}$/;

function SetupPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [token] = useState(() => (searchParams.get("token") || "").trim());

  const [verifying, setVerifying] = useState(true);
  const [valid, setValid] = useState(false);
  const [accountInfo, setAccountInfo] = useState(null);
  const [verifyError, setVerifyError] = useState("");

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    let active = true;
    // Strip raw token from the address bar so analytics/history cannot capture it
    if (typeof window !== "undefined" && window.location.search.includes("token=")) {
      window.history.replaceState({}, document.title, window.location.pathname);
    }
    async function verify() {
      if (!token) {
        if (active) {
          setValid(false);
          setVerifyError("Missing password setup token. Please open the link from your email.");
          setVerifying(false);
        }
        return;
      }
      try {
        const res = await verifyPasswordSetupTokenApi(token);
        if (active) {
          setValid(true);
          setAccountInfo(res.data);
          setVerifyError("");
        }
      } catch (err) {
        if (active) {
          setValid(false);
          setVerifyError(
            err?.response?.data?.message ||
              "This password setup link is invalid, expired, or has already been used."
          );
        }
      } finally {
        if (active) setVerifying(false);
      }
    }
    verify();
    return () => {
      active = false;
    };
  }, [token]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError("");

    if (!PASSWORD_REGEX.test(newPassword)) {
      setFormError(
        "Use at least 8 characters with uppercase, lowercase, a number, and a special character (@$!%*?#&)."
      );
      return;
    }

    if (newPassword !== confirmPassword) {
      setFormError("Passwords do not match.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await completePasswordSetupApi({ token, newPassword });
      setDone(true);
      toast.success(res?.data?.message || "Password set successfully. You can now log in.");
      setTimeout(() => router.replace("/login"), 1600);
    } catch (err) {
      setFormError(
        err?.response?.data?.message ||
          "Could not set password. Please request a fresh setup link from the academy."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#FFFDF7] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-3xl border border-yellow-200 bg-white p-6 sm:p-8 shadow-sm">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-yellow-100 text-amber-700">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900">Set Up Your Password</h1>
          <p className="mt-1 text-sm text-slate-600">
            Inquisitive Mind Academy Educator Onboarding
          </p>
        </div>

        {verifying ? (
          <div className="flex flex-col items-center justify-center gap-3 py-8 text-slate-600">
            <Loader2 className="h-6 w-6 animate-spin text-amber-500" />
            <p className="text-sm">Verifying your secure link...</p>
          </div>
        ) : done ? (
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-center">
            <p className="text-sm font-semibold text-emerald-900">
              Password saved! Redirecting you to login...
            </p>
            <Link
              href="/login"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-amber-700 hover:underline"
            >
              Go to Login <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : !valid ? (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-5 text-center">
            <AlertCircle className="mx-auto mb-2 h-6 w-6 text-red-600" />
            <p className="text-sm font-medium text-red-800">{verifyError}</p>
            <p className="mt-2 text-xs text-red-700">
              Need a new link? Contact the academy administrator or use password recovery if your
              account is already active.
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-3">
              <Link
                href="/forget-password"
                className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
              >
                Forgot Password
              </Link>
              <Link
                href="/login"
                className="rounded-xl bg-amber-400 px-4 py-2 text-xs font-semibold text-slate-900 hover:bg-amber-500"
              >
                Back to Login
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="rounded-xl border border-amber-200 bg-amber-50/70 px-4 py-3 text-xs text-amber-950">
              Setting password for{" "}
              <span className="font-semibold">{accountInfo?.fullName || "your account"}</span>
              {accountInfo?.maskedEmail ? ` (${accountInfo.maskedEmail})` : ""}
            </div>

            <div>
              <label
                htmlFor="setup-new-password"
                className="mb-1.5 block text-xs font-semibold text-slate-700"
              >
                New Password
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="setup-new-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Create a strong password"
                  required
                  className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-10 text-sm text-slate-900 outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-200"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-700"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="setup-confirm-password"
                className="mb-1.5 block text-xs font-semibold text-slate-700"
              >
                Confirm Password
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="setup-confirm-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter your password"
                  required
                  className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm text-slate-900 outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-200"
                />
              </div>
            </div>

            <p className="text-[11px] leading-relaxed text-slate-500">
              Minimum 8 characters, including uppercase, lowercase, a number, and one special
              character (@$!%*?#&amp;).
            </p>

            {formError ? (
              <div className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
                {formError}
              </div>
            ) : null}

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-xl bg-amber-400 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-amber-500 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? "Saving Password..." : "Save Password & Activate"}
            </button>
          </form>
        )}
      </div>
    </main>
  );
}

export default function SetupPasswordPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#FFFDF7] flex items-center justify-center px-4">
          <Loader2 className="h-6 w-6 animate-spin text-amber-500" />
        </main>
      }
    >
      <SetupPasswordForm />
    </Suspense>
  );
}
