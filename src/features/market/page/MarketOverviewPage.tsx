import {
  Alert,
  CircularProgress,
  Typography,
} from "@mui/material";
import { useMarketData } from "../hook/useMarketData";
import MarketTable from "../component/MarketTable";


function MarketOverviewPage() {
  const { data, isLoading, isError, error } = useMarketData();

  if (isLoading) {
    return <CircularProgress />;
  }

  if (isError) {
    return (
      <Alert severity="error">
        {error instanceof Error
          ? error.message
          : "Something went wrong"}
      </Alert>
    );
  }

  return (
    <>
      <Typography
        variant="h4"
        sx={{ fontWeight: 600 }}
      >
        Market Overview
      </Typography>

      <Typography
        sx={{
          mt: 1,
          color: "text.secondary",
        }}
      >
        Cryptocurrency market overview
      </Typography>

      <MarketTable coins={data ?? []} />
    </>
  );
}

export default MarketOverviewPage;