// Common components
import Container from "../components/common/Container";
import EmptyState from "../components/common/EmptyState";
import PageShell from "../components/common/PageShell";

// Recipe components
import RecipeGrid from "../components/recipes/RecipeGrid";

// Favorites store
import { useFavorites } from "../hooks/useFavorites";

// Shared values
import { APP_NAME } from "../utils/constants";

// Favorites page
function FavoritesPage() {
  const { favorites } = useFavorites();

  return (
    <PageShell>
      <section className="py-10 sm:py-12">
        <Container>
          <div className="overflow-hidden rounded-[2rem] border border-stone-200 bg-white p-6 shadow-sm sm:p-8 lg:p-10">
            <div className="max-w-3xl">
              <p className="inline-flex rounded-full bg-orange-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-orange-700">
                Saved recipes
              </p>

              <h1 className="mt-4 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
                Your Favorite Recipes
              </h1>

              <p className="mt-3 text-sm leading-7 text-stone-600 sm:text-base">
                Recipes saved in {APP_NAME} are stored locally so they remain
                available when you come back.
              </p>
            </div>
          </div>

          <div className="mt-8">
            {favorites.length === 0 ? (
              <EmptyState
                title="No favorites yet"
                description="Browse recipes and save the ones you want to revisit later."
              />
            ) : (
              <RecipeGrid recipes={favorites} />
            )}
          </div>
        </Container>
      </section>
    </PageShell>
  );
}

export default FavoritesPage;