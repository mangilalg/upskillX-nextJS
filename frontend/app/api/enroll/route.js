import { NextResponse } from "next/server";

export async function GET(request) {
  try {
    const API_URI =
      process.env.NEXT_PUBLIC_API_URI || "http://localhost:5500/api";

    // Get the token from headers
    const token = request.headers.get("authorization");

    if (!token) {
      return NextResponse.json(
        { success: false, message: "Authentication required" },
        { status: 401 },
      );
    }

    // Forward the GET request to backend
    const response = await fetch(`${API_URI}/Enroll/getEnrolled`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: token,
      },
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error("Backend error:", errorData, "Status:", response.status);
      return NextResponse.json(
        {
          success: false,
          message: errorData.message || "Failed to fetch courses",
        },
        { status: response.status },
      );
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error("Enroll GET API Route Error:", error);
    return NextResponse.json(
      { success: false, message: "Internal Server Error" },
      { status: 500 },
    );
  }
}

export async function POST(request) {
  try {
    const API_URI =
      process.env.NEXT_PUBLIC_API_URI || "http://localhost:5500/api";

    // Get the token from headers
    const token = request.headers.get("authorization");

    if (!token) {
      return NextResponse.json(
        { success: false, message: "Authentication required" },
        { status: 401 },
      );
    }

    // Get the course ID from the request body
    const body = await request.json();
    const { courseId } = body;

    if (!courseId) {
      return NextResponse.json(
        { success: false, message: "Course ID is required" },
        { status: 400 },
      );
    }

    // Forward the enrollment request to backend
    const response = await fetch(`${API_URI}/Enroll/createEnrolled`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: token,
      },
      body: JSON.stringify({ courseId }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error("Backend error:", errorData, "Status:", response.status);
      // Forward the exact error response from backend including alreadyEnrolled flag
      return NextResponse.json(errorData, { status: response.status });
    }

    const data = await response.json();
    // Return the backend response directly (includes message and enrollment)
    return NextResponse.json(data);
  } catch (error) {
    console.error("Enrollment API Route Error:", error);
    return NextResponse.json(
      { success: false, message: "Internal Server Error" },
      { status: 500 },
    );
  }
}
