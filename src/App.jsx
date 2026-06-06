import { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './components/HomePage';
import AboutPage from './components/AboutPage';
import RecipesList from './components/RecipesList';
import RecipeDetail from './components/RecipeDetail';

export default function App() {
  const [currentView, setCurrentView] = useState('home');
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  const navigateToDetail = (recipe) => {
    setSelectedRecipe(recipe);
    setCurrentView('detail');
    window.scrollTo(0, 0);
  };

  const navigate = (view, recipe) => {
    setCurrentView(view);
    if (view === 'detail') {
      setSelectedRecipe(recipe);
    } else {
      setSelectedRecipe(null);
    }
    window.scrollTo(0, 0);
  };

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <HomePage onNavigate={(view, recipe) => navigate(view, recipe)} />;
      case 'about':
        return <AboutPage onNavigate={(view) => navigate(view)} />;
      case 'recipes':
        return <RecipesList onSelectRecipe={navigateToDetail} />;
      case 'detail':
        return <RecipeDetail recipe={selectedRecipe} onSelectRecipe={navigateToDetail} />;
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] font-sans text-[#1B3B36]">
      <Navbar currentView={currentView} onNavigate={navigate} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {renderView()}
      </main>

      <Footer />
    </div>
  );
}
