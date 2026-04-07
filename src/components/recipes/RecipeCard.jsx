// Router
import { Link } from "react-router-dom";

// Icons
import { ArrowRight, Globe2, Tag } from "lucide-react";

// Shared values
import { ROUTES } from "../../utils/constants";

// Local components
import FavoriteButton from "./FavoriteButton";

// Recipe preview card
function RecipeCard({ recipe }) {
  const detailsPath = `${ROUTES.RECIPE_DETAILS}/${recipe.id}`;

  return (
    <article className="group relative overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-xl">
      <Link to={detailsPath} className="block h-full">
        {/* Media */}
        <div className="relative aspect-[4/3] overflow-hidden bg-stone-100">
          <FavoriteButton recipe={recipe} />

          <div className="absolute inset-x-0 bottom-0 z-[1] h-24 bg-gradient-to-t from-black/25 to-transparent" />

          <img
            src={recipe.thumbnail}
            alt={recipe.name}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            loading="lazy"
          />
        </div>

        {/* Content */}
        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap gap-2">
            {recipe.category ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700">
                <Tag className="h-3.5 w-3.5" />
                {recipe.category}
              </span>
            ) : null}

            {recipe.area ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold text-stone-700">
                <Globe2 className="h-3.5 w-3.5" />
                {recipe.area}
              </span>
            ) : null}
          </div>

          <h3 className="mt-4 line-clamp-2 text-xl font-bold tracking-tight text-stone-900">
            {recipe.name}
          </h3>

          <p className="mt-2 line-clamp-2 text-sm leading-6 text-stone-600">
            Open the full recipe to view ingredients, cooking steps, and source links.
          </p>

          <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-orange-600">
            View recipe
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </div>
        </div>
      </Link>
    </article>
  );
}

export default RecipeCard;