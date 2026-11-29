import { NextResponse } from "next/server";
import { isAxiosError } from "axios";
import { api } from "../api";
import type { Review } from "@/types/review";

export async function GET() {
    try {
        const response = await api.get<Review[]>(
            "/api/customer-reviews"
        );

        return NextResponse.json(response.data);
    } catch (error) {
        if (isAxiosError(error)) {
            return NextResponse.json(
                {
                    message:
                        error.response?.data?.message ||
                        "Failed to fetch customer reviews",
                },
                {
                    status: error.response?.status || 500,
                }
            );
        }

        return NextResponse.json(
            { message: "Internal server error" },
            { status: 500 }
        );
    }
}