// React
import { useCallback, useEffect, useState } from "react";

// Router
import { Link, useParams } from "react-router-dom";

// Icons
import {
  ArrowLeft,
  FolderOpen,
  Globe2,
  PlayCircle,
  Tags,
  UtensilsCrossed,
} from "lucide-react";

// Common components
import Container from "../components/common/Container";
import Loader from "../components/common/Loader";
import EmptyState from "../components/common/EmptyState";
import ErrorState from "../components/common/ErrorState";
import PageShell from "../components/common/PageShell";

// Recipe components
import FavoriteButton from "../components/recipes/FavoriteButton";

// API and constants
import { getMealById } from "../api/mealApi";
import { ROUTES } from "../utils/constants";

// Recipe details page
function RecipeDetailsPage() {
  const { id } = useParams();

  const [recipe, setRecipe] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  // Loads the selected recipe
  const loadRecipe = useCallback(async () => {
    try {
      setIsLoading(true);
      setErrorMessage("");

      const data = await getMealById(id);
      setRecipe(data);
    } catch (error) {
      setErrorMessage(error.message || "Failed to load recipe details.");
    } finally {
      setIsLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadRecipe();
  }, [loadRecipe]);

  return (
    <PageShell>
      <section className="py-10 sm:py-12">
        <Container>
          <div className="mb-8">
            <Link
              to={ROUTES.HOME}
              className="inline-flex items-center gap-2 rounded-2xl border border-stone-300 bg-white px-4 py-3 text-sm font-medium text-stone-700 transition hover:border-stone-400 hover:bg-stone-50"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Recipes
            </Link>
          </div>

          {isLoading ? (
            <Loader message="Loading recipe details..." />
          ) : errorMessage ? (
            <ErrorState
              title="Could not load recipe details"
              description={errorMessage}
              onRetry={loadRecipe}
            />
          ) : !recipe ? (
            <EmptyState
              title="Recipe not found"
              description="The selected recipe could not be loaded."
            />
          ) : (
            <div className="overflow-hidden rounded-[2rem] border border-stone-200 bg-white shadow-sm">
              {/* Top section */}
              <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr]">
                <div className="relative min-h-[320px] bg-stone-100 lg:min-h-full">
                  <FavoriteButton recipe={recipe} />

                  <div className="absolute inset-x-0 bottom-0 z-[1] h-28 bg-gradient-to-t from-black/30 to-transparent" />

                  <img
                    src={recipe.thumbnail}
                    alt={recipe.name}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="p-6 sm:p-8 lg:p-10">
                  <div className="flex flex-wrap gap-2">
                    {recipe.category ? (
                      <span className="inline-flex items-center gap-2 rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700">
                        <FolderOpen className="h-3.5 w-3.5" />
                        {recipe.category}
                      </span>
                    ) : null}

                    {recipe.area ? (
                      <span className="inline-flex items-center gap-2 rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold text-stone-700">
                        <Globe2 className="h-3.5 w-3.5" />
                        {recipe.area}
                      </span>
                    ) : null}
                  </div>

                  <h1 className="mt-5 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
                    {recipe.name}
                  </h1>

                  <p className="mt-4 max-w-xl text-sm leading-7 text-stone-600">
                    Full recipe information including ingredients, instructions,
                    and available source links.
                  </p>

                  {recipe.tags?.length > 0 ? (
                    <div className="mt-5">
                      <div className="mb-2 inline-flex items-center gap-2 text-sm font-semibold text-stone-500">
                        <Tags className="h-4 w-4" />
                        Tags
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {recipe.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-700"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  ) : null}

                  <div className="mt-7 flex flex-wrap gap-3">
                    {recipe.youtubeUrl ? (
                      <a
                        href={recipe.youtubeUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-2xl bg-red-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-red-700"
                      >
                        <PlayCircle className="h-4 w-4" />
                        Watch Video
                      </a>
                    ) : null}

                    {recipe.sourceUrl ? (
                      <a
                        href={recipe.sourceUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-2xl border border-stone-300 bg-white px-5 py-3 text-sm font-medium text-stone-700 transition hover:border-stone-400 hover:bg-stone-50"
                      >
                        <Globe2 className="h-4 w-4" />
                        Source Link
                      </a>
                    ) : null}
                  </div>
                </div>
              </div>

              {/* Bottom section */}
              <div className="grid grid-cols-1 gap-8 border-t border-stone-200 p-6 sm:p-8 lg:grid-cols-[0.9fr_1.1fr] lg:p-10">
                <div>
                  <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight text-stone-900">
                    <UtensilsCrossed className="h-5 w-5 text-orange-600" />
                    Ingredients
                  </h2>

                  <ul className="mt-5 space-y-3">
                    {recipe.ingredients.map((item, index) => (
                      <li
                        key={`${item.ingredient}-${index}`}
                        className="flex items-start justify-between gap-4 rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3"
                      >
                        <span className="font-medium text-stone-800">
                          {item.ingredient}
                        </span>

                        <span className="text-sm text-stone-500">
                          {item.measure || "-"}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-bold tracking-tight text-stone-900">
                    Instructions
                  </h2>

                  <div className="mt-5 rounded-3xl border border-stone-200 bg-stone-50 p-5 sm:p-6">
                    <p className="whitespace-pre-line leading-8 text-stone-700">
                      {recipe.instructions}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </Container>
      </section>
    </PageShell>
  );
}

export default RecipeDetailsPage;