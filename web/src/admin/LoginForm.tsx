"use client"

import { useActionState } from "react"
import { login } from "@/app/admin/actions"

export function LoginForm() {
  const [state, action, pending] = useActionState(login, null)
  return (
    <main className="grid min-h-screen place-items-center bg-paper px-5">
      <form action={action} className="w-full max-w-md rounded-[1.6rem] bg-white p-8 shadow-[0_20px_60px_rgb(18_23_31/0.08)]">
        <img src="/brand/logo.jpg" alt="FutureSolutionAI" width={64} height={64} className="h-16 w-16 rounded-full object-cover shadow-[0_0_0_1px_rgb(46_168_255/0.35)]" />
        <p className="eyebrow mt-5">FutureSolutionAI</p>
        <h1 className="display mt-3 text-4xl">Admin sign in</h1>
        <label className="mt-6 block text-sm">
          Email
          <input className="field mt-1" type="email" name="email" required autoComplete="username" />
        </label>
        <label className="mt-4 block text-sm">
          Password
          <input className="field mt-1" type="password" name="password" required autoComplete="current-password" />
        </label>
        {state?.error ? (
          <p className="mt-3 text-sm text-rust" role="alert">
            {state.error}
          </p>
        ) : null}
        <button className="mt-6 w-full rounded-full bg-ink py-3 text-sm text-cream disabled:opacity-60" type="submit" disabled={pending}>
          {pending ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </main>
  )
}
