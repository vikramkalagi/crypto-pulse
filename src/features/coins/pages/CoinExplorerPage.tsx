import { useMemo, useState } from "react";
import {
  MenuItem,
  Select,
  TextField,
  Typography,
  Pagination,
} from "@mui/material";
import MarketTable from "../../market/component/MarketTable";
import { useMarketData } from "../../market/hook/useMarketData";

function CoinExplorerPage() {
  const { data, isLoading, isError } = useMarketData();
  const [page, setPage] = useState(1);

  const coinsPerPage = 10;

  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("market_cap");

  const filteredCoins = useMemo(() => {
    if (!data) {
      return [];
    }

    const filtered = data.filter(
      (coin) =>
        coin.name.toLowerCase().includes(search.toLowerCase()) ||
        coin.symbol.toLowerCase().includes(search.toLowerCase()),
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

      return a.market_cap_rank - b.market_cap_rank;
    });
  }, [data, search, sortBy]);

  const paginatedCoins = useMemo(() => {
    const startIndex = (page - 1) * coinsPerPage;

    return filteredCoins.slice(startIndex, startIndex + coinsPerPage);
  }, [filteredCoins, page]);

  if (isLoading) {
    return <Typography>Loading...</Typography>;
  }

  if (isError) {
    return <Typography>Failed to load coins.</Typography>;
  }

  return (
    <>
      <Typography variant="h4" sx={{ fontWeight: 600 }}>
        Coin Explorer
      </Typography>

      <Typography
        sx={{
          mt: 1,
          color: "text.secondary",
        }}
      >
        Search and explore cryptocurrencies.
      </Typography>

      <TextField
        fullWidth
        label="Search coins"
        value={search}
        onChange={(event) => {
          setSearch(event.target.value);
          setPage(1);
        }}
        sx={{ mt: 3 }}
      />

      <Select
        value={sortBy}
        onChange={(event) => setSortBy(event.target.value)}
        sx={{ mt: 2, minWidth: 200 }}
      >
        <MenuItem value="market_cap">Market Cap Rank</MenuItem>

        <MenuItem value="price">Price</MenuItem>

        <MenuItem value="change">24h Change</MenuItem>
      </Select>

      <MarketTable coins={paginatedCoins} />

      <Pagination
        count={Math.ceil(filteredCoins.length / coinsPerPage)}
        page={page}
        onChange={(_, value) => setPage(value)}
        sx={{
          mt: 3,
          display: "flex",
          justifyContent: "center",
        }}
      />
    </>
  );
}

export default CoinExplorerPage;
