import img1 from './img/img.png'
import img2 from "./img/img2.png";

export default function HomePage({ onNavigate }) {
  return (
    <div className="flex flex-col items-center">
      <div className="text-center max-w-2xl mb-20">
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
          Healthy meals, zero fuss
        </h1>
        <p className="text-lg md:text-xl text-gray-600 leading-relaxed mb-10">
          Discover eight quick, whole-food recipes that you can cook tonight
          —no processed junk, no guesswork.
        </p>
        <button
          onClick={() => onNavigate('recipes')}
          className="bg-[#1B3B36] text-white px-8 py-3.5 rounded-xl font-medium hover:bg-[#142C28] transition-colors shadow-sm text-lg"
        >
          Start exploring
        </button>
      </div>

      <img src={img1} alt="Healthy cooking" className="w-full rounded-2xl shadow-sm mb-20" />

      <div className="w-full mb-20">
        <h2 className="text-3xl font-bold text-center mb-12">What you&apos;ll get</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: 'Whole-food recipes', text: 'Each dish uses everyday, unprocessed ingredients.' },
            { title: 'Minimum fuss', text: 'All recipes are designed to make eating healthy quick and easy.' },
            { title: 'Search in seconds', text: 'Filter by name or ingredient and jump straight to the recipe you need.' },
          ].map((item, i) => (
            <div key={i} className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
              <h3 className="font-bold text-xl mb-3">{item.title}</h3>
              <p className="text-gray-600 leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
<div className="flex flex-col md:flex-row items-center gap-12 mb-20">
      <div className="max-w-lg text-center md:text-left">
        <h2 className="text-3xl font-bold mb-6">Built for real life</h2>
        <p className="text-lg text-gray-600 leading-relaxed mb-4">
          Cooking shouldn&apos;t be complicated. These recipes come in under 30 minutes of active time,
          fit busy schedules, and taste good enough to repeat.
        </p>
        <p className="text-lg text-gray-600 leading-relaxed">
          Whether you&apos;re new to the kitchen or just need fresh ideas, we&apos;ve got you covered.
        </p>
      </div>

      <img src={img2} alt="Fresh ingredients" className="w-full md:w-1/2 rounded-2xl shadow-sm" />
</div>

      <div className="flex flex-col items-center px-8 py-24 gap-10 w-full max-w-5xl bg-[#E9EDE8] rounded-2xl">
        <h2 className="text-3xl font-extrabold text-[#1B3B36]">Ready to cook smarter?</h2>
        <p className="text-lg text-gray-600 leading-relaxed text-center max-w-lg">
          Hit the button, pick a recipe, and get dinner on the table—fast.
        </p>
        <button
          onClick={() => onNavigate('recipes')}
          className="bg-[#1B3B36] text-white px-8 py-3.5 rounded-xl font-medium hover:bg-[#142C28] transition-colors shadow-sm text-lg"
        >
          Browse recipes
        </button>
      </div>
    </div>
  );
}
