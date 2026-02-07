import { NextResponse } from 'next/server';

export async function GET(request, { params }) {
  try {
    const API_URI = process.env.NEXT_PUBLIC_API_URI || 'http://localhost:5500/api';
    const { cid } = params;
    
    // Get the token from headers if provided
    const token = request.headers.get('authorization');
    const headers = token ? { Authorization: token } : {};
    
    const response = await fetch(`${API_URI}/course/${cid}`, {
      headers,
      cache: 'no-store', // Disable caching for fresh data
    });
    
    if (!response.ok) {
      return NextResponse.json(
        { error: 'Failed to fetch course' },
        { status: response.status }
      );
    }
    
    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('API Route Error:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
