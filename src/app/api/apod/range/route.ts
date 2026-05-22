import { NextRequest } from "next/server";
import { fetchRange } from "@/lib/nasa-api";

export async function GET(request: NextRequest) {
  const start = request.nextUrl.searchParams.get("start_date");
  const end = request.nextUrl.searchParams.get("end_date");
  if (!start || !end) {
    return Response.json(
      { error: "Missing start_date or end_date" },
      { status: 400 }
    );
  }
  try {
    const data = await fetchRange(start, end);
    return Response.json(data);
  } catch (err) {
    return Response.json(
      { error: err instanceof Error ? err.message : "Unknown error" },
      { status: 500 }
    );
  }
}
