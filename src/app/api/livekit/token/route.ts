// src/app/api/livekit/token/route.ts
import { NextRequest } from "next/server";
import { AccessToken } from "livekit-server-sdk";

const apiKey = process.env.LIVEKIT_API_KEY!;
const apiSecret = process.env.LIVEKIT_API_SECRET!;

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const room = searchParams.get("room") || "class-chat";
  const identity = searchParams.get("identity") || "unknown";

  const at = new AccessToken(apiKey, apiSecret, { identity });
  at.addGrant({ roomJoin: true, room, canPublish: true, canSubscribe: true });

  return new Response(at.toJwt(), {
    headers: { "Content-Type": "text/plain" },
  });
}