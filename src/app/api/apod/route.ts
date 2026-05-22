import { NextRequest } from "next/server";
import { fetchByDate } from "@/lib/nasa-api";

export async function GET(request: NextRequest) {
  const date = request.nextUrl.searchParams.get("date");
  if (!date) {
    return Response.json({ error: "Missing date parameter" }, { status: 400 });
  }
  try {
    const data = await fetchByDate(date);
    return Response.json(data);
  } catch (err) {
    return Response.json(
      { error: err instanceof Error ? err.message : "Unknown error" },
      { status: 500 }
    );
  }
}
