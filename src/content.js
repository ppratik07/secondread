// Final copy from the validation brief, with three factual corrections:
// - the 10.5% line in `pains` matches its source (arxiv.org/abs/2512.03262v1)
// - the May 2026 scan is attributed as reported by researchers (RedAccess), here and in the hero
// - the code-access answer promises no retention instead of "can't copy"; the scanner must honor it
export const pains = [
  "Your app works. Customers pay. But in one 2025 benchmark, only 10.5% of AI builds were both working and secure — and you have no idea which side of that line you're on.",
  "A developer quoted you $2,500 for an audit. Is that fair? High? You can't tell, and they know it.",
  'The platform\'s green "security check" passed — then you read another hacked-app thread on Reddit and your stomach dropped.',
  'Every week you ship new prompts, the code shifts underneath you. Last month\'s "probably fine" means nothing today.',
]

export const steps = [
  ['Connect your repo.', 'Link your GitHub (read-only) or paste a public repo URL. We never change a line of your code.'],
  ['We scan for the bugs that actually sink vibe-coded apps.', 'Exposed keys, open database rules, unverified payments, missing auth — the exact issues found leaking data in the wild.'],
  ['You get a scorecard you can act on today.', 'A 0–100 score, every bug in plain English with the file it lives in, and a fair fix price — forward it to any developer and direct the work yourself.'],
]

export const findings = [
  {
    severity: 'Critical',
    title: 'Anyone can read your customer table',
    body: 'Your database rules let any visitor query the full customers table, including emails and booking history. This is the exact bug behind most vibe-coded data leaks.',
    file: 'supabase/migrations/0003_rls.sql',
    price: '$120',
  },
  {
    severity: 'Critical',
    title: 'Your secret API key is visible in the browser',
    body: 'A paid API key is shipped inside your frontend bundle. Anyone who opens dev tools can copy it and run up your bill.',
    file: 'src/components/EmailForm.tsx',
    price: '$60',
  },
  {
    severity: 'High',
    title: "Stripe payments aren't verified",
    body: "Your payment webhook doesn't check that events really came from Stripe. A forger could mark unpaid orders as paid.",
    file: 'supabase/functions/stripe-webhook/index.ts',
    price: '$90',
  },
  {
    severity: 'Medium',
    title: 'No limit on login attempts',
    body: 'A bot can guess passwords all night. Add rate limiting before someone tries.',
    file: 'src/pages/Login.tsx',
    price: '$75',
  },
]

export const benefits = [
  ['gauge', 'Know your number.', "One 0–100 score tells you in five seconds whether you're safe to grow."],
  ['book', 'No jargon, ever.', 'Every finding is one plain sentence plus the exact file — nothing you need a CS degree to read.'],
  ['tag', 'Never overpay for a fix again.', 'Each bug comes with a fair fix price, so a $2,500 quote has to justify itself.'],
  ['plane', 'A report you can forward.', 'Send the link to a contractor or an investor — it reads clean to both.'],
  ['layers', 'Built for how your app was built.', 'Tuned to the patterns Lovable, Bolt, and Replit actually produce, not generic enterprise rules.'],
  ['lock', 'Read-only and private.', 'We can look at your code, never touch it, and your report is yours alone.'],
]

export const tiers = [
  {
    name: 'Scorecard',
    price: 'Free',
    source: 'pricing_scorecard',
    bestFor: 'checking which side of the line your app is on.',
    features: ['One repo, one scan', '0–100 score with top findings', 'Plain-English summary'],
    button: 'Claim my free scorecard',
  },
  {
    name: 'Full Audit',
    price: '$299',
    per: 'one-time',
    source: 'pricing_full_audit',
    recommended: true,
    bestFor: 'founders about to hire a developer or talk to investors.',
    features: [
      'Everything in Scorecard, every finding included',
      'Human-reviewed before it ships — no false alarms',
      'Fair fix price on every bug',
      'Shareable report link for contractors and investors',
    ],
    button: 'Get my full audit',
  },
  {
    name: 'Monitor',
    price: '$29',
    per: '/month per app',
    source: 'pricing_monitor',
    bestFor: 'founders shipping new prompts every week.',
    features: [
      'Everything in Full Audit, refreshed as you ship',
      'Rescan any time, unlimited',
      'See exactly what changed since your last score',
      'Priority email support',
    ],
    button: 'Keep my score current',
  },
]

export const faqs = [
  ["I can't read code at all. Is this really for me?", 'It\'s only for you. Every finding is one plain sentence — "anyone can read your customer table" — plus the file it lives in and what a fix should cost. If you can read a home inspection report, you can read this.'],
  ['Why is this $299 when agencies charge $2,500 for the same thing?', "Agencies price in days of a senior engineer's time plus a sales call. We scan automatically and have a human review the findings — you pay for the review, not the overhead. Several agencies sell this exact report for $199 to $2,500 today; we think the owner version should cost less and update more often."],
  ['Lovable already shows me a security check. Why do I need a second opinion?', "The platform's check verifies that safety features exist. It doesn't check whether your specific app, with your prompts and your data, actually leaks. In May 2026, researchers reported about 5,000 apps built on platforms like these exposing sensitive data — a second opinion from outside the platform is the whole point."],
  ['Is it safe to let you see my code?', "Access is read-only — we can't change or delete your repo, we don't keep your code after the scan, and you can revoke access in GitHub with one click. Your report is private until you choose to share the link."],
  ['What if the scan finds nothing wrong?', "Then you get something most founders don't have: proof. A high score with a shareable report is worth real money in an investor conversation or a sale."],
  ['Can I run a scan today?', "Not yet — we're opening access in small batches to keep report quality high. Sign up now and you're on the founding-user list: you'll get early access and your first scorecard free when your batch opens."],
]
