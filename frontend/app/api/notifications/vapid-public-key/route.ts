import { NextResponse } from "next/server";
import { getVapidPublicKey } from "@/src/lib/notifications/vapidKeys";

export async function GET() {
  return NextResponse.json({
    publicKey: getVapidPublicKey(),
  });
}
