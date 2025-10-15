
import React from 'react';
import { CARE_TIPS } from '../constants';
import type { CareTip } from '../types';

const CareTipCard: React.FC<{ tip: CareTip }> = ({ tip }) => (
    <div className="bg-white p-8 rounded-lg shadow-lg text-center transform hover:-translate-y-2 transition-transform duration-300">
        <div className="flex justify-center mb-4">
            <div className="bg-amber-100 p-4 rounded-full">
                <tip.icon className="h-10 w-10 text-amber-800" />
            </div>
        </div>
        <h3 className="text-2xl font-bold font-cinzel text-stone-800 mb-2">{tip.title}</h3>
        <p className="text-stone-600">{tip.description}</p>
    </div>
);


const CareTips: React.FC = () => {
  return (
    <section id="care" className="py-20 md:py-28 bg-beige-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-cinzel text-amber-900">Conseils et Soins</h2>
          <p className="mt-4 text-lg text-stone-600 max-w-3xl mx-auto">Pour une vie harmonieuse avec votre chat, voici quelques conseils essentiels de nos experts.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {CARE_TIPS.map(tip => (
            <CareTipCard key={tip.id} tip={tip} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CareTips;
