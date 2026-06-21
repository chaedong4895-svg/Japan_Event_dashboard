export async function POST(req: Request) {
  const { password } = await req.json();
  const adminPassword = process.env.ADMIN_PASSWORD ?? "kia2026!";
  if (password === adminPassword) {
    return Response.json({ ok: true });
  }
  return Response.json({ ok: false }, { status: 401 });
}
