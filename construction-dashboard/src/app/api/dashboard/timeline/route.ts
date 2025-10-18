import { NextResponse } from "next/server";
import { getScheduleTimeline } from "@/lib/metrics";

export async function GET() {
  const data = getScheduleTimeline();
  return NextResponse.json(data);
}
