import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export async function middleware(request: NextRequest) {
    const token = request.cookies.get('token')?.value;
    const { pathname } = request.nextUrl;

   
    if (pathname.startsWith("/auth")) {
        return NextResponse.next();
    }

    if (!token) {
        return NextResponse.redirect(new URL("/auth/sign-in", request.url));
    }
    
    try { 
        const profileResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/user/me` , {
            method: 'GET',
            headers: {
                'authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            }
        });

        if (!profileResponse.ok) {
            return NextResponse.redirect(new URL('/auth/sign-in', request.url));
        }

        const userData = await profileResponse.json();

        if (userData?.data) {  
            return NextResponse.next();
        } else {
            return NextResponse.redirect(new URL('/auth/sign-in', request.url));
        }
    } catch (error) { 
        return NextResponse.redirect(new URL('/auth/sign-in', request.url));
    }
}

 
export const config = {
    matcher: [
    //   '/((?!auth|api|_next/static|_next/image|favicon.ico).*)',
      '/dashboard/:path*',
    ],
};

