import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";

export async function middleware(request: NextRequest) {
  let response = NextResponse.next({ request });
  if (request.nextUrl.searchParams.get("demo") === "1") {
    response.cookies.set("master_demo", "1", {
      httpOnly: true,
      sameSite: "lax",
      path: "/"
    });
    request.nextUrl.searchParams.delete("demo");
  }
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => response.cookies.set(name, value));
        }
      }
    }
  );
  await supabase.auth.getUser();
  return response;
}

export const config = { matcher: ["/feed/:path*", "/messages/:path*", "/moderation/:path*"] };
