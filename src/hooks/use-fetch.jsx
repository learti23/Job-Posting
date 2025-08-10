import { useSession } from "@clerk/clerk-react";
import { useState } from "react";

const useFetch = (cb, options = {}) => {
  const [data, setData] = useState(undefined);
  const [loading, setLoading] = useState(null);
  const [error, setError] = useState(null);

  const { session, isLoaded } = useSession();

  const fn = async (...args) => {
    if (!isLoaded) {
      setError(new Error("Session not loaded yet"));
      return;
    }
    if (!session) {
      setError(new Error("No active session"));
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const supabaseAccessToken = await session.getToken({
        template: 'supabase',
      });

      const response = await cb(supabaseAccessToken, ...args);
      setData(response);
    } catch (error) {
      console.error('useFetch error:', error);
      setError(error);
    } finally {
      setLoading(false);
    }
  };

  return { fn, data, loading, error };
};

export default useFetch;