  import { createClient } from '@supabase/supabase-js';

  export const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
  const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

  // Reuse a single Supabase client and inject Clerk JWT per request via custom fetch.
  let singletonClient = null;
  let currentToken = null;

  const SupabaseClient = async (supabaseAccessToken) => {
    currentToken = supabaseAccessToken || currentToken;

    if (!singletonClient) {
      singletonClient = createClient(supabaseUrl, supabaseKey, {
        auth: {
          // We don't use Supabase Auth session; Clerk provides the JWT per request
          persistSession: false,
          autoRefreshToken: false,
          storageKey: 'sb-clerk',
        },
        global: {
          // Inject Authorization header dynamically using a custom fetch
          fetch: async (url, options = {}) => {
            const headers = new Headers(options.headers || {});
            if (currentToken) {
              headers.set('Authorization', `Bearer ${currentToken}`);
            }
            return fetch(url, { ...options, headers });
          },
        },
      });
    }

    return singletonClient;
  };

  export default SupabaseClient;