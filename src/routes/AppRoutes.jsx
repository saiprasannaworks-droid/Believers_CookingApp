// Router utilities
import { Route, Routes } from "react-router-dom";

// Layout
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

// Common feedback
import FavoriteToast from "../components/common/FavoriteToast";

// Pages
import HomePage from "../pages/HomePage";
import RecipeDetailsPage from "../pages/RecipeDetailsPage";
import FavoritesPage from "../pages/FavoritesPage";

// Route map for the application
function AppRoutes() {
  return (
    <div className="flex min-h-screen flex-col bg-stone-50 text-stone-900">
      <Navbar />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/recipe/:id" element={<RecipeDetailsPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
        </Routes>
      </main>

      <Footer />
      <FavoriteToast />
    </div>
  );
}

export default AppRoutes;