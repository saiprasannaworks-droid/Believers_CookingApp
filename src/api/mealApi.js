// HTTP client
import axios from "axios";

// Shared constants
import { API_BASE_URL, DEFAULT_ERROR_MESSAGE } from "../utils/constants";

// Data transformers
import {
  normalizeMeal,
  normalizeMealPreview,
  safeMealsArray,
} from "../utils/helpers";

// Axios instance for all meal requests
const mealApiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

// In-memory cache for meal detail lookups
const mealDetailsCache = new Map();

// Shared request wrapper
async function makeRequest(endpoint, errorMessage = DEFAULT_ERROR_MESSAGE) {
  try {
    const response = await mealApiClient.get(endpoint);
    return response.data;
  } catch (error) {
    console.error("Meal API request failed:", error);
    throw new Error(errorMessage);
  }
}

// Searches meals by name
export async function searchMealsByName(searchText = "") {
  const query = searchText.trim();
  const endpoint = `/search.php?s=${encodeURIComponent(query)}`;

  const data = await makeRequest(
    endpoint,
    "Unable to search recipes right now."
  );

  const meals = safeMealsArray(data.meals).map(normalizeMeal);

  meals.forEach((meal) => {
    mealDetailsCache.set(meal.id, meal);
  });

  return meals;
}

// Returns one meal by id
export async function getMealById(mealId) {
  const normalizedId = String(mealId);

  if (mealDetailsCache.has(normalizedId)) {
    return mealDetailsCache.get(normalizedId);
  }

  const data = await makeRequest(
    `/lookup.php?i=${encodeURIComponent(normalizedId)}`,
    "Unable to load recipe details."
  );

  const meals = safeMealsArray(data.meals);
  const normalizedMeal = meals.length ? normalizeMeal(meals[0]) : null;

  if (normalizedMeal) {
    mealDetailsCache.set(normalizedMeal.id, normalizedMeal);
  }

  return normalizedMeal;
}

// Returns multiple meals by id and reuses cache where possible
export async function getMealsByIds(mealIds = []) {
  const uniqueIds = [...new Set(mealIds.map((id) => String(id)).filter(Boolean))];

  const uncachedIds = uniqueIds.filter((id) => !mealDetailsCache.has(id));

  if (uncachedIds.length) {
    const fetchedMeals = await Promise.all(
      uncachedIds.map(async (id) => {
        try {
          return await getMealById(id);
        } catch (error) {
          console.error(`Failed to fetch meal ${id}:`, error);
          return null;
        }
      })
    );

    fetchedMeals.filter(Boolean).forEach((meal) => {
      mealDetailsCache.set(meal.id, meal);
    });
  }

  return uniqueIds
    .map((id) => mealDetailsCache.get(id))
    .filter(Boolean);
}

// Returns available categories
export async function getMealCategories() {
  const data = await makeRequest(
    "/list.php?c=list",
    "Unable to load recipe categories."
  );

  return safeMealsArray(data.meals)
    .map((item) => item.strCategory)
    .filter(Boolean);
}

// Returns available areas
export async function getMealAreas() {
  const data = await makeRequest(
    "/list.php?a=list",
    "Unable to load meal regions."
  );

  return safeMealsArray(data.meals)
    .map((item) => item.strArea)
    .filter(Boolean);
}

// Returns available ingredients
export async function getMealIngredients() {
  const data = await makeRequest(
    "/list.php?i=list",
    "Unable to load ingredients."
  );

  return safeMealsArray(data.meals)
    .map((item) => item.strIngredient)
    .filter(Boolean)
    .sort((first, second) => first.localeCompare(second));
}

// Filters meals by category
export async function filterMealsByCategory(category) {
  if (!category?.trim()) return [];

  const data = await makeRequest(
    `/filter.php?c=${encodeURIComponent(category)}`,
    "Unable to filter recipes by category."
  );

  return safeMealsArray(data.meals).map(normalizeMealPreview);
}

// Filters meals by area
export async function filterMealsByArea(area) {
  if (!area?.trim()) return [];

  const data = await makeRequest(
    `/filter.php?a=${encodeURIComponent(area)}`,
    "Unable to filter recipes by area."
  );

  return safeMealsArray(data.meals).map(normalizeMealPreview);
}

// Filters meals by ingredient
export async function filterMealsByIngredient(ingredient) {
  if (!ingredient?.trim()) return [];

  const data = await makeRequest(
    `/filter.php?i=${encodeURIComponent(ingredient)}`,
    "Unable to filter recipes by ingredient."
  );

  return safeMealsArray(data.meals).map(normalizeMealPreview);
}