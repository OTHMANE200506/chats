import React from 'react';
import { FacebookIcon, InstagramIcon, TwitterIcon } from './icons/SocialIcons';

interface FooterProps {
  navigateTo: (page: string) => void;
  currentPage: string;
}

const Footer: React.FC<FooterProps> = ({ navigateTo, currentPage }) => {
  const handleNavClick = (page: string, anchor?: string) => {
    // Si la page cible est différente, on y navigue.
    if (currentPage !== page) {
      navigateTo(page);
    }

    // S'il y a une ancre, on défile jusqu'à elle après un court délai.
    if (anchor) {
        setTimeout(() => {
            document.querySelector(anchor)?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
    } 
    // Si on est déjà sur la bonne page, on défile vers le haut.
    else if (currentPage === page) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-stone-800 text-white">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div>
            <h3 className="text-2xl font-cinzel font-bold text-amber-400 mb-4">ChatRoyal</h3>
            <p className="text-stone-300">L'excellence pour votre compagnon félin.</p>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4 text-stone-100">Navigation</h4>
            <ul className="space-y-2">
              <li><a href="#" onClick={(e) => { e.preventDefault(); handleNavClick('home'); }} className="text-stone-300 hover:text-amber-400 transition-colors">Accueil</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); handleNavClick('cats'); }} className="text-stone-300 hover:text-amber-400 transition-colors">Nos Chats</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); handleNavClick('home', '#care'); }} className="text-stone-300 hover:text-amber-400 transition-colors">Conseils & Soins</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); handleNavClick('home', '#contact'); }} className="text-stone-300 hover:text-amber-400 transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4 text-stone-100">Suivez-nous</h4>
            <div className="flex justify-center md:justify-start space-x-4">
              <a href="#" className="text-stone-300 hover:text-amber-400 transition-colors"><FacebookIcon className="h-6 w-6" /></a>
              <a href="#" className="text-stone-300 hover:text-amber-400 transition-colors"><InstagramIcon className="h-6 w-6" /></a>
              <a href="#" className="text-stone-300 hover:text-amber-400 transition-colors"><TwitterIcon className="h-6 w-6" /></a>
            </div>
          </div>
        </div>
        <div className="border-t border-stone-700 mt-8 pt-6 text-center text-stone-400 text-sm">
          <p>&copy; {new Date().getFullYear()} ChatRoyal. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
