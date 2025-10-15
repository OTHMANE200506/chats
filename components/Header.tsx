import React from 'react';

interface HeaderProps {
  navigateTo: (page: string) => void;
  currentPage: string;
}

const Header: React.FC<HeaderProps> = ({ navigateTo, currentPage }) => {

  const handleNavClick = (page: string, anchor?: string) => {
    // Si la page cible est différente, on y navigue (ce qui inclut le défilement vers le haut).
    if (currentPage !== page) {
      navigateTo(page);
    }

    // S'il y a une ancre, on défile jusqu'à elle.
    // Le timeout garantit que le changement de page est effectué avant le défilement.
    if (anchor) {
        setTimeout(() => {
            document.querySelector(anchor)?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
    } 
    // Si on est déjà sur la bonne page et qu'il n'y a pas d'ancre, on défile vers le haut.
    // Utile pour un clic sur "Accueil" quand on est déjà sur la page d'accueil.
    else if (currentPage === page) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header className="bg-white/80 backdrop-blur-lg sticky top-0 z-50 shadow-md">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#" onClick={(e) => { e.preventDefault(); handleNavClick('home'); }} className="text-3xl font-bold font-cinzel text-amber-900 cursor-pointer">
          ChatRoyal
        </a>
        <nav className="hidden md:flex space-x-8">
           <a href="#" onClick={(e) => { e.preventDefault(); handleNavClick('home'); }} className="text-stone-600 hover:text-amber-700 transition-colors duration-300 font-medium">Accueil</a>
           <a href="#" onClick={(e) => { e.preventDefault(); handleNavClick('cats'); }} className="text-stone-600 hover:text-amber-700 transition-colors duration-300 font-medium">Nos Chats</a>
           <a href="#care" onClick={(e) => { e.preventDefault(); handleNavClick('home', '#care'); }} className="text-stone-600 hover:text-amber-700 transition-colors duration-300 font-medium">Conseils</a>
           <a href="#contact" onClick={(e) => { e.preventDefault(); handleNavClick('home', '#contact'); }} className="text-stone-600 hover:text-amber-700 transition-colors duration-300 font-medium">Contact</a>
        </nav>
        {/* Mobile menu button could be added here */}
      </div>
    </header>
  );
};

export default Header;
