import { BrowserRouter, Route, Routes } from "react-router-dom";
import AppLayout from "../component/common/AppLayout";
import MarketOverviewPage from "../features/market/page/MarketOverviewPage";
import CoinExplorerPage from "../features/coins/pages/CoinExplorerPage";
import CoinDetailsPage from "../features/coins/pages/CoinDetailsPage";
import WatchlistPage from "../features/watchlist/pages/WatchlistPage";
import PortfolioPage from "../features/portfolio/pages/PortfolioPage";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<MarketOverviewPage />} />
          <Route path="/coins" element={<CoinExplorerPage />} />
          <Route path="/coins/:coinId" element={<CoinDetailsPage />} />
          <Route path="/watchlist" element={<WatchlistPage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
