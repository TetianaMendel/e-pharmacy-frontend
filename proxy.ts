import { NextRequest, NextResponse } from "next/server";

const PUBLIC_AUTH_ROUTES = ["/login", "/register"];
const PRIVATE_ROUTES = ["/cart"];

export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  const isPrivateRoute = PRIVATE_ROUTES.some(
    (route) =>
      pathname === route ||
      pathname.startsWith(`${route}/`)
  );

  const isAuthRoute = PUBLIC_AUTH_ROUTES.includes(pathname);

  if (!isPrivateRoute && !isAuthRoute) {
    return NextResponse.next();
  }

  const token = request.cookies.get("token")?.value;

  if (!token) {
    if (isPrivateRoute) {
      const loginUrl = new URL("/login", request.url);

      loginUrl.searchParams.set(
        "next",
        `${pathname}${search}`
      );

      return NextResponse.redirect(loginUrl);
    }

    return NextResponse.next();
  }

  const backendUrl = process.env.BACKEND_URL;

  if (!backendUrl) {
    return NextResponse.json(
      { message: "Authentication service is unavailable" },
      { status: 503 }
    );
  }

  let isAuthenticated = false;

  try {
    const response = await fetch(
      `${backendUrl.replace(/\/$/, "")}/api/user/user-info`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        cache: "no-store",
      }
    );

    if (response.status === 401) {
      isAuthenticated = false;
    } else if (response.ok) {
      isAuthenticated = true;
    } else {
      if (isPrivateRoute) {
        return NextResponse.json(
          { message: "Authentication service is unavailable" },
          { status: 503 }
        );
      }

      return NextResponse.next();
    }
  } catch {
    if (isPrivateRoute) {
      return NextResponse.json(
        { message: "Authentication service is unavailable" },
        { status: 503 }
      );
    }

    return NextResponse.next();
  }

  if (isPrivateRoute && !isAuthenticated) {
    const loginUrl = new URL("/login", request.url);

    loginUrl.searchParams.set(
      "next",
      `${pathname}${search}`
    );

    const response = NextResponse.redirect(loginUrl);
    response.cookies.delete("token");

    return response;
  }

  if (isAuthRoute && isAuthenticated) {
    return NextResponse.redirect(
      new URL("/", request.url)
    );
  }

  const response = NextResponse.next();

  if (!isAuthenticated) {
    response.cookies.delete("token");
  }

  return response;
}

export const config = {
  matcher: [
    "/cart/:path*",
    "/login",
    "/register",
  ],
};