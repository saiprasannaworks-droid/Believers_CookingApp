// Shared constants
import { FALLBACK_RECIPE_IMAGE } from "./constants";

// Returns a valid image path for cards and details pages
export function getValidImage(imageUrl) {
  return imageUrl?.trim() ? imageUrl : FALLBACK_RECIPE_IMAGE;
}

// Builds a clean ingredients list from TheMealDB ingredient fields
export function extractIngredients(meal) {
  if (!meal) return [];

  const ingredients = [];

  for (let index = 1; index <= 20; index += 1) {
    const ingredient = meal[`strIngredient${index}`]?.trim();
    const measure = meal[`strMeasure${index}`]?.trim();

    if (ingredient) {
      ingredients.push({
        ingredient,
        measure: measure || "",
      });
    }
  }

  return ingredients;
}

// Normalizes a full meal response into the app shape
export function normalizeMeal(meal) {
  if (!meal) return null;

  return {
    id: meal.idMeal,
    name: meal.strMeal || "Untitled Recipe",
    category: meal.strCategory || "",
    area: meal.strArea || "",
    instructions: meal.strInstructions || "No instructions available.",
    thumbnail: getValidImage(meal.strMealThumb),
    tags: meal.strTags ? meal.strTags.split(",").map((tag) => tag.trim()) : [],
    youtubeUrl: meal.strYoutube || "",
    sourceUrl: meal.strSource || "",
    ingredients: extractIngredients(meal),
  };
}

// Normalizes a preview meal response returned by filter endpoints
export function normalizeMealPreview(meal) {
  if (!meal) return null;

  return {
    id: meal.idMeal,
    name: meal.strMeal || "Untitled Recipe",
    thumbnail: getValidImage(meal.strMealThumb),
    category: meal.strCategory || "",
    area: meal.strArea || "",
    ingredients: [],
  };
}

// Keeps API list handling safe and predictable
export function safeMealsArray(meals) {
  return Array.isArray(meals) ? meals : [];
}

// Applies client-side keyword matching for combined search/filter behavior
export function matchesSearchText(recipe, searchText) {
  if (!searchText?.trim()) return true;

  const query = searchText.toLowerCase().trim();

  return (
    recipe.name?.toLowerCase().includes(query) ||
    recipe.category?.toLowerCase().includes(query) ||
    recipe.area?.toLowerCase().includes(query) ||
    recipe.ingredients?.some((item) =>
      item.ingredient?.toLowerCase().includes(query)
    )
  );
}