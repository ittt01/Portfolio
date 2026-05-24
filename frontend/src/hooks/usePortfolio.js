import { useEffect, useState } from "react";
import { api } from "../api/client";

export function usePortfolio() {
  const [data, setData] = useState({
    profile: null,
    experience: [],
    skills: [],
    projects: [],
    contact: null,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const [profile, experience, skills, projects, contact] =
          await Promise.all([
            api.getProfile(),
            api.getExperience(),
            api.getSkills(),
            api.getProjects(),
            api.getContact(),
          ]);
        if (!cancelled) {
          setData({ profile, experience, skills, projects, contact });
          setError(null);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return { ...data, loading, error };
}
