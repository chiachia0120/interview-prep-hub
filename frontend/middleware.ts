import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
	console.log('>>> Middleware is running on', request.nextUrl.pathname);
	// const token = request.cookies.get('token')?.value;

	// const publicPaths = ['/login', '/register'];
	// const isPublic = publicPaths.some((path) =>
	// 	request.nextUrl.pathname.startsWith(path)
	// );

	// if (!token && !isPublic) {
	// 	console.log('No token, redirecting to /login');
	// 	return NextResponse.redirect(new URL('/login', request.url));
	// }

	return NextResponse.next();
}

export const config = {
	// matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
	// matcher: ['/:path*'],
	matcher: ['/((?!.*\\..*|_next).*)'],
};
