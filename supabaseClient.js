const PRODUCTION = window.location.pathname.toLowerCase().startsWith("/rpl-kel-8-/");

const SUPABASE_URL = PRODUCTION
  ? "https://mmtlvtbsgsmroqmxkilv.supabase.co"
  : "https://ftmjkguujbqexemxyqsm.supabase.co";
const SUPABASE_KEY = PRODUCTION
  ? "sb_publishable_ZZfSAwOfVaFdUzs_76g7nw_YRMCJYOV"
  : "sb_publishable_W0LZ21_VtlY6t3oMHc3Wxw__TSLmgmQ";

if (!PRODUCTION) document.title = "[STAGING] " + document.title;
const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);