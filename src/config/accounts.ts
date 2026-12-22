// Optional accounts, stored with Supabase (free plan). Off until both values are set,
// in GitHub repository variables (SUPABASE_URL, SUPABASE_ANON_KEY) or Figma Make settings.
// The "anon" key is meant to be public: what each person can read or change is enforced by
// the database's row-level security rules in supabase/setup.sql.

export type AccountsConfig = { url: string; anonKey: string }

function parse(url: string | undefined, anonKey: string | undefined): AccountsConfig | null {
  if (!url || !anonKey) return null
  try {
    const parsed = new URL(url)
    if (parsed.protocol !== 'https:') return null
    return { url: parsed.origin, anonKey: anonKey.trim() }
  } catch {
    return null
  }
}

export const accountsConfig = parse(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)

/** Free translations before Keystone asks people to sign in. Only applies when accounts are on. */
export const FREE_TRANSLATIONS = 5
