import { Button, Paper, Stack, TextField, Typography } from "@mui/material";
import { useState } from "react";

import { usePortfolio } from "../hooks/usePortfolio";
import { useMarketData } from "../../market/hook/useMarketData";
import PortfolioChart from "../components/PortfolioChart";

function PortfolioPage() {
  const { holdings, addHolding, removeHolding } = usePortfolio();
  const { data } = useMarketData();

  const [coinId, setCoinId] = useState("");
  const [quantity, setQuantity] = useState("");

  const selectedCoin = data?.find((coin) => coin.id === coinId);

  const portfolioMetrics = holdings.reduce(
    (result, holding) => {
      const currentCoin = data?.find((coin) => coin.id === holding.coinId);

      const investedValue = holding.quantity * holding.averagePrice;

      const currentValue = holding.quantity * (currentCoin?.current_price ?? 0);

      result.investedValue += investedValue;
      result.currentValue += currentValue;

      return result;
    },
    {
      investedValue: 0,
      currentValue: 0,
    },
  );

  const profitLoss =
    portfolioMetrics.currentValue - portfolioMetrics.investedValue;

  const profitLossPercentage =
    portfolioMetrics.investedValue > 0
      ? (profitLoss / portfolioMetrics.investedValue) * 100
      : 0;

  const portfolioChartData = holdings
    .map((holding) => {
      const currentCoin = data?.find((coin) => coin.id === holding.coinId);

      return {
        name: holding.name,
        value: holding.quantity * (currentCoin?.current_price ?? 0),
      };
    })
    .filter((item) => item.value > 0);

  const handleAdd = () => {
    if (!selectedCoin || !quantity) {
      return;
    }

    addHolding({
      coinId: selectedCoin.id,
      symbol: selectedCoin.symbol,
      name: selectedCoin.name,
      quantity: Number(quantity),
      averagePrice: selectedCoin.current_price,
    });

    setQuantity("");
  };

  return (
    <Stack
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 3,
      }}
    >
      <div>
        <Typography variant="h4" sx={{ fontWeight: 600 }}>
          Portfolio
        </Typography>

        <Typography
          sx={{
            mt: 1,
            color: "text.secondary",
          }}
        >
          Simulate your cryptocurrency portfolio.
        </Typography>
      </div>

      <Stack
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            md: "repeat(4, 1fr)",
          },
          gap: 2,
        }}
      >
        <Paper sx={{ p: 2 }}>
          <Typography
            sx={{
              color: "text.secondary",
              mb: 1,
            }}
          >
            Invested Value
          </Typography>

          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            ${portfolioMetrics.investedValue.toLocaleString()}
          </Typography>
        </Paper>

        <Paper sx={{ p: 2 }}>
          <Typography
            sx={{
              color: "text.secondary",
              mb: 1,
            }}
          >
            Current Value
          </Typography>

          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            ${portfolioMetrics.currentValue.toLocaleString()}
          </Typography>
        </Paper>

        <Paper sx={{ p: 2 }}>
          <Typography
            sx={{
              color: "text.secondary",
              mb: 1,
            }}
          >
            Profit / Loss
          </Typography>

          <Typography
            variant="h6"
            sx={{
              fontWeight: 600,
              color: profitLoss >= 0 ? "success.main" : "error.main",
            }}
          >
            ${profitLoss.toLocaleString()}
          </Typography>
        </Paper>

        <Paper sx={{ p: 2 }}>
          <Typography
            sx={{
              color: "text.secondary",
              mb: 1,
            }}
          >
            P/L %
          </Typography>

          <Typography
            variant="h6"
            sx={{
              fontWeight: 600,
              color: profitLossPercentage >= 0 ? "success.main" : "error.main",
            }}
          >
            {profitLossPercentage.toFixed(2)}%
          </Typography>
        </Paper>
      </Stack>

      <Paper sx={{ p: 3 }}>
        <Stack
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 2,
          }}
        >
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            Add Holding
          </Typography>

          <TextField
            select
            label="Coin"
            value={coinId}
            onChange={(event) => setCoinId(event.target.value)}
            slotProps={{
              select: {
                native: true,
              },
            }}
          >
            <option value="">Select a coin</option>

            {data?.map((coin) => (
              <option key={coin.id} value={coin.id}>
                {coin.name}
              </option>
            ))}
          </TextField>

          <TextField
            label="Quantity"
            type="number"
            value={quantity}
            onChange={(event) => setQuantity(event.target.value)}
          />

          <Button
            variant="contained"
            onClick={handleAdd}
            disabled={!selectedCoin || !quantity}
          >
            Add Holding
          </Button>
        </Stack>
      </Paper>

      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
          Holdings
        </Typography>

        {holdings.length === 0 ? (
          <Typography sx={{ color: "text.secondary" }}>
            No holdings yet.
          </Typography>
        ) : (
          holdings.map((holding) => {
            const currentCoin = data?.find(
              (coin) => coin.id === holding.coinId,
            );

            const currentValue =
              holding.quantity * (currentCoin?.current_price ?? 0);

            const investedValue = holding.quantity * holding.averagePrice;

            const profitLoss = currentValue - investedValue;

            return (
              <Stack
                key={holding.coinId}
                sx={{
                  display: "flex",
                  flexDirection: {
                    xs: "column",
                    sm: "row",
                  },
                  justifyContent: "space-between",
                  alignItems: {
                    xs: "flex-start",
                    sm: "center",
                  },
                  gap: 2,
                  py: 2,
                  borderBottom: "1px solid",
                  borderColor: "divider",
                }}
              >
                <div>
                  <Typography sx={{ fontWeight: 600 }}>
                    {holding.name}
                  </Typography>

                  <Typography variant="body2" sx={{ color: "text.secondary" }}>
                    {holding.quantity} {holding.symbol.toUpperCase()}
                  </Typography>
                </div>

                <Typography>${currentValue.toLocaleString()}</Typography>

                <Typography
                  sx={{
                    fontWeight: 600,
                    color: profitLoss >= 0 ? "success.main" : "error.main",
                  }}
                >
                  {profitLoss >= 0 ? "+" : "-"}$
                  {Math.abs(profitLoss).toLocaleString()}
                </Typography>

                <Button
                  variant="outlined"
                  color="error"
                  onClick={() => removeHolding(holding.coinId)}
                >
                  Remove
                </Button>
              </Stack>
            );
          })
        )}
      </Paper>

      <PortfolioChart data={portfolioChartData} />
    </Stack>
  );
}

export default PortfolioPage;
