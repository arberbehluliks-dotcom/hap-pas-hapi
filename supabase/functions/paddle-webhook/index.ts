// Merr njoftimet nga Paddle (abonimet) dhe përditëson tabelën subscriptions.
// Sekretet: PADDLE_WEBHOOK_SECRET (nga Paddle → Notifications). SUPABASE_URL dhe SUPABASE_SERVICE_ROLE_KEY jepen vetë nga Supabase.
import { createClient } from 'npm:@supabase/supabase-js@2';

const enc = new TextEncoder();
async function hmacHex(secret: string, msg: string) {
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(msg));
  return [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, '0')).join('');
}
function safeEq(a: string, b: string) { if (a.length !== b.length) return false; let r = 0; for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i); return r === 0; }

Deno.serve(async (req) => {
  if (req.method !== 'POST') return new Response('ok');
  const secret = Deno.env.get('PADDLE_WEBHOOK_SECRET');
  if (!secret) return new Response('not configured', { status: 503 });
  const raw = await req.text();
  // Paddle-Signature: ts=1671552777;h1=…
  const head = req.headers.get('paddle-signature') || '';
  const parts = Object.fromEntries(head.split(';').map((p) => p.split('=') as [string, string]));
  if (!parts.ts || !parts.h1) return new Response('bad signature', { status: 400 });
  if (Math.abs(Date.now() / 1000 - Number(parts.ts)) > 300) return new Response('stale', { status: 400 });
  const want = await hmacHex(secret, `${parts.ts}:${raw}`);
  if (!safeEq(want, parts.h1)) return new Response('bad signature', { status: 401 });

  const ev = JSON.parse(raw);
  const type: string = ev.event_type || '';
  if (!type.startsWith('subscription.')) return new Response('ignored');
  const d = ev.data || {};
  const userId = d.custom_data?.user_id;
  const sb = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, { auth: { persistSession: false } });
  let uid = userId;
  if (!uid && d.id) { const { data } = await sb.from('subscriptions').select('user_id').eq('provider_subscription_id', d.id).maybeSingle(); uid = data?.user_id; }
  if (!uid) return new Response('no user', { status: 200 });
  const item = (d.items || [])[0] || {};
  const status = ['active', 'trialing', 'past_due', 'paused', 'canceled'].includes(d.status) ? d.status : 'active';
  const row = {
    user_id: uid, status: status === 'trialing' ? 'active' : status,
    plan: item.price?.billing_cycle?.interval === 'year' ? 'year' : 'month',
    current_period_end: d.current_billing_period?.ends_at || d.next_billed_at || d.canceled_at || null,
    provider: 'paddle', provider_customer_id: d.customer_id || null, provider_subscription_id: d.id || null,
    price_id: item.price?.id || null, currency: d.currency_code || null, country: d.address?.country_code || null,
    updated_at: new Date().toISOString(),
  };
  // abonimi gjatë provës: Paddle e quan «trialing»; qasja mbetet aktive deri në fund të provës
  if (status === 'trialing') row.current_period_end = d.current_billing_period?.ends_at || d.next_billed_at || null;
  const { error } = await sb.from('subscriptions').upsert(row, { onConflict: 'user_id' });
  if (error) return new Response('db error', { status: 500 });
  return new Response('ok');
});
