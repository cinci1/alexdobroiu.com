import { NextResponse } from "next/server";
import { getCostsOverTime } from "@/lib/metrics";

export async function GET() {
  const data = getCostsOverTime();
  return NextResponse.json(data);
}
