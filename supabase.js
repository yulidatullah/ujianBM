
const SUPABASE_URL = "https://fczhfvxswosqpyhxiyya.supabase.co";

const SUPABASE_PUBLISHABLE_KEY =
  "sb_publishable_ogUtzoy-xQPtKACKKlYb-g__vd0MKqu";

window.supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY,
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: false,
      storage: window.sessionStorage
    }
  }
);
