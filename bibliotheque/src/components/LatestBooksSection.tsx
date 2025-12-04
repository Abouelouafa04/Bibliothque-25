
import React from 'react';

const books = [
  {
    id: 1,
    title: "L'Étranger",
    author: "Albert Camus",
    category: "Roman",
    status: "Disponible",
    image: "https://placehold.co/300x450/4f46e5/ffffff?text=L'Etranger"
  },
  {
    id: 2,
    title: "Les Misérables",
    author: "Victor Hugo",
    category: "Classique",
    status: "Emprunté",
    image: "https://placehold.co/300x450/e11d48/ffffff?text=Les+Miserables"
  },
  {
    id: 3,
    title: "1984",
    author: "George Orwell",
    category: "Science-Fiction",
    status: "Disponible",
    image: "https://placehold.co/300x450/0891b2/ffffff?text=1984"
  },
  {
    id: 4,
    title: "Le Petit Prince",
    author: "Antoine de Saint-Exupéry",
    category: "Jeunesse",
    status: "Disponible",
    image: "https://placehold.co/300x450/d97706/ffffff?text=Le+Petit+Prince"
  }
];

const LatestBooksSection = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Nos Derniers Ajouts</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explorez les derniers ouvrages ajoutés à notre collection. Des classiques intemporels aux nouveautés littéraires.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {books.map((book) => (
            <div key={book.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300 group">
              <div className="relative overflow-hidden h-64">
                <img 
                  src={book.image} 
                  alt={book.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-2 right-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${book.status === 'Disponible' ? 'bg-green-500' : 'bg-red-500'}`}>
                    {book.status}
                  </span>
                </div>
              </div>
              <div className="p-5">
                <div className="text-xs text-blue-500 font-semibold uppercase tracking-wide mb-1">
                  {book.category}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">{book.title}</h3>
                <p className="text-gray-500 text-sm mb-4">Par {book.author}</p>
                <button className="w-full py-2 px-4 bg-gray-100 hover:bg-blue-600 hover:text-white text-gray-700 font-medium rounded-lg transition-colors duration-300">
                  Voir Détails
                </button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-10">
          <button className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-blue-700 bg-blue-100 hover:bg-blue-200 transition-colors">
            Voir tout le catalogue
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L15.586 11H3a1 1 0 110-2h12.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default LatestBooksSection;
