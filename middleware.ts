import { NextRequest, NextResponse } from 'next/server';

const protectedRoutes = ['/dashboard', '/products', '/customers', '/sales', '/purchases', '/expenses', '/reports'];

export function middleware(request: NextRequest) {
  const token = request.cookies.get('refreshToken')?.value;
  const needsAuth = protectedRoutes.some((route) => request.nextUrl.pathname.startsWith(route));

  if (needsAuth && !token) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/products/:path*', '/customers/:path*', '/sales/:path*', '/purchases/:path*', '/expenses/:path*', '/reports/:path*']
};
