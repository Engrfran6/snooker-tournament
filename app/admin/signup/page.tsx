"use client";

import { useState } from "react";

export default function AdminSignupPage() {
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const signup = async (e: any) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const form = new FormData(e.target);

    const res = await fetch("/api/admin/auth/signup", {
      method: "POST",
      body: JSON.stringify({
        email: form.get("email"),
        password: form.get("password"),
      }),
    });

    const data = await res.json();

    if (!data.success) return setError(data.error);
    setSuccess("Admin created successfully!");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/20 p-4">
      <form
        onSubmit={signup}
        className="w-full max-w-md bg-card p-6 rounded-lg shadow-sm space-y-4"
      >
        <h1 className="text-2xl font-bold">Admin Signup</h1>

        {error && <p className="text-red-500 text-sm">{error}</p>}
        {success && <p className="text-green-500 text-sm">{success}</p>}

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
          Create Admin
        </button>
      </form>
    </div>
  );
}
