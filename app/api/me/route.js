import { requireUser } from "@/lib/auth";
export async function GET() {
  const user = await requireUser();
  if (user.error) return Response.json({ error: user.error }, { status: user.status });
  return Response.json(user);
}
