// Runs once when the server starts. The checks use Node-only APIs, so they live in
// a separate module that is only loaded in the Node.js runtime.
export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") await import("./instrumentation-node")
}
