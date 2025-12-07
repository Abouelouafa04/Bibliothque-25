import React from 'react';

const ReadingBenefitsSection = () => {
  const benefits = [
    {
      title: "Stimulation Mentale",
      description: "La lecture garde votre cerveau actif et engagé, prévenant le déclin cognitif.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
      color: "bg-[#c7b967]"
    },
    {
      title: "Réduction du Stress",
      description: "Se perdre dans une histoire réduit le stress de 68%, plus efficacement que d'écouter de la musique.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      ),
      color: "bg-black"
    },
    {
      title: "Enrichissement",
      description: "Chaque livre est une porte ouverte vers de nouvelles cultures, idées et expertises.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      ),
      color: "bg-gray-200"
    }
  ];

  return (
    <section className="py-20 bg-white dark:bg-gray-900 overflow-hidden transition-colors duration-300 border-t border-gray-100 dark:border-gray-800">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          <div className="lg:w-1/2 relative">
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-[#c7b967]/20 rounded-full blur-xl opacity-70"></div>
            
            <div className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 border-l-4 border-[#c7b967] z-10">
              <h3 className="text-sm font-bold text-[#c7b967] uppercase tracking-widest mb-2">Notre Mission</h3>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                Plus qu'une bibliothèque, <br/>
                <span className="text-[#c7b967]">
                  un sanctuaire.
                </span>
              </h2>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                Nous croyons que la lecture est le fondement de la croissance personnelle. Notre espace a été conçu pour inspirer la curiosité dans un cadre épuré.
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-black flex items-center justify-center text-white font-bold">JD</div>
                <div>
                  <p className="text-sm font-bold text-gray-900 dark:text-white">Jean Dupont</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Directeur</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 space-y-8">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Pourquoi lire est essentiel ?</h2>
              <p className="text-gray-600 dark:text-gray-300">Découvrez comment quelques pages par jour peuvent transformer votre quotidien.</p>
            </div>

            {benefits.map((benefit, index) => (
              <div key={index} className="group flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-300 cursor-default">
                <div className={`flex-shrink-0 w-12 h-12 rounded-lg ${benefit.color} flex items-center justify-center shadow-md`}>
                  {benefit.icon}
                </div>
                <div>
                  <h4 className="text-lg font-bold text-gray-800 dark:text-white mb-1 group-hover:text-[#c7b967] transition-colors">{benefit.title}</h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default ReadingBenefitsSection;