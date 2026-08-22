import {
  Avatar,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

import type { CoinMarket } from "../services/marketApi";
import { Link as RouterLink } from "react-router-dom";
import StarIcon from "@mui/icons-material/Star";
import StarBorderIcon from "@mui/icons-material/StarBorder";
import IconButton from "@mui/material/IconButton";

import { useWatchlist } from "../../watchlist/hooks/useWatchlist";

interface MarketTableProps {
  coins: CoinMarket[];
}

function MarketTable({ coins }: MarketTableProps) {
  const { isWatched, toggleWatchlist } = useWatchlist();

  return (
    <TableContainer component={Paper} sx={{ mt: 3 }}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>#</TableCell>
            <TableCell>Coin</TableCell>
            <TableCell align="right">Price</TableCell>
            <TableCell align="right">24h</TableCell>
            <TableCell align="right">Market Cap</TableCell>
            <TableCell align="right">Volume (24h)</TableCell>
            <TableCell>Watchlist</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {coins.map((coin) => (
            <TableRow key={coin.id} hover>
              <TableCell>{coin.market_cap_rank}</TableCell>

              <TableCell>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                  }}
                >
                  <Avatar
                    src={coin.image}
                    alt={coin.name}
                    sx={{ width: 32, height: 32 }}
                  />

                  <div>
                    <Typography
                      component={RouterLink}
                      to={`/coins/${coin.id}`}
                      sx={{
                        fontWeight: 600,
                        color: "text.primary",
                        textDecoration: "none",
                        "&:hover": {
                          textDecoration: "underline",
                        },
                      }}
                    >
                      {coin.name}
                    </Typography>

                    <Typography
                      variant="body2"
                      sx={{ color: "text.secondary" }}
                    >
                      {coin.symbol.toUpperCase()}
                    </Typography>
                  </div>
                </div>
              </TableCell>

              <TableCell align="right">
                ${coin.current_price.toLocaleString()}
              </TableCell>

              <TableCell
                align="right"
                sx={{
                  color:
                    coin.price_change_percentage_24h !== null &&
                    coin.price_change_percentage_24h >= 0
                      ? "success.main"
                      : "error.main",
                  fontWeight: 600,
                }}
              >
                {coin.price_change_percentage_24h !== null
                  ? `${coin.price_change_percentage_24h.toFixed(2)}%`
                  : "-"}
              </TableCell>

              <TableCell align="right">
                ${coin.market_cap.toLocaleString()}
              </TableCell>

              <TableCell align="right">
                ${coin.total_volume.toLocaleString()}
              </TableCell>
              <TableCell>
                <IconButton
                  onClick={() => toggleWatchlist(coin.id)}
                  aria-label={
                    isWatched(coin.id)
                      ? "Remove from watchlist"
                      : "Add to watchlist"
                  }
                >
                  {isWatched(coin.id) ? <StarIcon /> : <StarBorderIcon />}
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default MarketTable;
