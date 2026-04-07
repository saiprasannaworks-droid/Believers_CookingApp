// React
import { useEffect, useState } from "react";

// Icons
import { Heart } from "lucide-react";

// Favorites store
import { useFavorites } from "../../hooks/useFavorites";

// Favorite toggle used in cards and details views
function FavoriteButton({ recipe }) {
  const { toggleFavorite, isFavorite } = useFavorites();

  const [isAnimating, setIsAnimating] = useState(false);
  const active = isFavorite(recipe.id);

  // Resets the microinteraction class after each animation cycle
  useEffect(() => {
    if (!isAnimating) return;

    const timer = window.setTimeout(() => {
      setIsAnimating(false);
    }, 520);

    return () => {
      window.clearTimeout(timer);
    };
  }, [isAnimating]);

  const handleClick = (event) => {
    event.preventDefault();
    event.stopPropagation();

    setIsAnimating(false);

    // Forces the animation to restart on repeated clicks
    window.requestAnimationFrame(() => {
      setIsAnimating(true);
      toggleFavorite(recipe);
    });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={active ? "Remove from favorites" : "Add to favorites"}
      aria-pressed={active}
      className={[
        "favorite-button absolute right-4 top-4 z-10 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border shadow-lg backdrop-blur-sm transition duration-300",
        active
          ? "border-red-600 bg-red-600 text-white hover:bg-red-700"
          : "border-white/70 bg-white/90 text-stone-700 hover:scale-105 hover:bg-white",
        isAnimating ? "favorite-button--animate" : "",
      ].join(" ")}
    >
      <span className="pointer-events-none relative inline-flex items-center justify-center">
        <span
          className={[
            "favorite-button__burst absolute inset-0 rounded-full",
            isAnimating ? "favorite-button__burst--active" : "",
          ].join(" ")}
        />

        <Heart
          className={[
            "h-5 w-5 transition duration-300",
            active ? "fill-white scale-100" : "fill-none scale-100",
            isAnimating ? "favorite-button__icon--animate" : "",
          ].join(" ")}
        />
      </span>
    </button>
  );
}

export default FavoriteButton;