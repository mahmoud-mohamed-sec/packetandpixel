// Runs once when the server starts (locally and on each Vercel instance).
export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;
  // During `next build` there is nothing to prepare yet.
  if (process.env.NEXT_PHASE === "phase-production-build") return;
  const { bootstrapDatabase } = await import("./db/bootstrap");
  await bootstrapDatabase();
}
