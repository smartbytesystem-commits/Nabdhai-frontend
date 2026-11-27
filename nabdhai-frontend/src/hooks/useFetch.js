import { useEffect, useRef, useState } from "react";
import { extractApiError } from "../utils/extractApiError";

export function useFetch(fetcher) {
  const fetcherRef = useRef(fetcher);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    fetcherRef.current = fetcher;
  }, [fetcher]);

  useEffect(() => {
    let ignore = false;

    fetcherRef
      .current()
      .then((result) => {
        if (!ignore) {
          setData(result);
          setError("");
        }
      })
      .catch((err) => {
        if (!ignore) setError(extractApiError(err));
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [attempt]);

  const reload = () => {
    setError("");
    setLoading(true);
    setAttempt((a) => a + 1);
  };

  return { data, setData, loading, error, reload };
}
