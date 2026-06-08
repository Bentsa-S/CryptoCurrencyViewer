import { useLocalSearchParams } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { fetchCoinDetails } from "../api/coinmarketcap";

export function useCoinDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [coin, setCoin] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const loadDetails = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    setError(null);
    try {
      const data = await fetchCoinDetails(id);
      setCoin(data);
    } catch (err: any) {
      setError(err?.message || "Failed to load details.");
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadDetails();
  }, [loadDetails]);

  return {
    id,
    coin,
    loading,
    error,
    loadDetails,
  };
}
