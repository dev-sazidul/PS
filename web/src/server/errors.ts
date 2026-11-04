import type { ZodError } from "zod"

/** An expected failure whose message is safe to show to the person who caused it. */
export class ServiceError extends Error {
  status: number

  constructor(status: number, message: string) {
    super(message)
    this.name = "ServiceError"
    this.status = status
  }
}

export function validationMessage(error: ZodError) {
  return error.issues
    .map((issue) => {
      const location = issue.path.map(String).join(".")
      return location ? `${location}: ${issue.message}` : issue.message
    })
    .join("; ")
}

/** Turns any thrown value into a message for a form, without leaking internals. */
export function publicMessage(error: unknown, fallback = "Something went wrong. Please try again.") {
  if (error instanceof ServiceError) return error.message
  console.error(error)
  return fallback
}
