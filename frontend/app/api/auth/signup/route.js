import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const API_URI =
      process.env.NEXT_PUBLIC_API_URI || "http://localhost:5500/api";

    // Get the request body
    const body = await request.json();

    // Forward the signup request to backend
    const response = await fetch(`${API_URI}/user/signup`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      return NextResponse.json(errorData, { status: response.status });
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error("Signup API Route Error:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}
