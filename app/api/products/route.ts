import { NextResponse } from "next/server";
import axios from "axios";
import { api } from "../api";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    const { data } = await api.get("/api/products", {
      params: searchParams,
    });

    return NextResponse.json(data, { status: 200 });
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      return NextResponse.json(error.response.data, {
        status: error.response.status,
      });
    }

    return NextResponse.json(
      { message: "Something went wrong. Please try again later." },
      { status: 500 }
    );
  }
}