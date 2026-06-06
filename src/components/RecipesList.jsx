import { useState } from 'react';
import { SearchIcon, ChevronDownIcon } from './icons';
import RecipeCard from './RecipeCard';
import recipesData from '../data/recipes';

export default function RecipesList({ onSelectRecipe }) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredRecipes = recipesData.filter(recipe =>
    recipe.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    recipe.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col items-center">
      <div className="text-center max-w-2xl mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
          Explore our simple, healthy recipes
        </h1>
        <p className="text-lg text-gray-600 leading-relaxed">
          Discover eight quick, whole-food dishes that fit real-life schedules and taste amazing. Use the search bar to find a recipe by name or ingredient, or simply scroll the list and let something delicious catch your eye.
        </p>
      </div>

      <div className="w-full flex flex-col md:flex-row justify-between items-center mb-8 space-y-4 md:space-y-0">
        <div className="flex space-x-4 w-full md:w-auto">
          <div className="relative group w-1/2 md:w-auto">
            <button className="w-full flex items-center justify-between bg-white border border-gray-200 px-4 py-2.5 rounded-lg text-sm font-medium hover:border-gray-300 shadow-sm transition-all focus:ring-2 focus:ring-[#1B3B36]">
              Max Prep Time <ChevronDownIcon />
            </button>
            <div className="absolute top-full left-0 mt-2 w-48 bg-white border border-gray-100 rounded-lg shadow-lg py-2 hidden group-hover:block z-10">
              <label className="flex items-center px-4 py-2 hover:bg-gray-50 cursor-pointer text-sm"><input type="radio" name="prep" className="mr-2 text-[#1B3B36] focus:ring-[#1B3B36]" /> 5 minutes</label>
              <label className="flex items-center px-4 py-2 hover:bg-gray-50 cursor-pointer text-sm"><input type="radio" name="prep" className="mr-2 text-[#1B3B36] focus:ring-[#1B3B36]" /> 10 minutes</label>
              <label className="flex items-center px-4 py-2 hover:bg-gray-50 cursor-pointer text-sm"><input type="radio" name="prep" className="mr-2 text-[#1B3B36] focus:ring-[#1B3B36]" /> 15 minutes</label>
            </div>
          </div>

          <div className="relative group w-1/2 md:w-auto">
            <button className="w-full flex items-center justify-between bg-white border border-gray-200 px-4 py-2.5 rounded-lg text-sm font-medium hover:border-gray-300 shadow-sm transition-all focus:ring-2 focus:ring-[#1B3B36]">
              Max Cook Time <ChevronDownIcon />
            </button>
          </div>
        </div>

        <div className="relative w-full md:w-80">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <SearchIcon />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2.5 border border-gray-200 rounded-lg leading-5 bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#1B3B36] focus:border-[#1B3B36] sm:text-sm shadow-sm transition-all"
            placeholder="Search by name or ingredient..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
        {filteredRecipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} onSelectRecipe={onSelectRecipe} />
        ))}
      </div>
    </div>
  );
}
