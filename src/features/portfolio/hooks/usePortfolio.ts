import { useEffect, useState } from "react";

export interface Holding {
  coinId: string;
  symbol: string;
  name: string;
  quantity: number;
  averagePrice: number;
}

const STORAGE_KEY = "cryptopulse-portfolio";

export function usePortfolio() {
  const [holdings, setHoldings] = useState<Holding[]>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);

    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(holdings),
    );
  }, [holdings]);

  const addHolding = (
    holding: Holding,
  ) => {
    setHoldings((current) => {
      const existing = current.find(
        (item) => item.coinId === holding.coinId,
      );

      if (!existing) {
        return [...current, holding];
      }

      const totalQuantity =
        existing.quantity + holding.quantity;

      const totalInvestment =
        existing.quantity * existing.averagePrice +
        holding.quantity * holding.averagePrice;

      const averagePrice =
        totalInvestment / totalQuantity;

      return current.map((item) =>
        item.coinId === holding.coinId
          ? {
              ...item,
              quantity: totalQuantity,
              averagePrice,
            }
          : item,
      );
    });
  };

  const removeHolding = (coinId: string) => {
    setHoldings((current) =>
      current.filter(
        (holding) => holding.coinId !== coinId,
      ),
    );
  };

  return {
    holdings,
    addHolding,
    removeHolding,
  };
}