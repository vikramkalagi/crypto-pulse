import { useQuery } from "@tanstack/react-query";

import { getMarketData } from "../services/marketApi";

export function useMarketData() {
  return useQuery({
    queryKey: ["market"],
    queryFn: getMarketData,
    staleTime: 60 * 1000,
    refetchOnWindowFocus: false,
    retry: 1,
  });
}