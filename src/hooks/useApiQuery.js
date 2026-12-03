import { useCallback, useEffect, useState } from 'react';

/**
 * Reusable hook to fetch data from a backend API endpoint with loading, error, and refetch support.
 */
export function useApiQuery(fetcher, deps = [], initialData = null) {
  const [data, setData] = useState(initialData);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadToken, setReloadToken] = useState(0);

  const refetch = useCallback(() => {
    setReloadToken((prev) => prev + 1);
  }, []);

  useEffect(() => {
    let active = true;
    const skipCache = reloadToken > 0;

    setLoading(true);
    setError(null);

    Promise.resolve()
      .then(() => fetcher({ skipCache }))
      .then((result) => {
        if (!active) return;
        setData(result);
        setLoading(false);
      })
      .catch((err) => {
        if (!active) return;
        setError(err instanceof Error ? err.message : 'Failed to load data');
        setLoading(false);
      });

    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, reloadToken]);

  return { data, loading, error, refetch };
}

export default useApiQuery;

