import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTopButton from './components/ScrollToTopButton';
import Hero from './sections/Hero';
import Cats from './sections/Cats';
import CareTips from './sections/CareTips';
import Contact from './sections/Contact';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('home');

  const navigateTo = (page: string) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-stone-50 text-stone-800 font-sans">
      <Header navigateTo={navigateTo} currentPage={currentPage} />
      <main>
        {currentPage === 'home' ? (
          <>
            <Hero navigateTo={navigateTo} />
            <Cats navigateTo={navigateTo} />
            <CareTips />
            <Contact />
          </>
        ) : (
          <Cats isPage={true} />
        )}
      </main>
      <Footer navigateTo={navigateTo} currentPage={currentPage} />
      <ScrollToTopButton />
    </div>
  );
};

export default App;
