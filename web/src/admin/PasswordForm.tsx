"use client"

import { useActionState } from "react"
import { changePassword } from "@/app/admin/actions"

export function PasswordForm() {
  const [state, action, pending] = useActionState(changePassword, null)
  return (
    <form action={action} className="mt-10 max-w-md rounded-2xl bg-white p-5">
      <h2 className="text-lg font-semibold">Change password</h2>
      <input className="field mt-3" type="password" name="current_password" required autoComplete="current-password" placeholder="Current password" />
      <input className="field mt-3" type="password" name="new_password" required minLength={8} autoComplete="new-password" placeholder="New password" />
      <button className="mt-3 rounded-full bg-ink px-4 py-2 text-sm text-cream disabled:opacity-60" type="submit" disabled={pending}>
        {pending ? "Updating…" : "Update"}
      </button>
      {state ? (
        <p className={`mt-2 text-sm ${state.ok ? "text-muted" : "text-rust"}`} role="status">
          {state.message}
        </p>
      ) : null}
    </form>
  )
}
