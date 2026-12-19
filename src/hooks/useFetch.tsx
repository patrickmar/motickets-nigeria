import { useEffect, useState } from "react";
import { fetchDataFromApi } from "../utils/api";

const useFetch = (url: string) => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setData(null);
    setError("");

    fetchDataFromApi(url)
      .then((res: any) => {
        if (cancelled) return;
        if (res?.name === "AxiosError") {
          setData(null);
          setError("Something went wrong!");
        } else {
          setData(res);
        }
        setLoading(false);
      })
      .catch(() => {
        if (cancelled) return;
        setLoading(false);
        setError("Something went wrong!");
      });

    return () => {
      cancelled = true;
    };
  }, [url]);

  return { data, loading, error };
};

export default useFetch;
