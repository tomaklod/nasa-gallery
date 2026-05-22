import { NextRequest } from "next/server";
import { fetchRandom } from "@/lib/nasa-api";

export async function GET(request: NextRequest) {
  const countParam = request.nextUrl.searchParams.get("count");
  const count = countParam ? parseInt(countParam, 10) : 10;
  try {
    const data = await fetchRandom(count);
    return Response.json(data);
  } catch (err) {
    return Response.json(
      { error: err instanceof Error ? err.message : "Unknown error" },
      { status: 500 }
    );
  }
}
