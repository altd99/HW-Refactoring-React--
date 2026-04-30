import { useEffect, useState } from "react";

export default function useFetch(fetchFunction, options = {}) {
  
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    
    let isMounted = true;

    async function loadData() {
      try {
        setLoading(true);
        setError(null);

        const result = await fetchFunction();

        if (isMounted) {
          setData(result);
        }

      } catch (err) {
        if (isMounted) {
          setError(err.message || "unknown error");
          options.onError?.(err);
        }


      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }

    }

    loadData();

    return () => {
      isMounted = false;
    };
    
  }, [fetchFunction]);

  return { data, loading, error };
}
