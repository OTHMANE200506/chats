
import React from 'react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 md:py-28 bg-stone-100">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-cinzel text-amber-900">Contactez-Nous</h2>
          <p className="mt-4 text-lg text-stone-600 max-w-3xl mx-auto">Une question ? Un projet d'adoption ? Nous sommes à votre écoute.</p>
        </div>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 bg-white p-8 md:p-12 rounded-lg shadow-xl">
          {/* Form */}
          <form className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-stone-700">Nom</label>
              <input type="text" id="name" name="name" className="mt-1 block w-full px-4 py-3 border border-stone-300 rounded-md shadow-sm focus:ring-amber-500 focus:border-amber-500" />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-stone-700">Email</label>
              <input type="email" id="email" name="email" className="mt-1 block w-full px-4 py-3 border border-stone-300 rounded-md shadow-sm focus:ring-amber-500 focus:border-amber-500" />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-stone-700">Message</label>
              <textarea id="message" name="message" rows={5} className="mt-1 block w-full px-4 py-3 border border-stone-300 rounded-md shadow-sm focus:ring-amber-500 focus:border-amber-500"></textarea>
            </div>
            <div>
              <button type="submit" className="w-full bg-amber-800 text-white px-6 py-3 rounded-full font-bold hover:bg-amber-900 transition-colors duration-300 shadow-md">
                Envoyer le Message
              </button>
            </div>
          </form>

          {/* Info */}
          <div className="space-y-8 text-stone-700">
            <h3 className="text-2xl font-bold font-cinzel text-stone-800">Nos Coordonnées</h3>
            <div className="space-y-4">
                <p className="flex items-start">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 text-amber-800 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                    <span>123 Rue des Félins<br/>75001 Paris, France</span>
                </p>
                <p className="flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 text-amber-800" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                    <span>01 23 45 67 89</span>
                </p>
                <p className="flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 text-amber-800" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                    <span>contact@chatroyal.fr</span>
                </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
