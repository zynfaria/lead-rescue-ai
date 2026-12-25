
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import styles from "./AuthForm.module.css";

type AuthFormProps = {
  mode: "login" | "register";
};

export default function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const supabase = createClient();
  const isLogin = mode === "login";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [showResend, setShowResend] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [resendMessage, setResendMessage] = useState("");

  async function handleResendConfirmation() {
    setResendLoading(true);
    setError("");
    setResendMessage("");

    try {
      const { error } = await supabase.auth.resend({
        type: "signup",
        email: email.trim(),
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback`,
        },
      });

      if (error) {
        setError(error.message);
      } else {
        setResendMessage(
          "A new confirmation email has been sent. Please check your inbox and Spam folder."
        );
      }
    } catch {
      setError("Unable to resend the confirmation email. Please try again.");
    } finally {
      setResendLoading(false);
    }
  }

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setLoading(true);
    setError("");
    setMessage("");
    setShowResend(false);
    setResendMessage("");

    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

        if (error) {
          if (
            error.message.toLowerCase().includes("email not confirmed")
          ) {
            setMessage(
              "Your email address has not been confirmed yet. Please check your inbox and click the confirmation link before signing in."
            );
            setShowResend(true);
          } else {
            setError(error.message);
          }
        } else {
          router.replace("/dashboard");
          router.refresh();
        }
      } else {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/auth/callback`,
          },
        });

        if (error) {
          setError(error.message);
        } else if (data.session) {
          router.replace("/dashboard");
          router.refresh();
        } else {
          setMessage(
            "Your account has been created! Please check your email and click the confirmation link before signing in. Don't forget to check your Spam folder."
          );
          setShowResend(true);
        }
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.brand}>
          <div className={styles.brandIcon}>L</div>
          <span>Lead Rescue AI</span>
        </div>

        <div className={styles.heading}>
          <h1>{isLogin ? "Welcome back" : "Create your account"}</h1>
          <p>
            {isLogin
              ? "Sign in to manage your leads and follow-ups."
              : "Start rescuing more leads with AI."}
          </p>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.field}>
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="password">Password</label>

            <div className={styles.passwordWrapper}>
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter your password"
                autoComplete={
                  isLogin ? "current-password" : "new-password"
                }
                required
                minLength={6}
              />

              <button
                type="button"
                className={styles.passwordToggle}
                onClick={() => setShowPassword(!showPassword)}
                aria-label={
                  showPassword ? "Hide password" : "Show password"
                }
              >
                {showPassword ? (
                  <svg
                    viewBox="0 0 24 24"
                    width="20"
                    height="20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M3 3l18 18" />
                    <path d="M10.6 10.6a2 2 0 002.8 2.8" />
                    <path d="M9.9 5.2A10.8 10.8 0 0112 5c5 0 9 4 10 7-.4 1.2-1.4 2.6-3 3.8" />
                    <path d="M6.2 6.2C3.8 7.5 2.5 9.5 2 12c1 3 5 7 10 7 1.1 0 2.1-.2 3-.5" />
                  </svg>
                ) : (
                  <svg
                    viewBox="0 0 24 24"
                    width="20"
                    height="20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {error && (
            <div className={styles.error} role="alert">
              {error}
            </div>
          )}

          {message && (
            <div
              className={styles.confirmationNotice}
              role="status"
            >
              <div className={styles.noticeIcon}>
                <svg
                  viewBox="0 0 24 24"
                  width="22"
                  height="22"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
              </div>

              <div className={styles.noticeContent}>
                <strong>Check your email</strong>
                <p>{message}</p>

                {showResend && (
                  <button
                    type="button"
                    className={styles.resendButton}
                    onClick={handleResendConfirmation}
                    disabled={resendLoading || loading}
                  >
                    {resendLoading
                      ? "Sending..."
                      : "Resend confirmation email"}
                  </button>
                )}

                {resendMessage && (
                  <p className={styles.resendMessage}>
                    {resendMessage}
                  </p>
                )}
              </div>
            </div>
          )}

          <button
            type="submit"
            className={styles.submitButton}
            disabled={loading || resendLoading}
          >
            {loading
              ? "Please wait..."
              : isLogin
                ? "Sign in"
                : "Create account"}
          </button>
        </form>

        <div className={styles.footer}>
          {isLogin ? (
            <>
              Don't have an account?{" "}
              <Link href="/register">Create one</Link>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <Link href="/login">Sign in</Link>
            </>
          )}
        </div>

        <div className={styles.security}>
          Your information is protected and secure.
        </div>
      </div>
    </div>
  );
}
