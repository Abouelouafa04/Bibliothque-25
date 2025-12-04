import React, { useEffect, useState } from 'react';

interface Book {
  id: string;
  title: string;
  authors: string[];
  image: string;
  publishedDate: string;
  status: 'Disponible' | 'Indisponible';
}

interface MostBorrowedBooksSectionProps {
  onNavigate: (page: string) => void;
}

const MostBorrowedBooksSection = ({ onNavigate }: MostBorrowedBooksSectionProps) => {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const response = await fetch('https://www.googleapis.com/books/v1/volumes?q=subject:fiction&orderBy=relevance&maxResults=4&langRestrict=fr');
        if (!response.ok) throw new Error('Erreur');
        const data = await response.json();
        const formattedBooks = data.items.map((item: any) => ({
          id: item.id,
          title: item.volumeInfo.title,
          authors: item.volumeInfo.authors || ['Auteur inconnu'],
          image: item.volumeInfo.imageLinks?.thumbnail?.replace('http:', 'https:') || 'https://placehold.co/128x196?text=No+Cover',
          publishedDate: item.volumeInfo.publishedDate,
          status: Math.random() > 0.2 ? 'Disponible' : 'Indisponible'
        }));
        setBooks(formattedBooks);
        setLoading(false);
      } catch (err) {
        setError('Impossible de charger les livres pour le moment.');
        setLoading(false);
      }
    };
    fetchBooks();
  }, []);

  return (
    <section className="py-20 bg-white dark:bg-black relative transition-colors duration-300">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-black dark:text-white mb-4">
            Livres les plus <span className="text-[#c7b967]">empruntés</span>
          </h2>
          <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto text-lg">
            Découvrez les lectures favorites de notre communauté cette semaine.
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#c7b967]"></div>
          </div>
        ) : error ? (
          <div className="text-center text-red-500 p-4">{error}</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {books.map((book) => (
              <div key={book.id} className="group bg-white dark:bg-gray-900 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 dark:border-gray-800 hover:border-[#c7b967] dark:hover:border-[#c7b967] transform hover:-translate-y-2">
                <div className="relative h-64 bg-gray-50 dark:bg-black flex justify-center items-center overflow-hidden p-4">
                   
                   <div className="absolute top-3 right-3 z-20">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold text-white shadow-md ${book.status === 'Disponible' ? 'bg-[#c7b967]' : 'bg-gray-400'}`}>
                        {book.status}
                      </span>
                   </div>

                   <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 flex items-end justify-center pb-4">
                      <span className="text-black font-medium text-sm bg-[#c7b967] px-3 py-1 rounded-full">Populaire</span>
                   </div>
                  <img 
                    src={book.image} 
                    alt={book.title} 
                    className="h-full w-auto object-contain shadow-md group-hover:scale-110 transition-transform duration-500 relative z-0"
                  />
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-lg font-bold text-black dark:text-white mb-1 line-clamp-1" title={book.title}>
                    {book.title}
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400 text-sm font-medium mb-3">
                    {book.authors.join(', ')}
                  </p>
                  <div className="flex justify-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <svg key={star} className="w-4 h-4 text-[#c7b967] fill-current" viewBox="0 0 24 24">
                        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                      </svg>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="text-center">
          <button 
            onClick={() => onNavigate('books')}
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#c7b967] hover:bg-[#b0a255] text-black font-bold text-lg rounded-full shadow-lg transition-all duration-300 transform hover:scale-105"
          >
            Accéder à la section Livres
          </button>
        </div>
      </div>
    </section>
  );
};

export default MostBorrowedBooksSection;