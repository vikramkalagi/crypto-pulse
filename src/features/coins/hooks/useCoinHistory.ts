import { useQuery } from "@tanstack/react-query";

import { getCoinHistory } from "../services/coinApi";

export function useCoinHistory(coinId: string | undefined) {
  return useQuery({
    queryKey: ["coin-history", coinId],
    queryFn: () => getCoinHistory(coinId),
    enabled: Boolean(coinId),
  });
}