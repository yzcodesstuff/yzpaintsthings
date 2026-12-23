
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function AdminLogin() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function login(event: React.FormEvent) {
    event.preventDefault();

    setBusy(true);
    setError("");

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Login failed.");
        setBusy(false);
        return;
      }

      router.push("/admin/upload");
      router.refresh();
    } catch {
      setError("Unable to connect. Please try again.");
      setBusy(false);
    }
  }

  return (
    <main className="shell">
      <header className="nav">
        <Link className="brand" href="/">
          YZ PAINTS THINGS
        </Link>
        <Link href="/">View public site ↗</Link>
      </header>

      <section style={{ maxWidth: 430, margin: "70px auto" }}>
        <p className="eyebrow">Private area</p>

        <h1 style={{ fontSize: 44 }}>
          Admin login
        </h1>

        <p>
          Sign in to upload your miniature photographs.
        </p>

        <form className="form" onSubmit={login}>
          <label className="field">
            Username
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              required
            />
          </label>

          <label className="field">
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
          </label>

          {error && (
            <p style={{ color: "#a33b32" }}>
              {error}
            </p>
          )}

          <button className="btn" disabled={busy}>
            {busy ? "Signing in..." : "Sign in"}
          </button>
        </form>
      </section>
    </main>
  );
}
