
import React from 'react';
import { CATS } from '../constants';
import CatCard from '../components/CatCard';

interface CatsProps {
  navigateTo?: (page: string) => void;
  isPage?: boolean;
}

const Cats: React.FC<CatsProps> = ({ navigateTo, isPage = false }) => {
  const catsToShow = isPage ? CATS : CATS.slice(0, 3);
  const sectionId = isPage ? '' : 'cats';

  return (
    <section id={sectionId} className="py-20 md:py-28 bg-stone-100">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-cinzel text-amber-900">Nos Merveilleux Chats</h2>
          <p className="mt-4 text-lg text-stone-600 max-w-3xl mx-auto">
            {isPage
              ? "Chaque chat est unique et attend une famille aimante. Découvrez votre futur compagnon."
              : "Voici une sélection de nos compagnons disponibles. Chacun est élevé avec soin et amour."}
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {catsToShow.map(cat => (
            <CatCard key={cat.id} cat={cat} />
          ))}
        </div>
        {!isPage && navigateTo && (
          <div className="text-center mt-16">
            <button
              onClick={() => navigateTo('cats')}
              className="bg-amber-800 text-white px-8 py-3 rounded-full font-bold text-lg hover:bg-amber-900 transition-colors duration-300 shadow-lg transform hover:scale-105"
            >
              Voir tous nos chats
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Cats;
