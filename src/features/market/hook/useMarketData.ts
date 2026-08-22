import { useQuery } from "@tanstack/react-query";

import { getMarketData } from "../services/marketApi";

export function useMarketData() {
  return useQuery({
    queryKey: ["market-data"],
    queryFn: getMarketData,
    refetchInterval: 60_000,
  });
}