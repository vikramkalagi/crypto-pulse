import {
  Button,
  Paper,
  Stack,
  TextField,
  Typography,
  Card,
  CardContent,
} from "@mui/material";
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
      {/* Header */}
      <Stack
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 0.75,
        }}
      >
        <Typography
          variant="h4"
          sx={{
            fontWeight: 700,
            fontSize: {
              xs: "1.75rem",
              md: "2.25rem",
            },
          }}
        >
          Portfolio
        </Typography>

        <Typography
          sx={{
            color: "text.secondary",
          }}
        >
          Track your crypto holdings and portfolio performance.
        </Typography>
      </Stack>

      {/* Summary */}
      <Stack
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            lg: "repeat(4, 1fr)",
          },
          gap: 2,
        }}
      >
        <Card>
          <CardContent>
            <Typography variant="body2">Invested Value</Typography>

            <Typography
              variant="h5"
              sx={{
                fontWeight: 700,
                mt: 1,
              }}
            >
              ${portfolioMetrics.investedValue.toLocaleString()}
            </Typography>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <Typography variant="body2">Current Value</Typography>

            <Typography
              variant="h5"
              sx={{
                fontWeight: 700,
                mt: 1,
              }}
            >
              ${portfolioMetrics.currentValue.toLocaleString()}
            </Typography>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <Typography variant="body2">Profit / Loss</Typography>

            <Typography
              variant="h5"
              sx={{
                fontWeight: 700,
                mt: 1,
                color: profitLoss >= 0 ? "success.main" : "error.main",
              }}
            >
              {profitLoss >= 0 ? "+" : "-"}$
              {Math.abs(profitLoss).toLocaleString()}
            </Typography>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <Typography variant="body2">Return</Typography>

            <Typography
              variant="h5"
              sx={{
                fontWeight: 700,
                mt: 1,
                color:
                  profitLossPercentage >= 0 ? "success.main" : "error.main",
              }}
            >
              {profitLossPercentage >= 0 ? "+" : ""}
              {profitLossPercentage.toFixed(2)}%
            </Typography>
          </CardContent>
        </Card>
      </Stack>

      {/* Add Holding */}
      <Card>
        <CardContent>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 600,
              mb: 2,
            }}
          >
            Add Holding
          </Typography>

          <Stack
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "2fr 1fr auto",
              },
              gap: 2,
              alignItems: "center",
            }}
          >
            <TextField
              select
              label="Cryptocurrency"
              value={coinId}
              onChange={(event) => setCoinId(event.target.value)}
              fullWidth
              slotProps={{
                select: {
                  native: true,
                },
                inputLabel: {
                  shrink: true,
                },
              }}
            >
              <option value="">Select a cryptocurrency</option>

              {data?.map((coin) => (
                <option key={coin.id} value={coin.id}>
                  {coin.name} ({coin.symbol.toUpperCase()})
                </option>
              ))}
            </TextField>

            <TextField
              label="Quantity"
              type="number"
              value={quantity}
              onChange={(event) => setQuantity(event.target.value)}
              slotProps={{
                htmlInput: {
                  min: 0,
                  step: "any",
                },
              }}
              fullWidth
            />

            <Button
              variant="contained"
              onClick={handleAdd}
              disabled={!selectedCoin || !quantity}
              sx={{
                height: 56,
              }}
            >
              Add Holding
            </Button>
          </Stack>

          {selectedCoin && (
            <Typography
              variant="body2"
              sx={{
                mt: 1.5,
                color: "text.secondary",
              }}
            >
              Current price: ${selectedCoin.current_price.toLocaleString()}
            </Typography>
          )}
        </CardContent>
      </Card>

      {/* Holdings */}
      <Stack
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 1.5,
        }}
      >
        <div>
          <Typography
            variant="h5"
            sx={{
              fontWeight: 700,
            }}
          >
            Your Holdings
          </Typography>

          <Typography
            variant="body2"
            sx={{
              mt: 0.5,
            }}
          >
            {holdings.length} {holdings.length === 1 ? "asset" : "assets"} in
            your portfolio
          </Typography>
        </div>

        {holdings.length === 0 ? (
          <Paper
            sx={{
              p: 4,
              textAlign: "center",
            }}
          >
            <Typography
              variant="h6"
              sx={{
                fontWeight: 600,
                mb: 1,
              }}
            >
              No holdings yet
            </Typography>

            <Typography variant="body2" color="text.secondary">
              Add a cryptocurrency above to start building your portfolio.
            </Typography>
          </Paper>
        ) : (
          <Paper
            sx={{
              overflowX: "auto",
            }}
          >
            <Stack
              sx={{
                minWidth: 700,
              }}
            >
              {holdings.map((holding) => {
                const currentCoin = data?.find(
                  (coin) => coin.id === holding.coinId,
                );

                const currentValue =
                  holding.quantity * (currentCoin?.current_price ?? 0);

                const investedValue = holding.quantity * holding.averagePrice;

                const holdingProfit = currentValue - investedValue;

                return (
                  <Stack
                    key={holding.coinId}
                    sx={{
                      display: "grid",
                      gridTemplateColumns: "2fr 1fr 1fr 1fr auto",
                      gap: 2,
                      alignItems: "center",
                      p: 2,
                      borderBottom: "1px solid",
                      borderColor: "divider",
                      "&:last-child": {
                        borderBottom: 0,
                      },
                    }}
                  >
                    <Stack>
                      <Typography
                        sx={{
                          fontWeight: 600,
                        }}
                      >
                        {holding.name}
                      </Typography>

                      <Typography variant="body2" color="text.secondary">
                        {holding.symbol.toUpperCase()}
                      </Typography>
                    </Stack>

                    <Stack>
                      <Typography variant="body2" color="text.secondary">
                        Quantity
                      </Typography>

                      <Typography>{holding.quantity}</Typography>
                    </Stack>

                    <Stack>
                      <Typography variant="body2" color="text.secondary">
                        Current Value
                      </Typography>

                      <Typography>${currentValue.toLocaleString()}</Typography>
                    </Stack>

                    <Stack>
                      <Typography variant="body2" color="text.secondary">
                        P/L
                      </Typography>

                      <Typography
                        sx={{
                          fontWeight: 600,
                          color:
                            holdingProfit >= 0 ? "success.main" : "error.main",
                        }}
                      >
                        {holdingProfit >= 0 ? "+" : "-"}$
                        {Math.abs(holdingProfit).toLocaleString()}
                      </Typography>
                    </Stack>

                    <Button
                      color="error"
                      variant="text"
                      onClick={() => removeHolding(holding.coinId)}
                    >
                      Remove
                    </Button>
                  </Stack>
                );
              })}
            </Stack>
          </Paper>
        )}
      </Stack>

      {/* Analytics */}
      {portfolioChartData.length > 0 && (
        <PortfolioChart data={portfolioChartData} />
      )}
    </Stack>
  );
}

export default PortfolioPage;
