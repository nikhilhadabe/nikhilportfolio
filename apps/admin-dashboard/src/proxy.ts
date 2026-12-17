import { NextResponse, NextRequest } from 'next/server';

export default function proxy(request: NextRequest) {
  // We check for the token cookie
  const token = request.cookies.get('adminToken')?.value;
  const { pathname } = request.nextUrl;

  // Protect all /dashboard routes
  if (pathname.startsWith('/dashboard')) {
    if (!token) {
      // Not logged in -> redirect to login
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }

  // If going to /login while already logged in
  if (pathname === '/login' && token) {
     return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/login'],
};
