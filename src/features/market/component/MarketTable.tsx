import {
  Avatar,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import {
  Link as RouterLink,
} from "react-router-dom";
import StarIcon from "@mui/icons-material/Star";
import StarBorderIcon from "@mui/icons-material/StarBorder";

import { useWatchlist } from "../../watchlist/hooks/useWatchlist";

interface Coin {
  id: string;
  name: string;
  symbol: string;
  image: string;
  current_price: number;
  market_cap: number;
  market_cap_rank: number;
  price_change_percentage_24h: number | null;
}

interface MarketTableProps {
  coins: Coin[];
}

function MarketTable({
  coins,
}: MarketTableProps) {
  const {
    isWatched,
    toggleWatchlist,
  } = useWatchlist();

  return (
    <TableContainer
      component={Paper}
      sx={{
        overflowX: "auto",
      }}
    >
      <Table
        sx={{
          minWidth: 700,
        }}
      >
        <TableHead>
          <TableRow>
            <TableCell>Rank</TableCell>

            <TableCell>Cryptocurrency</TableCell>

            <TableCell align="right">
              Price
            </TableCell>

            <TableCell align="right">
              24h Change
            </TableCell>

            <TableCell align="right">
              Market Cap
            </TableCell>

            <TableCell align="center">
              Watchlist
            </TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {coins.map((coin) => {
            const change =
              coin.price_change_percentage_24h;

            const watched = isWatched(coin.id);

            return (
              <TableRow
                key={coin.id}
                hover
                sx={{
                  "&:last-child td, &:last-child th": {
                    border: 0,
                  },
                  transition:
                    "background-color 0.15s ease",
                }}
              >
                {/* Rank */}
                <TableCell>
                  <Typography
                    variant="body2"
                    sx={{
                      fontWeight: 600,
                      color: "text.secondary",
                    }}
                  >
                    #{coin.market_cap_rank}
                  </Typography>
                </TableCell>

                {/* Coin */}
                <TableCell>
                  <Typography
                    component={RouterLink}
                    to={`/coins/${coin.id}`}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1.5,
                      color: "text.primary",
                      textDecoration: "none",
                      fontWeight: 600,
                      "&:hover": {
                        color: "primary.main",
                      },
                    }}
                  >
                    <Avatar
                      src={coin.image}
                      alt={coin.name}
                      sx={{
                        width: 32,
                        height: 32,
                      }}
                    />

                    <span>
                      {coin.name}
                    </span>

                    <Typography
                      component="span"
                      variant="body2"
                      sx={{
                        color: "text.secondary",
                        textTransform:
                          "uppercase",
                      }}
                    >
                      {coin.symbol}
                    </Typography>
                  </Typography>
                </TableCell>

                {/* Price */}
                <TableCell align="right">
                  <Typography
                    sx={{
                      fontWeight: 600,
                    }}
                  >
                    $
                    {coin.current_price.toLocaleString(
                      undefined,
                      {
                        maximumFractionDigits: 2,
                      },
                    )}
                  </Typography>
                </TableCell>

                {/* 24h Change */}
                <TableCell align="right">
                  <Typography
                    sx={{
                      fontWeight: 600,
                      color:
                        change !== null &&
                        change >= 0
                          ? "success.main"
                          : "error.main",
                    }}
                  >
                    {change !== null
                      ? `${
                          change >= 0
                            ? "+"
                            : ""
                        }${change.toFixed(2)}%`
                      : "-"}
                  </Typography>
                </TableCell>

                {/* Market Cap */}
                <TableCell align="right">
                  <Typography
                    sx={{
                      color: "text.secondary",
                    }}
                  >
                    $
                    {coin.market_cap.toLocaleString(
                      undefined,
                      {
                        maximumFractionDigits: 0,
                      },
                    )}
                  </Typography>
                </TableCell>

                {/* Watchlist */}
                <TableCell align="center">
                  <IconButton
                    size="small"
                    onClick={() =>
                      toggleWatchlist(coin.id)
                    }
                    aria-label={
                      watched
                        ? "Remove from watchlist"
                        : "Add to watchlist"
                    }
                    sx={{
                      color: watched
                        ? "primary.main"
                        : "text.secondary",
                      "&:hover": {
                        color: "primary.main",
                      },
                    }}
                  >
                    {watched ? (
                      <StarIcon />
                    ) : (
                      <StarBorderIcon />
                    )}
                  </IconButton>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default MarketTable;