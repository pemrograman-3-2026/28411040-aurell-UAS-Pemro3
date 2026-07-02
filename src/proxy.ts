import { NextRequest, NextResponse } from "next/server";

interface IUser {
    name: string;
    email: string;
    role: 'admin' | 'customer';
}

export default function proxy(request: NextRequest) {
    const userCookie = request.cookies.get("user")?.value;
    const { pathname } = request.nextUrl;
    const toCustomerPage = pathname.startsWith("/customer");
    const toAdminPage = pathname.startsWith("/admin");
    const isNeedSession = toCustomerPage || toAdminPage;

    if (isNeedSession) {
        if (!userCookie) {
            return NextResponse.redirect(new URL("/", request.url));
        }

        try {
            // Cookie might be URI encoded
            const decodedCookie = userCookie.startsWith('%') ? decodeURIComponent(userCookie) : userCookie;
            const user = JSON.parse(decodedCookie) as IUser;
            if (toAdminPage && user.role !== 'admin') {
                return NextResponse.redirect(new URL("/", request.url));
            }
            if (toCustomerPage && user.role !== 'customer') {
                return NextResponse.redirect(new URL("/", request.url));
            }
        } catch (e) {
            return NextResponse.redirect(new URL("/", request.url));
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        '/admin/:path*',
        '/customer/:path*',
    ]
};
