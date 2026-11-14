export function jsonError(message, status = 400) {
  return Response.json({ error: message }, { status });
}
