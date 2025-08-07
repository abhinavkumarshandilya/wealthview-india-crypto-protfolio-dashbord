import { NextResponse } from "next/server";
import performanceData from "@/data/performance.json";

export async function GET() {
  try {
    return NextResponse.json(performanceData);
  } catch (error) {
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
