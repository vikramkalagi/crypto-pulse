import {
  Alert,
  Avatar,
  Card,
  CardContent,
  CircularProgress,
  Stack,
  Typography,
} from "@mui/material";

import { useParams } from "react-router-dom";

import { useCoinDetails } from "../hooks/useCoinDetails";
import { useCoinHistory } from "../hooks/useCoinHistory";
import PriceChart from "../components/PriceChart";

function CoinDetailsPage() {
  const { coinId } = useParams();

  const {
    data: coin,
    isLoading: coinLoading,
    isError: coinError,
  } = useCoinDetails(coinId);

  const {
    data: history,
    isLoading: historyLoading,
    isError: historyError,
  } = useCoinHistory(coinId);

  if (coinLoading) {
    return (
      <Stack
        sx={{
          minHeight: "50vh",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <CircularProgress />
      </Stack>
    );
  }

  if (coinError || !coin) {
    return <Alert severity="error">Failed to load coin details.</Alert>;
  }

  const priceChange = coin.market_data?.price_change_percentage_24h ?? 0;

  return (
    <Stack
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 3,
      }}
    >
      {/* Coin header */}
      <Card>
        <CardContent>
          <Stack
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
            }}
          >
            <Stack
              sx={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: 2,
              }}
            >
              <Avatar
                src={coin.image?.large}
                alt={coin.name}
                sx={{
                  width: 56,
                  height: 56,
                }}
              />

              <Stack>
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
                  {coin.name}
                </Typography>

                <Typography
                  variant="body2"
                  sx={{
                    textTransform: "uppercase",
                  }}
                >
                  {coin.symbol} • Rank #{coin.market_cap_rank}
                </Typography>
              </Stack>
            </Stack>

            <Stack
              sx={{
                alignItems: {
                  xs: "flex-start",
                  sm: "flex-end",
                },
              }}
            >
              <Typography
                variant="h4"
                sx={{
                  fontWeight: 700,
                }}
              >
                ${coin.market_data?.current_price?.usd?.toLocaleString()}
              </Typography>

              <Typography
                sx={{
                  fontWeight: 600,
                  color: priceChange >= 0 ? "success.main" : "error.main",
                }}
              >
                {priceChange >= 0 ? "+" : ""}
                {priceChange.toFixed(2)}% (24h)
              </Typography>
            </Stack>
          </Stack>
        </CardContent>
      </Card>

      {/* Statistics */}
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
            <Typography variant="body2" sx={{ mb: 1 }}>
              Market Cap
            </Typography>

            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              ${coin.market_data?.market_cap?.usd?.toLocaleString()}
            </Typography>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <Typography variant="body2" sx={{ mb: 1 }}>
              24h Volume
            </Typography>

            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              ${coin.market_data?.total_volume?.usd?.toLocaleString()}
            </Typography>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <Typography variant="body2" sx={{ mb: 1 }}>
              24h High
            </Typography>

            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              ${coin.market_data?.high_24h?.usd?.toLocaleString()}
            </Typography>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <Typography variant="body2" sx={{ mb: 1 }}>
              24h Low
            </Typography>

            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              ${coin.market_data?.low_24h?.usd?.toLocaleString()}
            </Typography>
          </CardContent>
        </Card>
      </Stack>

      {/* Chart */}
      <Card>
        <CardContent>
          <Stack
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 2,
            }}
          >
            <div>
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 700,
                }}
              >
                Price History
              </Typography>

              <Typography variant="body2" sx={{ mt: 0.5 }}>
                {coin.name} price movement over the last 7 days.
              </Typography>
            </div>

            {historyLoading && (
              <Stack
                sx={{
                  height: 350,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <CircularProgress />
              </Stack>
            )}

            {historyError && (
              <Alert severity="error">Failed to load price history.</Alert>
            )}

            {!historyLoading && !historyError && history && (
              <PriceChart prices={history.prices} />
            )}
          </Stack>
        </CardContent>
      </Card>
    </Stack>
  );
}

export default CoinDetailsPage;
