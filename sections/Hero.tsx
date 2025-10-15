
import React from 'react';

interface HeroProps {
  navigateTo: (page: string) => void;
}

const Hero: React.FC<HeroProps> = ({ navigateTo }) => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center text-center text-white">
      <div className="absolute inset-0 bg-black opacity-40 z-10"></div>
      <img 
        src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=1920&auto=format&fit=crop" 
        alt="Magnifique chat en arrière-plan" 
        className="absolute inset-0 w-full h-full object-cover" 
      />
      <div className="relative z-20 px-6">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold font-cinzel tracking-wider text-shadow-lg">
          Bienvenue chez ChatRoyal
        </h1>
        <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto text-stone-200">
          Découvrez une sélection exclusive de chats de race, élevés avec amour et passion.
        </p>
        <button
          onClick={() => navigateTo('cats')}
          className="mt-8 inline-block bg-amber-500 text-stone-900 px-10 py-4 rounded-full font-bold text-lg uppercase tracking-wider hover:bg-amber-400 transition-all duration-300 transform hover:scale-105 shadow-xl"
        >
          Découvrir nos chats
        </button>
      </div>
    </section>
  );
};

export default Hero;
