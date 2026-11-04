// A production server with a missing or weak session secret exits here instead
// of running with a key someone could guess.
if (process.env.NODE_ENV === "production" && process.env.NEXT_PHASE !== "phase-production-build") {
  const secret = (process.env.JWT_SECRET || "").trim()
  if (secret.length < 32 || secret.includes("replace-with")) {
    console.error("JWT_SECRET must be set to a random string of at least 32 characters before starting in production.")
    process.exit(1)
  }
}

export {}
