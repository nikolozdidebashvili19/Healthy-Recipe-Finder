import { UserIcon, ClockIcon, FireIcon } from './icons';
import RecipeCard from './RecipeCard';
import recipesData from '../data/recipes';

export default function RecipeDetail({ recipe, onSelectRecipe }) {
  if (!recipe) return null;

  return (
    <div className="w-full">
      <div className="text-sm text-gray-500 mb-6">
        <span className="cursor-pointer hover:text-[#1B3B36]" onClick={() => onSelectRecipe(null)}>Recipes</span>
        <span className="mx-2">/</span>
        <span className="text-[#1B3B36] font-medium">{recipe.title}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        <div className="rounded-3xl overflow-hidden shadow-sm h-[400px] lg:h-auto">
          <img src={recipe.image} alt={recipe.title} className="w-full h-full object-cover" />
        </div>

        <div className="flex flex-col justify-center">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">{recipe.title}</h1>
          <p className="text-lg text-gray-600 mb-8">{recipe.description}</p>

          <div className="flex flex-wrap items-center text-sm text-[#1B3B36] font-bold bg-[#F4F6F5] p-4 rounded-xl inline-flex w-fit space-x-6 mb-10">
            <span className="flex items-center"><UserIcon /> Servings: {recipe.servings}</span>
            <span className="flex items-center"><ClockIcon /> Prep: {recipe.prepTime} mins</span>
            <span className="flex items-center"><FireIcon /> Cook: {recipe.cookTime} mins</span>
          </div>

          <div className="mb-8">
            <h3 className="text-2xl font-bold mb-4">Ingredients:</h3>
            <ul className="space-y-3">
              {(recipe.ingredients || []).map((ing, idx) => (
                <li key={idx} className="flex items-start">
                  <svg className="w-5 h-5 text-[#1B3B36] mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-700">{ing}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-2xl font-bold mb-4">Instructions:</h3>
            <ol className="space-y-4">
              {(recipe.instructions || []).map((inst, idx) => (
                <li key={idx} className="flex">
                  <span className="font-bold text-[#1B3B36] mr-4">{idx + 1}.</span>
                  <span className="text-gray-700">{inst}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      <div className="mt-20">
        <h2 className="text-3xl font-bold mb-8">More recipes</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {recipesData.slice(1, 4).map((relatedRecipe) => (
            <RecipeCard key={relatedRecipe.id} recipe={relatedRecipe} onSelectRecipe={onSelectRecipe} />
          ))}
        </div>
      </div>
    </div>
  );
}
