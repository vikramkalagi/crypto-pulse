import { useQuery } from "@tanstack/react-query";

import { getCoinDetails } from "../services/coinApi";

export function useCoinDetails(coinId: string) {
  return useQuery({
    queryKey: ["coin-details", coinId],
    queryFn: () => getCoinDetails(coinId),
    enabled: Boolean(coinId),
  });
}