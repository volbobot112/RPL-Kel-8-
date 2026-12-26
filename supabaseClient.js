const ALAMAT = (window.location.hostname + window.location.pathname).toLowerCase();
const DI_LAPTOP = ["", "localhost", "127.0.0.1"].includes(window.location.hostname);
const PRODUCTION = !DI_LAPTOP && !ALAMAT.includes("staging");

const SUPABASE_URL = PRODUCTION
  ? "https://mmtlvtbsgsmroqmxkilv.supabase.co"
  : "https://ftmjkguujbqexemxyqsm.supabase.co";
const SUPABASE_KEY = PRODUCTION
  ? "sb_publishable_ZZfSAwOfVaFdUzs_76g7nw_YRMCJYOV"
  : "sb_publishable_W0LZ21_VtlY6t3oMHc3Wxw__TSLmgmQ";

if (!PRODUCTION) document.title = "[STAGING] " + document.title;
const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
