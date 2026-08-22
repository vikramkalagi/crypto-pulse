import {
  Alert,
  Card,
  CardContent,
  CircularProgress,
  Stack,
  Typography,
  Button,
} from "@mui/material";
import { useMarketData } from "../hook/useMarketData";
import MarketTable from "../component/MarketTable";

function MarketOverviewPage() {
  const {
    data,
    isLoading,
    isError,
    isFetching,
    dataUpdatedAt,
    refetch,
    error,
  } = useMarketData();

  if (isLoading) {
    return (
      <Stack
        sx={{
          minHeight: "50vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <CircularProgress />
      </Stack>
    );
  }

  if (isError) {
    return (
      <Alert severity="error">
        {error instanceof Error ? error.message : "Failed to load market data."}
      </Alert>
    );
  }

  if (!data || data.length === 0) {
    return <Alert severity="info">No market data available.</Alert>;
  }

  const topCoin = data[0];

  const totalMarketCap = data.reduce(
    (total, coin) => total + (coin.market_cap ?? 0),
    0,
  );

  const totalVolume = data.reduce(
    (total, coin) => total + (coin.total_volume ?? 0),
    0,
  );

  const averageChange =
    data.reduce(
      (total, coin) => total + (coin.price_change_percentage_24h ?? 0),
      0,
    ) / data.length;

  return (
    <Stack
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: {
          xs: 3,
          md: 4,
        },
      }}
    >
      {/* Header */}
      <Stack
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 1,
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
          Cryptocurrency Market
        </Typography>

        <Typography
          sx={{
            color: "text.secondary",
            fontSize: "1rem",
          }}
        >
          Track cryptocurrency prices, market activity and performance.
        </Typography>
        <Stack
          sx={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "end",
            alignItems: "center",
            mt: 1,
            flexWrap: "wrap",
            gap: 2,
          }}
        >
          <Typography variant="body2" color="text.secondary">
            Last updated:{" "}
            {dataUpdatedAt
              ? new Date(dataUpdatedAt).toLocaleTimeString([], {
                  hour: "numeric",
                  minute: "2-digit",
                  second: "2-digit",
                  hour12: true,
                })
              : "Not yet updated"}
          </Typography>

          <Button
            variant="outlined"
            onClick={() => refetch()}
            disabled={isFetching}
          >
            {isFetching ? "Refreshing..." : "Refresh"}
          </Button>
        </Stack>
      </Stack>

      {/* Market statistics */}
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
              Total Market Cap
            </Typography>

            <Typography variant="h5" sx={{ fontWeight: 700 }}>
              $
              {totalMarketCap.toLocaleString(undefined, {
                maximumFractionDigits: 0,
              })}
            </Typography>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <Typography variant="body2" sx={{ mb: 1 }}>
              24h Volume
            </Typography>

            <Typography variant="h5" sx={{ fontWeight: 700 }}>
              $
              {totalVolume.toLocaleString(undefined, {
                maximumFractionDigits: 0,
              })}
            </Typography>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <Typography variant="body2" sx={{ mb: 1 }}>
              Top Coin
            </Typography>

            <Typography variant="h5" sx={{ fontWeight: 700 }}>
              {topCoin.name}
            </Typography>

            <Typography variant="body2" sx={{ mt: 0.5 }}>
              ${topCoin.current_price.toLocaleString()}
            </Typography>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <Typography variant="body2" sx={{ mb: 1 }}>
              Average 24h Change
            </Typography>

            <Typography
              variant="h5"
              sx={{
                fontWeight: 700,
                color: averageChange >= 0 ? "success.main" : "error.main",
              }}
            >
              {averageChange >= 0 ? "+" : ""}
              {averageChange.toFixed(2)}%
            </Typography>
          </CardContent>
        </Card>
      </Stack>

      {/* Market table */}
      <Stack
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 2,
        }}
      >
        <Stack
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 0.5,
          }}
        >
          <Typography variant="h5" sx={{ fontWeight: 700 }}>
            Top Cryptocurrencies
          </Typography>

          <Typography variant="body2">
            Latest prices and market performance.
          </Typography>
        </Stack>

        <MarketTable coins={data} />
      </Stack>
    </Stack>
  );
}

export default MarketOverviewPage;
