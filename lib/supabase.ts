import { createClient } from "@supabase/supabase-js";

/**
 * Supabase connection for the launch waitlist.
 *
 * These are the PUBLIC project URL + publishable ("anon") key — they are
 * designed to be exposed in client code and ship in the browser bundle of any
 * deployment. Security comes from row-level security: the `chenki_waitlist`
 * table is insert-only for this key (it can add signups but cannot read them
 * back, and cannot touch any other table). Env vars override the defaults so
 * the project can be re-pointed without a code change.
 */
const PUBLIC_URL = "https://uuwlkgmsfrxjbmkenhyi.supabase.co";
const PUBLIC_KEY = "sb_publishable_xKOWQvfmqZf1i8sla7IBEw_Tnafqx1q";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL || PUBLIC_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || PUBLIC_KEY;

export const supabase =
  url && key ? createClient(url, key, { auth: { persistSession: false } }) : null;
