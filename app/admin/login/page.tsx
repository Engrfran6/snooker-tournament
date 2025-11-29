"use client";

import { useState } from "react";

export default function AdminLoginPage() {
  const [error, setError] = useState("");

  const login = async (e: any) => {
    e.preventDefault();
    setError("");

    const form = new FormData(e.target);
    const res = await fetch("/api/admin/auth/login", {
      method: "POST",
      body: JSON.stringify({
        email: form.get("email"),
        password: form.get("password"),
      }),
    });

    const data = await res.json();

    if (!data.success) return setError(data.error);
    window.location.href = "/admin"; // redirect
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/20 p-4">
      <form
        onSubmit={login}
        className="w-full max-w-md bg-card p-6 rounded-lg shadow-sm space-y-4"
      >
        <h1 className="text-2xl font-bold">Admin Login</h1>

        {error && <p className="text-red-500 text-sm">{error}</p>}

        <input
          name="email"
          className="w-full p-3 border rounded-md"
          placeholder="Email"
          required
        />
        <input
          name="password"
          type="password"
          className="w-full p-3 border rounded-md"
          placeholder="Password"
          required
        />

        <button
          type="submit"
          className="w-full bg-primary text-white py-3 rounded-md"
        >
          Login
        </button>
      </form>
    </div>
  );
}
