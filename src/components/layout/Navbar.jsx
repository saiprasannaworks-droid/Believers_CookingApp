// Router utilities
import { Link, NavLink } from "react-router-dom";

// Icons
import { Heart, Sparkles, UtensilsCrossed } from "lucide-react";

// Shared values
import { APP_NAME, ROUTES } from "../../utils/constants";

// Favorites store
import { useFavorites } from "../../hooks/useFavorites";

// Top navigation
function Navbar() {
  const { favorites } = useFavorites();

  const getNavLinkClass = ({ isActive }) =>
    [
      "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition",
      isActive
        ? "bg-orange-600 text-white shadow-sm"
        : "text-stone-600 hover:bg-white hover:text-stone-900",
    ].join(" ");

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/80 bg-stone-50/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link
          to={ROUTES.HOME}
          className="group inline-flex items-center gap-3 rounded-full bg-white px-4 py-2 shadow-sm ring-1 ring-stone-200 transition hover:shadow-md"
        >
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-amber-500 text-white">
            <UtensilsCrossed className="h-5 w-5" />
          </span>

          <span className="leading-tight">
            <span className="block text-sm font-semibold tracking-wide text-stone-500">
              Recipe App
            </span>
            <span className="block text-lg font-bold tracking-tight text-stone-900">
              {APP_NAME}
            </span>
          </span>
        </Link>

        <nav className="flex items-center gap-2">
          <NavLink to={ROUTES.HOME} className={getNavLinkClass}>
            <Sparkles className="h-4 w-4" />
            Explore
          </NavLink>

          <NavLink to={ROUTES.FAVORITES} className={getNavLinkClass}>
            <span className="relative inline-flex items-center gap-2">
              <Heart className="h-4 w-4" />
              Favorites

              {favorites.length > 0 ? (
                <span className="favorites-badge inline-flex min-w-[1.4rem] items-center justify-center rounded-full bg-white px-1.5 py-0.5 text-[11px] font-bold text-orange-600 shadow-sm">
                  {favorites.length}
                </span>
              ) : null}
            </span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;