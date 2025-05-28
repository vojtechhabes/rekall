import { useState, useCallback } from "react";
import { ApiError, NormalError } from "./types";
import toast from "react-hot-toast";

const useAsync = <T, A extends any[]>(
  asyncFunction: (...args: A) => Promise<T>,
  {
    successMessage,
    loadingMessage,
  }: {
    successMessage?: string;
    loadingMessage?: string;
  } = {}
) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<any | null>(null);

  const execute = useCallback(
    async (...args: A): Promise<T | undefined> => {
      let toastId: string | undefined;
      if (loadingMessage) {
        toastId = toast.loading(loadingMessage);
      }
      setLoading(true);
      setError(null);
      try {
        const result = await asyncFunction(...args);
        if (successMessage && toastId) {
          toast.success(successMessage, { id: toastId });
        } else if (successMessage) {
          toast.success(successMessage);
        }
        return result;
      } catch (err) {
        setError(err);
        if (err instanceof ApiError || err instanceof NormalError) {
          if (toastId) {
            toast.error(err.message, { id: toastId });
          } else {
            toast.error(err.message);
          }
        } else {
          if (toastId) {
            toast.error("An unexpected error occurred", { id: toastId });
          } else {
            toast.error("An unexpected error occurred");
          }
        }
        return undefined;
      } finally {
        setLoading(false);
      }
    },
    [asyncFunction]
  );

  return { execute, loading, error };
};

export default useAsync;
