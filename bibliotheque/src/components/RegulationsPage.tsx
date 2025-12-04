import React from 'react';

const RegulationsPage = () => {
  return (
    <div className="min-h-screen bg-white dark:bg-black pb-20 pt-12 transition-colors duration-300">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16">
          <span className="text-[10px] font-bold uppercase tracking-widest text-black bg-[#c7b967] px-3 py-1 rounded-full">Guide</span>
          <h1 className="text-4xl md:text-5xl font-bold text-black dark:text-white mt-6 mb-4">Règlement Intérieur</h1>
          <p className="text-gray-500 font-light">Principes essentiels pour une bibliothèque harmonieuse.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
           <div className="bg-gray-50 dark:bg-gray-900 p-8 rounded-2xl border border-gray-100 dark:border-gray-800">
              <h3 className="text-xl font-bold text-black dark:text-white mb-3">1. Silence</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">Merci de respecter le calme. Téléphones en mode silencieux.</p>
           </div>
           <div className="bg-black text-white p-8 rounded-2xl">
              <h3 className="text-xl font-bold mb-3 text-[#c7b967]">2. Prêts</h3>
              <p className="text-gray-400 text-sm">3 semaines maximum. 10 livres par personne.</p>
           </div>
           <div className="bg-white dark:bg-black p-8 rounded-2xl border border-black dark:border-gray-700">
              <h3 className="text-xl font-bold text-black dark:text-white mb-3">3. Respect</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">Prenez soin des ouvrages. Tout dommage sera facturé.</p>
           </div>
           <div className="bg-gray-50 dark:bg-gray-900 p-8 rounded-2xl border border-gray-100 dark:border-gray-800">
              <h3 className="text-xl font-bold text-black dark:text-white mb-3">4. Wi-Fi</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">Accès gratuit. Usage responsable uniquement.</p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default RegulationsPage;