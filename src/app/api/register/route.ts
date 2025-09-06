import { NextResponse } from "next/server";

interface User {
  id: number;
  name: string;
  email: string;
  password: string;
}

const users: User[] = [];

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, password } = body;

    if (!name || !email || !password) {
      return NextResponse.json(
        { message: "All fields are required" },
        { status: 400 }
      );
    }

    const existing = users.find((u) => u.email === email);
    if (existing) {
      return NextResponse.json(
        { message: "User already exists" },
        { status: 409 }
      );
    }

    const newUser: User = {
      id: users.length + 1,
      name,
      email,
      password,
    };
    users.push(newUser);

    return NextResponse.json(
      { message: "User registered successfully", user: newUser, token: "mock-token-123" },
      { status: 201 }
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  }
}
