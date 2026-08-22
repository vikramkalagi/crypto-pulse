export interface CoinDetails {
  id: string;
  symbol: string;
  name: string;
  image: {
    large: string;
  };
  market_cap_rank: number;
  market_data: {
  current_price: {
    usd: number;
  };

  market_cap: {
    usd: number;
  };

  total_volume: {
    usd: number;
  };

  high_24h: {
    usd: number;
  };

  low_24h: {
    usd: number;
  };

  price_change_percentage_24h: number | null;
};
}

const API_URL = import.meta.env.VITE_API_URL;

export async function getCoinDetails(coinId: string | undefined): Promise<CoinDetails> {
  const response = await fetch(
    `${API_URL}/coins/${coinId}?localization=false&tickers=false&market_data=true&community_data=false&developer_data=false`,
  );

  if (!response.ok) {
    throw new Error("Failed to fetch coin details");
  }

  return response.json();
}

export interface CoinHistory {
  prices: [number, number][];
}

export async function getCoinHistory(
  coinId: string | undefined
): Promise<CoinHistory> {
  const response = await fetch(
    `${API_URL}/coins/${coinId}/market_chart?vs_currency=usd&days=7&interval=daily`,
  );

  if (!response.ok) {
    throw new Error("Failed to fetch coin history");
  }

  return response.json();
}