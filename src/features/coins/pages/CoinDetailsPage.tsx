import {
  Alert,
  Avatar,
  CircularProgress,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import { useParams } from "react-router-dom";

import { useCoinDetails } from "../hooks/useCoinDetails";
import PriceChart from "../components/PriceChart";
import { useCoinHistory } from "../hooks/useCoinHistory";

function CoinDetailsPage() {
  const { coinId } = useParams();

  const {
    data: coin,
    isLoading,
    isError,
    error,
  } = useCoinDetails(coinId ?? "");

  const { data: history, isLoading: isHistoryLoading } = useCoinHistory(
    coinId ?? "",
  );

  if (isLoading) {
    return <CircularProgress />;
  }

  if (isError) {
    return (
      <Alert severity="error">
        {error instanceof Error ? error.message : "Failed to load coin details"}
      </Alert>
    );
  }

  if (!coin) {
    return <Typography>Coin not found.</Typography>;
  }

  //const change = coin.market_data.price_change_percentage_24h;

  return (
    <Stack
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 3,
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
          src={coin.image.large}
          alt={coin.name}
          sx={{
            width: 56,
            height: 56,
          }}
        />

        <div>
          <Typography variant="h4" sx={{ fontWeight: 600 }}>
            {coin.name}
          </Typography>

          <Typography
            sx={{
              color: "text.secondary",
              textTransform: "uppercase",
            }}
          >
            {coin.symbol}
          </Typography>
        </div>
      </Stack>

      <Paper sx={{ p: 3 }}>
        <Stack
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 2,
          }}
        >
          {/* statistics */}
        </Stack>
      </Paper>

      {!isHistoryLoading && history && <PriceChart prices={history.prices} />}
    </Stack>
  );
}

export default CoinDetailsPage;
