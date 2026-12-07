import { NextResponse } from "next/server";
import { isAxiosError } from "axios";
import { api } from "../../api";

interface RouteContext {
    params: Promise<{
        id: string;
    }>;
}

export async function GET(
    _request: Request,
    { params }: RouteContext,
) {
    try {
        const { id } = await params;

        const { data } = await api.get(
            `/api/stores/${encodeURIComponent(id)}`,
        );

        return NextResponse.json(data, {
            status: 200,
        });
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            return NextResponse.json(
                error.response.data,
                {
                    status: error.response.status,
                },
            );
        }

        return NextResponse.json(
            {
                message: "Failed to fetch store details",
            },
            {
                status: 500,
            },
        );
    }
}