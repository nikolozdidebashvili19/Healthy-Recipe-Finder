import img3 from './img/img3.png';
import img4 from './img/img4.png';

export default function AboutPage({ onNavigate }) {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex flex-col md:flex-row items-center gap-12 mb-20">
        <section className="text-center md:text-left md:w-1/2">
          <p className="text-sm uppercase tracking-widest text-gray-500 mb-4">
            Our mission
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6 leading-tight">
            Help more people cook nourishing meals,
            <br />
            more often.
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            Healthy Recipe Finder was created to prove that healthy eating can
            be convenient, affordable, and genuinely delicious. We showcase
            quick, whole-food dishes that anyone can master—no fancy equipment,
            no ultra-processed shortcuts—just honest ingredients and
            straightforward steps.
          </p>
        </section>

        <img
          src={img3}
          alt="Our mission"
          className="w-full md:w-1/2 rounded-2xl shadow-sm"
        />
      </div>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-20">
        <div>
          <h3 className="text-xl font-bold mb-3">Cut through the noise.</h3>
          <p className="text-gray-600 leading-relaxed">
            The internet is bursting with recipes, yet most busy cooks still
            default to takeaway or packaged foods. We curate a tight collection
            of fool-proof dishes so you can skip the scrolling and start
            cooking.
          </p>
        </div>
        <div>
          <h3 className="text-xl font-bold mb-3">Empower home kitchens.</h3>
          <p className="text-gray-600 leading-relaxed">
            When you control what goes into your meals, you control how you
            feel. Every recipe is built around unrefined ingredients and ready
            in about half an hour of active prep.
          </p>
        </div>
        <div>
          <h3 className="text-xl font-bold mb-3">Make healthy look good.</h3>
          <p className="text-gray-600 leading-relaxed">
            High-resolution imagery shows you exactly what success looks
            like—because we eat with our eyes first, and confidence matters.
          </p>
        </div>
      </section>

      <section className="mb-20">
        <h2 className="text-3xl font-bold text-center mb-12">
          Our food philosophy
        </h2>
        <div className="space-y-10">
          {[
            {
              title: "Whole ingredients first.",
              text: "Fresh produce, grains, legumes, herbs, and quality fats form the backbone of every recipe.",
            },
            {
              title: "Flavor without compromise.",
              text: "Spices, citrus, and natural sweetness replace excess salt, sugar, and additives.",
            },
            {
              title: "Respect for time.",
              text: "Weeknight meals should slot into real schedules; weekend cooking can be leisurely but never wasteful.",
            },
            {
              title: "Sustainable choices.",
              text: "Short ingredient lists cut down on food waste and carbon footprint, while plant-forward dishes keep things planet-friendly.",
            },
          ].map((item, i) => (
            <div key={i} className="flex gap-6">
              <span className="text-[#1B3B36] font-bold text-lg mt-0.5">
                {i + 1}.
              </span>
              <div>
                <h3 className="font-bold text-xl mb-2">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="flex flex-col md:flex-row-reverse items-center gap-12 mb-20">
        <section className="text-center md:text-left md:w-1/2">
          <h2 className="text-3xl font-bold mb-8">Beyond the plate</h2>
          <p className="text-lg text-gray-600 leading-relaxed mb-6">
            We believe food is a catalyst for community and well-being. By
            sharing approachable recipes, we hope to:
          </p>
          <ul className="text-left max-w-xl space-y-3 text-gray-600">
            <li className="flex items-start gap-3">
              <span className="text-[#1B3B36] mt-1">&#8226;</span>
              Encourage family dinners and social cooking.
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[#1B3B36] mt-1">&#8226;</span>
              Reduce reliance on single-use packaging and delivery waste.
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[#1B3B36] mt-1">&#8226;</span>
              Spark curiosity about seasonal produce and local agriculture.
            </li>
          </ul>
        </section>

        <img
          src={img4}
          alt="Beyond the plate"
          className="w-full md:w-1/2 rounded-2xl shadow-sm"
        />
      </div>

      <div className="text-center max-w-2xl mx-auto mb-10">
        <h2 className="text-3xl font-bold mb-6">Ready to cook smarter?</h2>
        <p className="text-lg text-gray-600 leading-relaxed mb-8">
          Hit the button, pick a recipe, and get dinner on the table—fast.
        </p>
        <button
          onClick={() => onNavigate("recipes")}
          className="bg-[#1B3B36] text-white px-8 py-3.5 rounded-xl font-medium hover:bg-[#142C28] transition-colors shadow-sm text-lg"
        >
          Browse recipes
        </button>
      </div>
    </div>
  );
}
