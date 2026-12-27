const URL = import.meta.env.VITE_SUPABASE_URL
const KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

// Mirrors the check constraint on public.leads, so bad input fails before the request.
export const isEmail = (value) =>
  value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)

// Insert only. `return=minimal` matters: the public role has no read access, so
// asking for the new row back would be rejected.
export async function saveLead({ email, source, tier = null }) {
  if (!URL || !KEY) throw new Error('Supabase environment variables are not set')
  const response = await fetch(`${URL}/rest/v1/leads`, {
    method: 'POST',
    headers: {
      apikey: KEY,
      'Content-Type': 'application/json',
      Prefer: 'return=minimal',
    },
    body: JSON.stringify({ email, source, tier }),
    signal: AbortSignal.timeout(15000),
  })
  if (!response.ok) throw new Error(`Lead was not saved (${response.status})`)
}
