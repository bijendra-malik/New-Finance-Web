import { useCallback, useEffect, useState } from "react";
import { CAREER_JOBS_FALLBACK, fetchCareerJobs, type CareerJob } from "../../api/careers";

export const useCareerJobs = (limit: number) => {
  const [jobs, setJobs] = useState<CareerJob[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    fetchCareerJobs(limit)
      .then((list) => {
        if (!active) return;
        setJobs(list);
        setError("");
      })
      .catch((loadError: unknown) => {
        if (!active) return;
        setJobs([]);
        setError(loadError instanceof Error ? loadError.message : CAREER_JOBS_FALLBACK);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [limit, reloadKey]);

  const reload = useCallback(() => {
    setLoading(true);
    setError("");
    setReloadKey((key) => key + 1);
  }, []);

  return { jobs, loading, error, reload };
};
