import {
  Alert,
  Card,
  CardContent,
  MenuItem,
  Pagination,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { useMemo, useState } from "react";
import { useMarketData } from "../../market/hook/useMarketData";
import MarketTable from "../../market/component/MarketTable";


function CoinExplorerPage() {
  const {
    data,
    isLoading,
    isError,
    error,
  } = useMarketData();

  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("market_cap");
  const [page, setPage] = useState(1);

  const coinsPerPage = 10;

  const filteredCoins = useMemo(() => {
    if (!data) {
      return [];
    }

    const filtered = data.filter(
      (coin) =>
        coin.name
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        coin.symbol
          .toLowerCase()
          .includes(search.toLowerCase()),
    );

    return [...filtered].sort((a, b) => {
      if (sortBy === "price") {
        return b.current_price - a.current_price;
      }

      if (sortBy === "change") {
        return (
          (b.price_change_percentage_24h ?? 0) -
          (a.price_change_percentage_24h ?? 0)
        );
      }

      return (
        a.market_cap_rank -
        b.market_cap_rank
      );
    });
  }, [data, search, sortBy]);

  const paginatedCoins = useMemo(() => {
    const startIndex =
      (page - 1) * coinsPerPage;

    return filteredCoins.slice(
      startIndex,
      startIndex + coinsPerPage,
    );
  }, [filteredCoins, page]);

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
        <Typography>
          Loading coins...
        </Typography>
      </Stack>
    );
  }

  if (isError) {
    return (
      <Alert severity="error">
        {error instanceof Error
          ? error.message
          : "Failed to load coins."}
      </Alert>
    );
  }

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
          Coin Explorer
        </Typography>

        <Typography
          sx={{
            color: "text.secondary",
          }}
        >
          Search, sort and explore
          cryptocurrencies.
        </Typography>
      </Stack>

      {/* Filters */}
      <Card>
        <CardContent>
          <Stack
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                md: "2fr 1fr",
              },
              gap: 2,
            }}
          >
            <TextField
              label="Search coins"
              placeholder="Search by name or symbol..."
              value={search}
              onChange={(event) => {
                setSearch(
                  event.target.value,
                );
                setPage(1);
              }}
              fullWidth
            />

            <TextField
              select
              label="Sort by"
              value={sortBy}
              onChange={(event) => {
                setSortBy(
                  event.target.value,
                );
                setPage(1);
              }}
              fullWidth
            >
              <MenuItem value="market_cap">
                Market Cap Rank
              </MenuItem>

              <MenuItem value="price">
                Price
              </MenuItem>

              <MenuItem value="change">
                24h Change
              </MenuItem>
            </TextField>
          </Stack>
        </CardContent>
      </Card>

      {/* Results */}
      <Stack
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 1.5,
        }}
      >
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
              Cryptocurrencies
            </Typography>

            <Typography
              variant="body2"
              sx={{ mt: 0.5 }}
            >
              {filteredCoins.length} coins
              found
            </Typography>
          </div>
        </Stack>

        {paginatedCoins.length > 0 ? (
          <MarketTable
            coins={paginatedCoins}
          />
        ) : (
          <Alert severity="info">
            No coins found for "{search}".
          </Alert>
        )}
      </Stack>

      {/* Pagination */}
      {filteredCoins.length > coinsPerPage && (
        <Pagination
          count={Math.ceil(
            filteredCoins.length /
              coinsPerPage,
          )}
          page={page}
          onChange={(_, value) =>
            setPage(value)
          }
          sx={{
            display: "flex",
            justifyContent: "center",
          }}
        />
      )}
    </Stack>
  );
}

export default CoinExplorerPage;