"use client";

import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// Supabase = login + database + realtime (chat/call signaling).
// Cloudflare = aage ka darwaza (DNS, DDoS, WAF) — guide docs/SETUP.md me.
// Env na ho to app pehle jaisa device-local chalta hai, kuch tootta nahi.
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const supabaseConfigured = Boolean(url && anon);

let client: SupabaseClient | null = null;
export function supabase(): SupabaseClient | null {
  if (!supabaseConfigured) return null;
  if (!client) client = createClient(url!, anon!);
  return client;
}

// Realtime signaling: 6-digit room code se call/chat judta hai,
// lamba code copy-paste nahi karna padta. Message/call phir bhi
// peer-to-peer aur end-to-end encrypted rehta hai — Supabase sirf
// connection ka pata pahunchaata hai, baat nahi sunta.
export function roomCode(): string {
  return String(Math.floor(100000 + Math.random() * 900000));
}

export async function sendSignal(room: string, payload: unknown): Promise<boolean> {
  const sb = supabase();
  if (!sb) return false;
  const channel = sb.channel(`insaaf-room-${room}`);
  await channel.subscribe();
  await channel.send({ type: "broadcast", event: "signal", payload });
  await sb.removeChannel(channel);
  return true;
}

export function listenSignal(
  room: string,
  onSignal: (payload: unknown) => void
): (() => void) | null {
  const sb = supabase();
  if (!sb) return null;
  const channel = sb.channel(`insaaf-room-${room}`);
  channel
    .on("broadcast", { event: "signal" }, ({ payload }) => onSignal(payload))
    .subscribe();
  return () => {
    void sb.removeChannel(channel);
  };
}
