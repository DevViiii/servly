// src/app/WaitlistForm.tsx
"use client";

import { useState } from "react";

type Status = "idle" | "loading" | "success" | "error";

export default function WaitlistForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState<string>("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        body: formData,
      });

      const data = await res.json().catch(() => ({} as any));

      if (!res.ok || data.ok === false) {
        throw new Error(data.error || "Something went wrong. Please try again.");
      }

      setStatus("success");
      setMessage(
        "🎉 You're on the Servly waitlist! We'll email you when we're ready to launch in your area."
      );
      form.reset();
    } catch (err: any) {
      setStatus("error");
      setMessage(err?.message || "Something went wrong. Please try again.");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-6 grid gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:grid-cols-[2fr,1fr]"
    >
      {/* Email input */}
      <div className="space-y-2">
        <label
          htmlFor="waitlist-email"
          className="text-sm font-medium text-slate-800"
        >
          Email address
        </label>
        <input
          id="waitlist-email"
          name="email"
          type="email"
          required
          placeholder="you@example.com"
          className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-indigo-300 focus:ring-2 focus:ring-indigo-100"
        />
        <p className="text-xs text-slate-500">
          We&apos;ll only use this to send you updates about Servly.
        </p>
      </div>

      {/* Role + submit */}
      <div className="flex flex-col justify-between gap-4">
        <div className="space-y-2">
          <p className="text-sm font-medium text-slate-800">
            I&apos;m most interested in:
          </p>
          <div className="space-y-1 text-sm text-slate-600">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="role"
                value="customer"
                defaultChecked
                className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
              />
              <span>Booking services as a customer</span>
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="role"
                value="provider"
                className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
              />
              <span>Listing my business as a provider</span>
            </label>
          </div>
        </div>

        {/* hidden source to know where it came from */}
        <input type="hidden" name="source" value="waitlist-section" />

        <button
          type="submit"
          disabled={status === "loading"}
          className="w-full rounded-full bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:scale-[1.02] hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status === "loading" ? "Joining..." : "Join the waitlist"}
        </button>

        {status !== "idle" && message && (
          <p
            className={`text-xs ${
              status === "success" ? "text-emerald-600" : "text-red-600"
            }`}
          >
            {message}
          </p>
        )}
      </div>
    </form>
  );
}
