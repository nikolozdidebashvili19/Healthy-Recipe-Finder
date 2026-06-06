export default function Navbar({ currentView, onNavigate }) {
  const linkClass = (view) =>
    view === currentView
      ? 'text-[#1B3B36] border-b-2 border-orange-300 font-medium pb-1'
      : 'text-gray-500 hover:text-[#1B3B36] font-medium transition-colors';

  return (
    <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex justify-between items-center">
      <div className="flex items-center cursor-pointer" onClick={() => onNavigate('home')}>
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-400 to-green-600 flex items-center justify-center mr-2">
          <span className="text-white text-xs font-bold">H</span>
        </div>
        <span className="font-bold text-xl tracking-tight">Healthy Recipe Finder</span>
      </div>

      <div className="hidden md:flex space-x-8">
        <a href="#" className={linkClass('home')} onClick={() => onNavigate('home')}>Home</a>
        <a href="#" className={linkClass('about')} onClick={() => onNavigate('about')}>About</a>
        <a href="#" className={linkClass('recipes')} onClick={() => onNavigate('recipes')}>Recipes</a>
      </div>

      <button
        onClick={() => onNavigate('recipes')}
        className="hidden md:block bg-[#1B3B36] text-white px-6 py-2.5 rounded-lg font-medium hover:bg-[#142C28] transition-colors shadow-sm"
      >
        Browse recipes
      </button>

      <button className="md:hidden text-[#1B3B36]">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
    </nav>
  );
}
