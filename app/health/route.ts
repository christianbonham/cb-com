// Liveness: the deploy probe target (healthcheck in .railway/railway.ts).
export function GET() {
  return Response.json({ ok: true, service: "cb-com", stack: "next" });
}
