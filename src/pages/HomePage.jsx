// React
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

// Common components
import Container from "../components/common/Container";
import EmptyState from "../components/common/EmptyState";
import ErrorState from "../components/common/ErrorState";
import PageShell from "../components/common/PageShell";
import RecipeGridSkeleton from "../components/common/RecipeGridSkeleton";

// Recipe components
import RecipeGrid from "../components/recipes/RecipeGrid";
import SearchBar from "../components/recipes/SearchBar";
import FilterPanel from "../components/recipes/FilterPanel";
import ActiveFilters from "../components/recipes/ActiveFilters";
import Pagination from "../components/recipes/Pagination";

// API
import {
  filterMealsByArea,
  filterMealsByCategory,
  filterMealsByIngredient,
  getMealAreas,
  getMealCategories,
  getMealIngredients,
  getMealsByIds,
  searchMealsByName,
} from "../api/mealApi";

// Helpers and hooks
import { matchesSearchText } from "../utils/helpers";
import { APP_NAME, UI_CONFIG } from "../utils/constants";
import useDebounce from "../hooks/useDebounce";
import useResponsivePageSize from "../hooks/useResponsivePageSize";

// Home page
function HomePage() {
  const [recipes, setRecipes] = useState([]);
  const [categoryOptions, setCategoryOptions] = useState([]);
  const [areaOptions, setAreaOptions] = useState([]);
  const [ingredientOptions, setIngredientOptions] = useState([]);

  const [searchText, setSearchText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedArea, setSelectedArea] = useState("");
  const [selectedIngredient, setSelectedIngredient] = useState("");

  const [currentPage, setCurrentPage] = useState(1);

  const [isLoading, setIsLoading] = useState(true);
  const [isOptionsLoading, setIsOptionsLoading] = useState(true);
  const [isRefiningResults, setIsRefiningResults] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const debouncedSearchText = useDebounce(searchText, 400);
  const pageSize = useResponsivePageSize();
  const resultsRef = useRef(null);

  // Adds contextual labels to preview cards from filter endpoints
  const withContextLabels = useCallback(
    (mealPreviews) => {
      return mealPreviews.map((meal) => ({
        ...meal,
        category: meal.category || selectedCategory || "",
        area: meal.area || selectedArea || "",
        ingredients: meal.ingredients || [],
      }));
    },
    [selectedArea, selectedCategory]
  );

  // Loads filter dropdown values
  const loadFilterOptions = useCallback(async () => {
    try {
      setIsOptionsLoading(true);

      const [categories, areas, ingredients] = await Promise.all([
        getMealCategories(),
        getMealAreas(),
        getMealIngredients(),
      ]);

      setCategoryOptions(categories);
      setAreaOptions(areas);
      setIngredientOptions(
        ingredients.slice(0, UI_CONFIG.MAX_INGREDIENT_OPTIONS)
      );
    } catch (error) {
      console.error("Failed to load filter options:", error);
    } finally {
      setIsOptionsLoading(false);
    }
  }, []);

  // Loads the base recipe dataset for the current state
  const loadRecipes = useCallback(async () => {
    try {
      setIsLoading(true);
      setErrorMessage("");
      setIsRefiningResults(false);

      let baseRecipes = [];
      const hasSearch = debouncedSearchText.trim().length > 0;
      const activeStructuredFilterCount = [
        selectedIngredient,
        selectedCategory,
        selectedArea,
      ].filter(Boolean).length;

      if (selectedIngredient) {
        const previewMeals = await filterMealsByIngredient(selectedIngredient);
        const previewRecipes = withContextLabels(previewMeals);

        setRecipes(previewRecipes);
        setIsLoading(false);

        const needsHydration = activeStructuredFilterCount > 1 || hasSearch;

        if (needsHydration) {
          setIsRefiningResults(true);
          const detailedMeals = await getMealsByIds(
            previewRecipes.map((meal) => meal.id)
          );
          setRecipes(detailedMeals);
          setIsRefiningResults(false);
        }

        return;
      }

      if (selectedCategory) {
        const previewMeals = await filterMealsByCategory(selectedCategory);
        const previewRecipes = withContextLabels(previewMeals);

        setRecipes(previewRecipes);
        setIsLoading(false);

        const needsHydration = activeStructuredFilterCount > 1 || hasSearch;

        if (needsHydration) {
          setIsRefiningResults(true);
          const detailedMeals = await getMealsByIds(
            previewRecipes.map((meal) => meal.id)
          );
          setRecipes(detailedMeals);
          setIsRefiningResults(false);
        }

        return;
      }

      if (selectedArea) {
        const previewMeals = await filterMealsByArea(selectedArea);
        const previewRecipes = withContextLabels(previewMeals);

        setRecipes(previewRecipes);
        setIsLoading(false);

        const needsHydration = activeStructuredFilterCount > 1 || hasSearch;

        if (needsHydration) {
          setIsRefiningResults(true);
          const detailedMeals = await getMealsByIds(
            previewRecipes.map((meal) => meal.id)
          );
          setRecipes(detailedMeals);
          setIsRefiningResults(false);
        }

        return;
      }

      if (hasSearch) {
        baseRecipes = await searchMealsByName(debouncedSearchText);
      } else {
        baseRecipes = await searchMealsByName(UI_CONFIG.INITIAL_SEARCH_TERM);
      }

      setRecipes(baseRecipes);
    } catch (error) {
      setErrorMessage(error.message || "Failed to load recipes.");
      setRecipes([]);
    } finally {
      setIsLoading(false);
      setIsRefiningResults(false);
    }
  }, [
    debouncedSearchText,
    selectedIngredient,
    selectedCategory,
    selectedArea,
    withContextLabels,
  ]);

  useEffect(() => {
    loadFilterOptions();
  }, [loadFilterOptions]);

  useEffect(() => {
    loadRecipes();
  }, [loadRecipes]);

  // Resets pagination when filters or search state changes
  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearchText, selectedCategory, selectedArea, selectedIngredient, pageSize]);

  // Applies combined client-side filtering to the visible list
  const visibleRecipes = useMemo(() => {
    return recipes.filter((recipe) => {
      const matchesCategory = selectedCategory
        ? recipe.category === selectedCategory
        : true;

      const matchesArea = selectedArea ? recipe.area === selectedArea : true;

      const matchesIngredient = selectedIngredient
        ? recipe.ingredients?.length > 0
          ? recipe.ingredients.some(
              (item) =>
                item.ingredient.toLowerCase() === selectedIngredient.toLowerCase()
            )
          : true
        : true;

      const matchesSearch = debouncedSearchText.trim()
        ? matchesSearchText(recipe, debouncedSearchText)
        : true;

      return (
        matchesCategory && matchesArea && matchesIngredient && matchesSearch
      );
    });
  }, [
    recipes,
    debouncedSearchText,
    selectedArea,
    selectedCategory,
    selectedIngredient,
  ]);

  const totalPages = Math.max(1, Math.ceil(visibleRecipes.length / pageSize));

  const safeCurrentPage = Math.min(currentPage, totalPages);

  const paginatedRecipes = useMemo(() => {
    const startIndex = (safeCurrentPage - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    return visibleRecipes.slice(startIndex, endIndex);
  }, [visibleRecipes, safeCurrentPage, pageSize]);

  const hasActiveFilters =
    searchText || selectedCategory || selectedArea || selectedIngredient;

  const handleSearchChange = (event) => {
    setSearchText(event.target.value);
  };

  const handleClearSearch = () => {
    setSearchText("");
  };

  const handleCategoryChange = (event) => {
    setSelectedCategory(event.target.value);
  };

  const handleAreaChange = (event) => {
    setSelectedArea(event.target.value);
  };

  const handleIngredientChange = (event) => {
    setSelectedIngredient(event.target.value);
  };

  const handleClearCategory = () => {
    setSelectedCategory("");
  };

  const handleClearArea = () => {
    setSelectedArea("");
  };

  const handleClearIngredient = () => {
    setSelectedIngredient("");
  };

  const handleResetFilters = () => {
    setSearchText("");
    setSelectedCategory("");
    setSelectedArea("");
    setSelectedIngredient("");
  };

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages || page === safeCurrentPage) {
      return;
    }

    setCurrentPage(page);

    if (resultsRef.current) {
      resultsRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <PageShell>
      <section className="py-10 sm:py-12">
        <Container>
          {/* Hero */}
          <div className="overflow-hidden rounded-[2rem] border border-orange-200/60 bg-gradient-to-br from-orange-500 via-amber-500 to-yellow-500 px-6 py-10 text-white shadow-xl sm:px-8 sm:py-12 lg:px-10 lg:py-14">
            <div className="max-w-4xl">
              <p className="inline-flex rounded-full bg-white/15 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-orange-50 ring-1 ring-white/20">
                Believers Cooking
              </p>

              <h1 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl xl:text-6xl">
                Discover recipes that feel easy to explore and simple to cook
              </h1>

              <p className="mt-5 max-w-2xl text-sm leading-7 text-orange-50 sm:text-base">
                Browse meals, search quickly, apply smart filters, and open full
                recipe details with a clean and focused experience.
              </p>
            </div>
          </div>

          {/* Search */}
          <div className="mt-8">
            <SearchBar
              value={searchText}
              onChange={handleSearchChange}
              onClear={handleClearSearch}
            />
          </div>

          {/* Filters */}
          <div className="mt-6">
            <FilterPanel
              categoryValue={selectedCategory}
              areaValue={selectedArea}
              ingredientValue={selectedIngredient}
              categoryOptions={categoryOptions}
              areaOptions={areaOptions}
              ingredientOptions={ingredientOptions}
              onCategoryChange={handleCategoryChange}
              onAreaChange={handleAreaChange}
              onIngredientChange={handleIngredientChange}
              onResetFilters={handleResetFilters}
            />
          </div>

          {/* Active filters */}
          <ActiveFilters
            searchText={searchText}
            selectedCategory={selectedCategory}
            selectedArea={selectedArea}
            selectedIngredient={selectedIngredient}
            onClearSearch={handleClearSearch}
            onClearCategory={handleClearCategory}
            onClearArea={handleClearArea}
            onClearIngredient={handleClearIngredient}
            onClearAll={handleResetFilters}
          />

          {/* Results header */}
          <div
            ref={resultsRef}
            className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
          >
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
                Recipe Results
              </h2>
              <p className="mt-2 text-sm text-stone-600">
                {hasActiveFilters
                  ? "Results updated using your current search and filters."
                  : `Showing the default recipe selection for ${APP_NAME}.`}
              </p>
            </div>

            {!isLoading && !errorMessage ? (
              <div className="rounded-2xl bg-white px-4 py-3 text-right shadow-sm ring-1 ring-stone-200">
                <div className="text-sm font-semibold text-stone-700">
                  {visibleRecipes.length} recipe
                  {visibleRecipes.length !== 1 ? "s" : ""} found
                </div>

                <div className="mt-1 text-xs text-stone-500">
                  Showing {paginatedRecipes.length} on this page
                </div>

                {isRefiningResults ? (
                  <div className="mt-1 text-xs font-medium text-orange-600">
                    Refining results...
                  </div>
                ) : null}
              </div>
            ) : null}
          </div>

          {/* States */}
          <div className="mt-8">
            {isLoading || isOptionsLoading ? (
              <RecipeGridSkeleton count={pageSize} />
            ) : errorMessage ? (
              <ErrorState
                title="Could not load recipe list"
                description={errorMessage}
                onRetry={loadRecipes}
              />
            ) : visibleRecipes.length === 0 ? (
              <EmptyState
                title="No matching recipes found"
                description="Try another keyword, remove one filter, or clear the current filter set."
              />
            ) : (
              <>
                <RecipeGrid recipes={paginatedRecipes} />

                <Pagination
                  currentPage={safeCurrentPage}
                  totalPages={totalPages}
                  onPageChange={handlePageChange}
                />
              </>
            )}
          </div>
        </Container>
      </section>
    </PageShell>
  );
}

export default HomePage;