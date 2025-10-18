import { NextResponse } from "next/server";
import { listProjects } from "@/lib/metrics";

export async function GET() {
  return NextResponse.json(listProjects());
}
