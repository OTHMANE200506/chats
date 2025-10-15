
import React from 'react';
import type { Cat } from '../types';

interface CatCardProps {
  cat: Cat;
}

const CatCard: React.FC<CatCardProps> = ({ cat }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 flex flex-col">
      <img src={cat.imageUrl} alt={cat.name} className="w-full h-64 object-cover" />
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-2xl font-bold font-cinzel text-stone-800">{cat.name}</h3>
        <p className="text-amber-800 font-semibold mt-1">{cat.breed}</p>
        <p className="text-stone-500 text-sm mb-4">{cat.age}</p>
        <p className="text-stone-600 flex-grow">{cat.description}</p>
        <div className="mt-6 flex justify-between items-center">
          <p className="text-2xl font-bold text-stone-800">{cat.price} €</p>
          <button className="bg-amber-800 text-white px-6 py-2 rounded-full font-bold hover:bg-amber-900 transition-colors duration-300 shadow-md">
            Voir plus
          </button>
        </div>
      </div>
    </div>
  );
};

export default CatCard;
