import { useCallback, useEffect, useRef, useState } from "react";
import { fetchCategory } from "../api/graphql.js";

export function useProducts(categoryKey) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [lastSync, setLastSync] = useState(null);
  const [stats, setStats] = useState({ added: 0, updated: 0, removed: 0 });

  const previousRef = useRef(null);

  const load = useCallback(
    async ({ silent = false } = {}) => {
      if (!silent) setLoading(true);
      setError(null);
      try {
        const fresh = await fetchCategory(categoryKey);

        const prev = previousRef.current;
        let added = 0;
        let updated = 0;
        let removed = 0;

        const next = fresh.map((p) => {
          if (!prev) {
            return { ...p, _changeType: null };
          }
          const prevDate = prev[p.id];
          if (prevDate === undefined) {
            added += 1;
            return { ...p, _changeType: "new" };
          }
          if (String(prevDate) !== String(p.modificationDate)) {
            updated += 1;
            return { ...p, _changeType: "updated" };
          }
          return { ...p, _changeType: null };
        });

        if (prev) {
          const freshIds = new Set(fresh.map((p) => p.id));
          for (const id of Object.keys(prev)) {
            if (!freshIds.has(id)) removed += 1;
          }
        }

        const snapshot = {};
        for (const p of fresh) snapshot[p.id] = p.modificationDate;
        previousRef.current = snapshot;

        setProducts(next);
        setStats({ added, updated, removed });
        setLastSync(new Date());
      } catch (err) {
        setError(err.message || String(err));
      } finally {
        setLoading(false);
      }
    },
    [categoryKey],
  );

  useEffect(() => {
    previousRef.current = null;
    setStats({ added: 0, updated: 0, removed: 0 });
    setProducts([]);
    load();
  }, [categoryKey]);

  return { products, loading, error, lastSync, stats, refresh: load };
}
