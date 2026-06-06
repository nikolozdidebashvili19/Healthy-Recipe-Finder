import { UserIcon, ClockIcon, FireIcon } from './icons';

export default function RecipeCard({ recipe, onSelectRecipe }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow flex flex-col">
      <div className="h-48 overflow-hidden relative">
        <img src={recipe.image} alt={recipe.title} className="w-full h-full object-cover" />
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="font-bold text-xl mb-2 line-clamp-1">{recipe.title}</h3>
        <p className="text-gray-600 text-sm mb-6 line-clamp-2 flex-grow">{recipe.description}</p>

        <div className="flex items-center text-sm text-gray-500 mb-6 space-x-4 font-medium">
          <span className="flex items-center"><UserIcon /> Servings: {recipe.servings}</span>
          <span className="flex items-center"><ClockIcon /> Prep: {recipe.prepTime} mins</span>
        </div>
        <div className="flex items-center text-sm text-gray-500 mb-6 font-medium">
          <span className="flex items-center"><FireIcon /> Cook: {recipe.cookTime} mins</span>
        </div>

        <button
          onClick={() => onSelectRecipe(recipe)}
          className="w-full bg-[#1B3B36] text-white py-3 rounded-xl font-medium hover:bg-[#142C28] transition-colors mt-auto"
        >
          View Recipe
        </button>
      </div>
    </div>
  );
}
