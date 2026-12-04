"use client";

import { useState, Suspense } from "react";
import { signIn } from "next-auth/react";
import { useSearchParams } from "next/navigation";

function LoginFormContent() {
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/meetings";
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await signIn("credentials", {
        username,
        password,
        redirect: true,
        callbackUrl,
      });
    } catch (err) {
      setError("Invalid username or password.");
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-md py-12">
      <div className="rounded-lg border border-line bg-surface p-8 shadow-sm">
        <h1 className="mb-2 text-2xl font-bold">Bishopric Sign In</h1>
        <p className="mb-6 text-sm text-muted">
          Sign in to create or edit sacrament meeting agendas. Default credentials: username <code className="rounded bg-gray-100 px-1 py-0.5 text-xs font-mono text-ink">bishopric</code>, password <code className="rounded bg-gray-100 px-1 py-0.5 text-xs font-mono text-ink">sacrament2025</code>.
        </p>

        {error && (
          <div className="mb-4 rounded bg-red-50 p-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-1 text-sm font-medium">Username</label>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full rounded border border-line px-3 py-2 text-sm focus:border-brand focus:outline-none"
              placeholder="bishopric"
            />
          </div>
          <div>
            <label className="block mb-1 text-sm font-medium">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded border border-line px-3 py-2 text-sm focus:border-brand focus:outline-none"
              placeholder="••••••••••"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded bg-brand py-2.5 font-semibold text-white hover:bg-brand-dark disabled:opacity-50"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default function LoginForm() {
  return (
    <Suspense fallback={<div className="py-12 text-center text-muted">Loading login...</div>}>
      <LoginFormContent />
    </Suspense>
  );
}
