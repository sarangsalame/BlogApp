import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { email, password } = await req.json();

  if (email && password) {
    return NextResponse.json({ token: "mock-token-123" }, { status: 200 });
  }

  return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
}
