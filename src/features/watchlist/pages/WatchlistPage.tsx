import {
  Alert,
  Typography,
} from "@mui/material";
import { useMarketData } from "../../market/hook/useMarketData";
import { useWatchlist } from "../hooks/useWatchlist";
import MarketTable from "../../market/component/MarketTable";


function WatchlistPage() {
  const { data, isLoading, isError } = useMarketData();

  const { watchlist } = useWatchlist();

  if (isLoading) {
    return <Typography>Loading...</Typography>;
  }

  if (isError) {
    return (
      <Alert severity="error">
        Failed to load watchlist.
      </Alert>
    );
  }

  const watchedCoins =
    data?.filter((coin) =>
      watchlist.includes(coin.id),
    ) ?? [];

  return (
    <>
      <Typography
        variant="h4"
        sx={{ fontWeight: 600 }}
      >
        Watchlist
      </Typography>

      <Typography
        sx={{
          mt: 1,
          color: "text.secondary",
        }}
      >
        Your favorite cryptocurrencies.
      </Typography>

      <MarketTable coins={watchedCoins} />
    </>
  );
}

export default WatchlistPage;