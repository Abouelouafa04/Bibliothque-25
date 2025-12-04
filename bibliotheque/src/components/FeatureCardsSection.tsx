import React from 'react';

const getIcon = (iconName: string, classes: string) => {
  switch (iconName) {
    case 'book':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={classes}>
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
        </svg>
      );
    case 'search':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={classes}>
          <circle cx="11" cy="11" r="8" />
          <path d="M21 21 l -4.3 -4.3" />
        </svg>
      );
    case 'tech':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={classes}>
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
        </svg>
      );
    default:
      return null;
  }
};

const cardsData = [
  {
    iconName: 'book',
    title: 'Empruntez des livres',
    description: "Empruntez des livres facilement et profitez d'une agréable expérience de lecture.",
    colorClass: 'text-[#c7b967]'
  },
  {
    iconName: 'search',
    title: 'Recherche avancée',
    description: "Recherchez parmi des milliers de livres grâce à un système de recherche avancée.",
    colorClass: 'text-black dark:text-white'
  },
  {
    iconName: 'tech',
    title: 'Expérience',
    description: "Nous avons ajouté les meilleures technologies pour garantir une expérience utilisateur amusante et facile.",
    colorClass: 'text-gray-500'
  }
];

const FeatureCardsSection = () => {
  return (
    <section className="py-8 px-4 bg-white dark:bg-black transition-colors duration-300">
      <div className="container mx-auto flex flex-wrap justify-center items-stretch gap-8">
        {cardsData.map((card, index) => (
          <div
            key={index}
            className="flex-1 min-w-[280px] max-w-sm bg-white dark:bg-gray-900 rounded-lg shadow-xl p-8 text-center transform transition-all duration-500 ease-in-out hover:scale-105 hover:shadow-2xl border border-gray-100 dark:border-gray-800 hover:border-[#c7b967] dark:hover:border-[#c7b967]"
            role="article"
          >
            {getIcon(card.iconName, 'h-12 w-12 mb-4 mx-auto ' + card.colorClass)}
            <h3 className="text-2xl font-bold text-black dark:text-white mb-3">
              {card.title}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-base leading-relaxed">
              {card.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeatureCardsSection;