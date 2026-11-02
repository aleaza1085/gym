import { createClient } from "npm:@supabase/supabase-js@2";

const admin = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
  { auth: { persistSession: false, autoRefreshToken: false } },
);

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Max-Age": "600",
};

const json = (b: unknown, s = 200) =>
  new Response(JSON.stringify(b), {
    status: s,
    headers: { ...CORS, "Content-Type": "application/json", "Cache-Control": "no-store" },
  });

async function sha256(t: string) {
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t));
  return Array.from(new Uint8Array(d)).map((x) => x.toString(16).padStart(2, "0")).join("");
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
  if (req.method !== "POST") return json({ error: "metodo" }, 405);
  if (Number(req.headers.get("content-length") || "0") > 1024) return json({ error: "tamano" }, 413);

  let b: { e?: unknown; p?: unknown };
  try {
    b = await req.json();
  } catch {
    return json({ error: "json" }, 400);
  }

  const email = typeof b?.e === "string" ? b.e : "";
  const pw = typeof b?.p === "string" ? b.p : "";
  if (!/^[a-f0-9]{40}@example\.com$/.test(email) || !/^[A-Za-z0-9_-]{43}$/.test(pw)) {
    return json({ error: "datos" }, 400);
  }

  const ip = (req.headers.get("cf-connecting-ip") ?? req.headers.get("x-forwarded-for") ?? "")
    .split(",")[0].trim();
  const ipHash = await sha256("mi-rutina|" + ip);

  const { data: ok, error: e1 } = await admin.rpc("registro_permitido", { p_ip: ipHash });
  if (e1) return json({ error: "servidor" }, 500);
  if (!ok) return json({ error: "limite" }, 429);

  const { error } = await admin.auth.admin.createUser({ email, password: pw, email_confirm: true });
  if (error) {
    if (error.code === "email_exists" || error.status === 422) return json({ error: "existe" }, 409);
    return json({ error: "servidor" }, 500);
  }
  return json({ ok: true }, 201);
});
