import { fetchToday } from "@/lib/nasa-api";

export async function GET() {
  try {
    const data = await fetchToday();
    return Response.json(data);
  } catch (err) {
    return Response.json(
      { error: err instanceof Error ? err.message : "Unknown error" },
      { status: 500 }
    );
  }
}
