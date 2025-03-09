import { useState, useCallback } from "react";
import ApiError from "./apiError";

function useAsync<T, A extends any[]>(
  asyncFunction: (...args: A) => Promise<T>,
  successMessage?: string
) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);

  const execute = useCallback(
    async (...args: A): Promise<T | undefined> => {
      setLoading(true);
      setError(null);
      try {
        const result = await asyncFunction(...args);
        if (successMessage) {
          alert(successMessage);
        }
        return result;
      } catch (err) {
        setError(err as ApiError);
        alert((err as ApiError).message);
      } finally {
        setLoading(false);
      }
    },
    [asyncFunction]
  );

  return { execute, loading, error };
}

export default useAsync;
