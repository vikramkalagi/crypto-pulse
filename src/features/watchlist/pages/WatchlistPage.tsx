import {
  Alert,
  Card,
  CardContent,
  CircularProgress,
  Stack,
  Typography,
} from "@mui/material";

import { useWatchlist } from "../hooks/useWatchlist";
import { useMarketData } from "../../market/hook/useMarketData";
import MarketTable from "../../market/component/MarketTable";

function WatchlistPage() {
  const {
    data,
    isLoading,
    isError,
    error,
  } = useMarketData();

  const { watchlist } = useWatchlist();

  if (isLoading) {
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

  if (isError) {
    return (
      <Alert severity="error">
        {error instanceof Error
          ? error.message
          : "Failed to load watchlist."}
      </Alert>
    );
  }

  const watchlistCoins =
    data?.filter((coin) =>
      watchlist.includes(coin.id),
    ) ?? [];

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
          Watchlist
        </Typography>

        <Typography
          sx={{
            color: "text.secondary",
          }}
        >
          Keep track of the cryptocurrencies
          you're interested in.
        </Typography>
      </Stack>

      {/* Empty state */}
      {watchlistCoins.length === 0 ? (
        <Card>
          <CardContent
            sx={{
              py: {
                xs: 6,
                md: 8,
              },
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
              Your watchlist is empty
            </Typography>

            <Typography
              variant="body2"
              sx={{
                maxWidth: 500,
                mx: "auto",
              }}
            >
              Add cryptocurrencies to your
              watchlist from the Market or
              Explorer page to track them here.
            </Typography>
          </CardContent>
        </Card>
      ) : (
        <>
          <Stack
            sx={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div>
              <Typography
                variant="h5"
                sx={{ fontWeight: 700 }}
              >
                Saved Coins
              </Typography>

              <Typography
                variant="body2"
                sx={{ mt: 0.5 }}
              >
                {watchlistCoins.length}{" "}
                {watchlistCoins.length === 1
                  ? "coin"
                  : "coins"}{" "}
                saved
              </Typography>
            </div>
          </Stack>

          <MarketTable
            coins={watchlistCoins}
          />
        </>
      )}
    </Stack>
  );
}

export default WatchlistPage;