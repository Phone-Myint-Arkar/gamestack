
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function AuthForm({ mode }) {
  const isRegister = mode === "register";

  const [form, setForm] = useState({
    fullname: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const router = useRouter();

  function update(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function submit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);

    try {
      const response = await fetch(`/api/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      router.push("/dashboard");
      router.refresh();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <Card className="mx-auto w-full max-w-md">

      {/* Header */}
      <CardHeader>
        <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
          {isRegister ? "New Member" : "Welcome Back"}
        </p>

        <CardTitle className="text-3xl font-black">
          {isRegister ? "Create Account." : "Log In."}
        </CardTitle>

        <CardDescription>
          {isRegister
            ? "Join BoardHub and discover your next favorite board game."
            : "Enter your credentials to access your BoardHub account."}
        </CardDescription>
      </CardHeader>

      {/* Form */}
      <CardContent>
        <form id="auth-form" onSubmit={submit}>
          <div className="flex flex-col gap-5">

            {/* Full Name */}
            {isRegister && (
              <div className="grid gap-2">
                <Label htmlFor="fullname">Full Name</Label>
                <Input
                  id="fullname"
                  name="fullname"
                  placeholder="Your full name"
                  value={form.fullname}
                  onChange={update}
                  required
                />
              </div>
            )}

            {/* Email */}
            <div className="grid gap-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={update}
                required
              />
            </div>

            {/* Password */}
            <div className="grid gap-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                name="password"
                type="password"
                placeholder="Enter your password"
                minLength={8}
                value={form.password}
                onChange={update}
                required
              />
            </div>

            {/* Error Message */}
            {error && (
              <div className="border-2 border-border bg-red-100 p-3 text-sm font-bold text-red-700">
                {error}
              </div>
            )}

          </div>
        </form>
      </CardContent>

      {/* Footer */}
      <CardFooter className="flex-col gap-4">

        <Button
          type="submit"
          form="auth-form"
          className="w-full"
          disabled={busy}
        >
          {busy
            ? "Please wait..."
            : isRegister
              ? "Create Account"
              : "Login"}
        </Button>

        <div className="text-center text-sm">
          {isRegister
            ? "Already a member? "
            : "New to BoardHub? "}

          <Link
            href={isRegister ? "/login" : "/register"}
            className="font-bold underline underline-offset-4"
          >
            {isRegister ? "Login" : "Create an account"}
          </Link>
        </div>

        {isRegister && (
          <p className="text-center text-xs text-muted-foreground">
            New accounts are assigned the Member role by default.
          </p>
        )}

      </CardFooter>
    </Card>
  );
}
