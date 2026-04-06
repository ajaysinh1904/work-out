"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState, type FormEvent } from "react";

import AuthCard from "@/components/auth/AuthCard";
import AuthInput from "@/components/auth/AuthInput";
import { ApiError } from "@/lib/http";
import { login, resendOtp, verifyOtp } from "@/service/auth";

const VerifyOtpPage = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const emailFromQuery = useMemo(() => {
    const raw = searchParams.get("email") ?? "";
    return raw.trim();
  }, [searchParams]);

  const [email, setEmail] = useState(emailFromQuery);
  const [otp, setOtp] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    setEmail(emailFromQuery);
  }, [emailFromQuery]);

  const onVerify = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!email.trim() || !otp.trim()) {
      setError("Email and OTP are required.");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await verifyOtp({ email: email.trim(), otp: otp.trim() });
      setSuccess(res.message || "OTP verified successfully.");

      const pendingRaw = sessionStorage.getItem("pendingLogin");
      const pending = pendingRaw ? (JSON.parse(pendingRaw) as unknown) : null;
      const pendingObj =
        pending && typeof pending === "object"
          ? (pending as Record<string, unknown>)
          : null;

      const pendingEmail =
        pendingObj && typeof pendingObj.email === "string" ? pendingObj.email : "";
      const pendingPassword =
        pendingObj && typeof pendingObj.password === "string"
          ? pendingObj.password
          : "";

      if (!pendingEmail || !pendingPassword) {
        router.replace("/login");
        return;
      }

      const loginRes = await login({
        email: pendingEmail,
        password: pendingPassword,
      });
      localStorage.setItem("token", loginRes.data.token);
      sessionStorage.removeItem("pendingLogin");
      router.replace("/");
    } catch (err) {
      if (err instanceof ApiError) setError(err.message);
      else if (err instanceof Error) setError(err.message);
      else setError("OTP verification failed.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const onResend = async () => {
    setError(null);
    setSuccess(null);

    if (!email.trim()) {
      setError("Email is required to resend OTP.");
      return;
    }

    setIsResending(true);
    try {
      const res = await resendOtp({ email: email.trim() });
      setSuccess(res.message || "OTP sent.");
    } catch (err) {
      if (err instanceof ApiError) setError(err.message);
      else if (err instanceof Error) setError(err.message);
      else setError("Failed to resend OTP.");
    } finally {
      setIsResending(false);
    }
  };

  return (
    <AuthCard
      title="Verify OTP"
      description="Enter the OTP sent to your email."
      footer={
        <button
          type="button"
          disabled={isResending}
          onClick={onResend}
          className="w-full text-center text-sm font-medium text-zinc-900 underline underline-offset-4 disabled:opacity-60 dark:text-zinc-100"
        >
          {isResending ? "Resending..." : "Resend OTP"}
        </button>
      }
    >
      <form className="space-y-4" onSubmit={onVerify}>
        <AuthInput
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          label="Email"
          required
        />

        <AuthInput
          id="otp"
          name="otp"
          inputMode="numeric"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          placeholder="Enter 6-digit OTP"
          label="OTP"
          required
        />

        {error ? (
          <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-700 dark:text-red-300">
            {error}
          </div>
        ) : null}

        {success ? (
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-800 dark:text-emerald-300">
            {success}
          </div>
        ) : null}

        <button
          type="submit"
          disabled={isSubmitting}
          className="flex h-11 w-full items-center justify-center rounded-xl bg-black px-4 text-sm font-medium text-white disabled:opacity-60 dark:bg-zinc-50 dark:text-black"
        >
          {isSubmitting ? "Verifying..." : "Verify OTP"}
        </button>
      </form>
    </AuthCard>
  );
};

export default VerifyOtpPage;
