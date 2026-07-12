"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

function LoginForm() {
  const searchParams = useSearchParams();
  const next = searchParams.get("next") || "/dashboard";
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    setError("");
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`,
      },
    });
    if (error) {
      setStatus("error");
      setError(error.message);
    } else {
      setStatus("sent");
    }
  }

  return (
    <div className="mx-auto w-full max-w-md px-6 py-24">
      <Link href="/" className="text-lg font-bold tracking-tight">
        GenX<span className="text-ember">Rebirth</span>
      </Link>
      <h1 className="mt-8 text-3xl font-bold">Member login</h1>
      <p className="mt-2 text-sm text-smoke">
        New here? Same form — your account is created on first login, then
        you&apos;ll complete membership checkout.
      </p>

      {status === "sent" ? (
        <div className="mt-8 rounded-lg border border-ember bg-panel p-6">
          <p className="font-semibold">Check your email.</p>
          <p className="mt-2 text-sm text-smoke">
            We sent a login link to {email}. Click it and you&apos;ll land in
            the portal.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <label className="block">
            <span className="text-sm font-semibold">Email</span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="mt-1 w-full rounded-md border border-line bg-panel px-4 py-3 text-foreground placeholder:text-smoke/50 focus:border-ember focus:outline-none"
            />
          </label>
          {error && <p className="text-sm text-red-400">{error}</p>}
          <button
            type="submit"
            disabled={status === "sending"}
            className="w-full rounded-md bg-ember px-4 py-3 font-bold text-background hover:bg-ember-deep disabled:opacity-50"
          >
            {status === "sending" ? "Sending…" : "Send me a login link"}
          </button>
        </form>
      )}
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}
