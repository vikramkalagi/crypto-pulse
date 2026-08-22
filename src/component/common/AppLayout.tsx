import { AppBar, Box, Button, Toolbar, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { Outlet } from "react-router-dom";

function AppLayout() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "background.default",
      }}
    >
      <AppBar position="static">
        <Toolbar
          sx={{
            display: "flex",
            gap: 1,
          }}
        >
          <Typography
            variant="h6"
            sx={{
              fontWeight: 600,
              mr: 2,
            }}
          >
            CryptoPulse
          </Typography>

          <Button component={RouterLink} to="/" sx={{ color: "inherit" }}>
            Market
          </Button>

          <Button component={RouterLink} to="/coins" sx={{ color: "inherit" }}>
            Explorer
          </Button>

          <Button
            component={RouterLink}
            to="/watchlist"
            sx={{ color: "inherit" }}
          >
            Watchlist
          </Button>

          <Button
            component={RouterLink}
            to="/portfolio"
            sx={{ color: "inherit" }}
          >
            Portfolio
          </Button>
        </Toolbar>
      </AppBar>

      <Box
        component="main"
        sx={{
          maxWidth: 1400,
          mx: "auto",
          p: {
            xs: 2,
            md: 3,
          },
        }}
      >
        <Outlet />
      </Box>
    </Box>
  );
}

export default AppLayout;
