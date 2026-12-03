
import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { api } from "../../api";

export async function POST() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  try {
    if (token) {
      await api.get("/api/user/logout", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        timeout: 5000,
      });
    }
  } catch {
    // Local logout remains available if the backend request fails.
  } finally {
    cookieStore.delete("token");
  }

  return NextResponse.json(
    { message: "Logout successful" },
    {
      status: 200,
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}