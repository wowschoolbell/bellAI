import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const response = NextResponse.json({ success: true, message: 'Logged out successfully.' });

    // Clear both cookies
    response.cookies.set('auth_token', '', { path: '/', httpOnly: true, expires: new Date(0) });
    response.cookies.set('user_role', '', { path: '/', httpOnly: false, expires: new Date(0) });

    return response;
  } catch (error) {
    console.error('Error logging out:', error);
    return NextResponse.json({ success: false, message: 'An error occurred during logout.' }, { status: 500 });
  }
}
