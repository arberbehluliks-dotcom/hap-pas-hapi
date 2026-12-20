// Hap portalin e Paddle ku prindi ndryshon kartelën, planin ose e anulon abonimin.
// Sekreti: PADDLE_API_KEY (Paddle → Developer tools → Authentication). PADDLE_ENV=sandbox për prova.
import { createClient } from 'npm:@supabase/supabase-js@2';
const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type' };
Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  const key = Deno.env.get('PADDLE_API_KEY'); if (!key) return Response.json({ error: 'not configured' }, { status: 503, headers: cors });
  const auth = req.headers.get('authorization') || '';
  const user = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_ANON_KEY')!, { global: { headers: { Authorization: auth } } });
  const { data: me } = await user.auth.getUser(); if (!me?.user) return Response.json({ error: 'unauthorized' }, { status: 401, headers: cors });
  const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
  const { data: sub } = await admin.from('subscriptions').select('provider_customer_id,provider_subscription_id').eq('user_id', me.user.id).maybeSingle();
  if (!sub?.provider_customer_id) return Response.json({ error: 'no subscription' }, { status: 404, headers: cors });
  const base = Deno.env.get('PADDLE_ENV') === 'sandbox' ? 'https://sandbox-api.paddle.com' : 'https://api.paddle.com';
  const r = await fetch(`${base}/customers/${sub.provider_customer_id}/portal-sessions`, { method: 'POST', headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ subscription_ids: sub.provider_subscription_id ? [sub.provider_subscription_id] : [] }) });
  const j = await r.json(); const url = j?.data?.urls?.general?.overview;
  if (!url) return Response.json({ error: 'paddle' }, { status: 502, headers: cors });
  return Response.json({ url }, { headers: cors });
});
