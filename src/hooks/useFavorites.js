// React hooks
import { useMemo, useSyncExternalStore } from "react";

const STORAGE_KEY = "favorite_recipes";

// Reads the raw favorites snapshot from localStorage
function getFavoritesSnapshot() {
  try {
    return localStorage.getItem(STORAGE_KEY) ?? "[]";
  } catch (error) {
    console.error("Failed to read favorites:", error);
    return "[]";
  }
}

// Fallback snapshot for non-browser environments
function getServerSnapshot() {
  return "[]";
}

// Subscribes to same-tab and cross-tab updates
function subscribe(callback) {
  window.addEventListener("favorites-updated", callback);
  window.addEventListener("storage", callback);

  return () => {
    window.removeEventListener("favorites-updated", callback);
    window.removeEventListener("storage", callback);
  };
}

// Saves the list and notifies subscribers
function writeFavorites(favorites) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    window.dispatchEvent(new Event("favorites-updated"));
  } catch (error) {
    console.error("Failed to save favorites:", error);
  }
}

// Broadcasts UI feedback for the latest favorite action
function emitFavoriteFeedback(type, recipe) {
  window.dispatchEvent(
    new CustomEvent("favorite-feedback", {
      detail: {
        type,
        recipe,
        timestamp: Date.now(),
      },
    })
  );
}

// Shared favorites store
export function useFavorites() {
  const favoritesSnapshot = useSyncExternalStore(
    subscribe,
    getFavoritesSnapshot,
    getServerSnapshot
  );

  const favorites = useMemo(() => {
    try {
      return JSON.parse(favoritesSnapshot);
    } catch (error) {
      console.error("Failed to parse favorites:", error);
      return [];
    }
  }, [favoritesSnapshot]);

  // Adds or removes a recipe from the saved list
  const toggleFavorite = (recipe) => {
    const alreadyExists = favorites.some((item) => item.id === recipe.id);

    const updatedFavorites = alreadyExists
      ? favorites.filter((item) => item.id !== recipe.id)
      : [...favorites, recipe];

    writeFavorites(updatedFavorites);
    emitFavoriteFeedback(alreadyExists ? "removed" : "added", recipe);
  };

  // Checks whether a recipe is already saved
  const isFavorite = (recipeId) => {
    return favorites.some((item) => item.id === recipeId);
  };

  return {
    favorites,
    toggleFavorite,
    isFavorite,
  };
}