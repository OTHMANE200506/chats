import React from 'react';
import type { Cat, CareTip } from './types';

// Icons for Care Tips
const FoodIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35zM12 11a3 3 0 01-3-3H7a5 5 0 005 5v2a1 1 0 002 0v-2a5 5 0 005-5h-2a3 3 0 01-3 3z" />
  </svg>
);
const HygieneIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2h10a2 2 0 002-2v-1a2 2 0 012-2h1.945M7.8 11.5c.624.312 1.3.498 2 .613m0 0c.928.156 1.88.237 2.85.237m-2.85-.237a3.985 3.985 0 00-2.85-.237m2.85.237v4.613m0-4.613a3.985 3.985 0 012.85.237m0 0c.7-.115 1.376-.3 2-.613m0 0h1.945M12 3v2.385m0 0a3.985 3.985 0 01-2.85.237m2.85-.237a3.985 3.985 0 012.85.237m-2.85-.237V3m0 2.385a3.985 3.985 0 00-2.85.237m2.85.237a3.985 3.985 0 002.85.237" />
  </svg>
);
const PlayIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);
const HealthIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

export const CATS: Cat[] = [
  {
    id: 1,
    name: "Léo",
    breed: "British Shorthair",
    age: "1 an",
    price: 1200,
    imageUrl: "https://images.unsplash.com/photo-1595433707844-0345b132e1a3?q=80&w=600&auto=format&fit=crop",
    description: "Léo est un chat calme et affectueux, parfait pour une vie en appartement. Il adore les câlins et les siestes au soleil."
  },
  {
    id: 2,
    name: "Mia",
    breed: "Siamois",
    age: "8 mois",
    price: 950,
    imageUrl: "https://images.unsplash.com/photo-1548681528-6a5c45b66b42?q=80&w=600&auto=format&fit=crop",
    description: "Mia est une Siamoise élégante et très joueuse. Elle est curieuse, intelligente et adore communiquer avec ses humains."
  },
  {
    id: 3,
    name: "Simba",
    breed: "Maine Coon",
    age: "1 an et 2 mois",
    price: 1500,
    imageUrl: "https://images.unsplash.com/photo-1574158622682-e40e69841006?q=80&w=600&auto=format&fit=crop",
    description: "Simba est un géant doux avec un cœur en or. Il est très sociable, s'entend bien avec les enfants et les autres animaux."
  },
  {
    id: 4,
    name: "Chloé",
    breed: "Ragdoll",
    age: "6 mois",
    price: 1350,
    imageUrl: "https://images.unsplash.com/photo-1615789591457-74a63395c990?q=80&w=600&auto=format&fit=crop",
    description: "Chloé est une véritable poupée de chiffon. Extrêmement docile et câline, elle se laisse manipuler sans problème."
  },
  {
    id: 5,
    name: "Oscar",
    breed: "Bengal",
    age: "10 mois",
    price: 1800,
    imageUrl: "https://images.unsplash.com/photo-1529257414992-1bb62d3c956b?q=80&w=600&auto=format&fit=crop",
    description: "Avec sa robe léopard, Oscar est un chat actif et aventureux. Il a besoin d'espace pour explorer et jouer."
  },
  {
    id: 6,
    name: "Luna",
    breed: "Persan",
    age: "2 ans",
    price: 1100,
    imageUrl: "https://images.unsplash.com/photo-1583795128727-6ec3642408f8?q=80&w=600&auto=format&fit=crop",
    description: "Luna est une chatte Persane majestueuse qui apprécie le calme et le confort. Elle demande un brossage régulier."
  },
];

export const CARE_TIPS: CareTip[] = [
  {
    id: 1,
    title: "Alimentation",
    description: "Choisissez des croquettes de haute qualité adaptées à son âge et à sa race. L'eau fraîche doit toujours être disponible.",
    icon: FoodIcon,
  },
  {
    id: 2,
    title: "Hygiène",
    description: "Brossez votre chat régulièrement, surtout s'il a les poils longs. Gardez sa litière propre en la nettoyant quotidiennement.",
    icon: HygieneIcon,
  },
  {
    id: 3,
    title: "Jeux",
    description: "Stimulez votre chat avec des jouets variés : plumeaux, balles, circuits. Des sessions de jeu quotidiennes renforcent votre lien.",
    icon: PlayIcon,
  },
  {
    id: 4,
    title: "Santé",
    description: "Assurez-vous que ses vaccins sont à jour. Une visite annuelle chez le vétérinaire est recommandée pour un bilan de santé.",
    icon: HealthIcon,
  },
];