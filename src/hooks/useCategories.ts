import { useEffect, useState } from "react";
import { fetchCategories } from "../services/domainService";
import { DomainCategory } from "../types/domain";

export function useCategories() {
  const [categories, setCategories] = useState<DomainCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchCategories();
        // API returns an array of Category objects
        setCategories(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Error loading categories"
        );
      } finally {
        setLoading(false);
      }
    })();
  }, []);
  return { categories, loading, error };
}
