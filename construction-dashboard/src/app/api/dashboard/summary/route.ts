import { NextResponse } from "next/server";
import { getSummary } from "@/lib/metrics";

export async function GET() {
  const data = getSummary();
  return NextResponse.json(data);
}
