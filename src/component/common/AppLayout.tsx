import {
  AppBar,
  Box,
  Button,
  Toolbar,
  Typography,
} from "@mui/material";
import {
  Link as RouterLink,
  Outlet,
  useLocation,
} from "react-router-dom";

const navigation = [
  {
    label: "Market",
    path: "/",
  },
  {
    label: "Explorer",
    path: "/coins",
  },
  {
    label: "Watchlist",
    path: "/watchlist",
  },
  {
    label: "Portfolio",
    path: "/portfolio",
  },
];

function AppLayout() {
  const location = useLocation();

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "background.default",
      }}
    >
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          backgroundColor: "background.paper",
          color: "text.primary",
          borderBottom: "1px solid",
          borderColor: "divider",
        }}
      >
        <Toolbar
          sx={{
            maxWidth: 1400,
            width: "100%",
            mx: "auto",
            px: {
              xs: 2,
              md: 3,
            },
            minHeight: {
              xs: 64,
              md: 72,
            },
          }}
        >
          {/* Logo */}
          <Typography
            component={RouterLink}
            to="/"
            sx={{
              fontSize: {
                xs: "1.1rem",
                md: "1.25rem",
              },
              fontWeight: 700,
              color: "primary.main",
              textDecoration: "none",
              mr: {
                xs: 2,
                md: 5,
              },
            }}
          >
            CryptoPulse
          </Typography>

          {/* Navigation */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: {
                xs: 0.5,
                md: 1,
              },
              overflowX: "auto",
            }}
          >
            {navigation.map((item) => {
              const isActive =
                item.path === "/"
                  ? location.pathname === "/"
                  : location.pathname.startsWith(
                      item.path,
                    );

              return (
                <Button
                  key={item.path}
                  component={RouterLink}
                  to={item.path}
                  sx={{
                    minWidth: "auto",
                    px: {
                      xs: 1,
                      md: 1.5,
                    },
                    py: 1,
                    color: isActive
                      ? "primary.main"
                      : "text.secondary",
                    fontWeight: isActive
                      ? 600
                      : 500,
                    borderRadius: 1.5,
                    "&:hover": {
                      backgroundColor: "action.hover",
                      color: "primary.main",
                    },
                  }}
                >
                  {item.label}
                </Button>
              );
            })}
          </Box>
        </Toolbar>
      </AppBar>

      {/* Page content */}
      <Box
        component="main"
        sx={{
          maxWidth: 1400,
          mx: "auto",
          px: {
            xs: 2,
            sm: 3,
            md: 4,
          },
          py: {
            xs: 3,
            md: 4,
          },
        }}
      >
        <Outlet />
      </Box>
    </Box>
  );
}

export default AppLayout;