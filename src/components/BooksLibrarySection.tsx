import React, { useState, useEffect, useRef } from 'react';

export interface LibraryBook {
  id: string;
  title: string;
  authors: string[];
  description: string;
  image: string;
  category: string[];
  pageCount: number;
  publisher: string;
  publishedDate: string;
}

interface BooksLibrarySectionProps {
  borrowedBookIds: string[];
  onBorrow: (book: LibraryBook) => void;
  favorites: LibraryBook[];
  onToggleFavorite: (book: LibraryBook) => void;
  userRatings: Record<string, number>;
  onRateBook: (bookId: string, rating: number) => void;
}

interface Toast {
  show: boolean;
  message: string;
  type: 'success' | 'error' | 'info';
}

const BooksLibrarySection = ({ borrowedBookIds, onBorrow, favorites, onToggleFavorite, userRatings, onRateBook }: BooksLibrarySectionProps) => {
  const [books, setBooks] = useState<LibraryBook[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Fiction');
  const [startIndex, setStartIndex] = useState(0);
  const [selectedBook, setSelectedBook] = useState<LibraryBook | null>(null);
  const [toast, setToast] = useState<Toast>({ show: false, message: '', type: 'info' });
  const [hoverRating, setHoverRating] = useState(0);
  const categories = ['Fiction', 'Technology', 'History', 'Science', 'Romance', 'Business', 'Mystery'];
  const sectionRef = useRef<HTMLElement>(null);

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ ...toast, show: false }), 3000);
  };

  const fetchBooks = async (reset = false) => {
    setLoading(true);
    try {
      const index = reset ? 0 : startIndex;
      const queryTerm = searchQuery.trim() === '' ? `subject:${selectedCategory}` : searchQuery;
      const response = await fetch(
        `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(queryTerm)}&startIndex=${index}&maxResults=12&langRestrict=fr`
      );
      const data = await response.json();
      if (data.items) {
        const newBooks: LibraryBook[] = data.items.map((item: any) => ({
          id: item.id,
          title: item.volumeInfo.title || 'Titre inconnu',
          authors: item.volumeInfo.authors || ['Auteur inconnu'],
          description: item.volumeInfo.description || 'Aucune description disponible.',
          image: item.volumeInfo.imageLinks?.thumbnail?.replace('http:', 'https:') || 'https://placehold.co/300x450/e2e8f0/1e293b?text=No+Cover',
          category: item.volumeInfo.categories || ['Général'],
          pageCount: item.volumeInfo.pageCount || 0,
          publisher: item.volumeInfo.publisher || 'Éditeur inconnu',
          publishedDate: item.volumeInfo.publishedDate || 'N/A',
        }));
        setBooks(prev => reset ? newBooks : [...prev, ...newBooks]);
        setStartIndex(prev => prev + 12);
      } else {
        if(reset) setBooks([]);
      }
    } catch (error) {
      showToast("Erreur de connexion.", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!searchQuery) {
      setStartIndex(0);
      fetchBooks(true);
    }
  }, [selectedCategory]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setStartIndex(0);
    fetchBooks(true);
  };

  const handleBorrowClick = (e: React.MouseEvent, book: LibraryBook) => {
    e.stopPropagation();
    if (borrowedBookIds.includes(book.id)) {
      showToast(`Déjà emprunté.`, 'info');
      return;
    }
    onBorrow(book);
    showToast(`Emprunt confirmé.`, 'success');
  };

  const handleFavoriteClick = (book: LibraryBook) => {
     onToggleFavorite(book);
     showToast('Liste de favoris mise à jour.', 'info');
  };

  const handleRateClick = (bookId: string, rating: number) => {
    onRateBook(bookId, rating);
    showToast(`Noté ${rating}/5`, 'success');
  };

  return (
    <section id="livres" className="py-20 bg-white dark:bg-black min-h-screen relative transition-colors duration-300" ref={sectionRef}>
      
      {/* Toast */}
      <div className={`fixed top-24 right-5 z-50 transition-all duration-500 ${toast.show ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
        <div className="bg-[#c7b967] text-black px-6 py-3 rounded-lg shadow-xl font-medium text-sm">
          {toast.message}
        </div>
      </div>

      <div className="container mx-auto px-4">
        
        {/* Banner */}
        <div className="relative mb-12 rounded-2xl overflow-hidden bg-black text-white p-12 text-center shadow-lg border border-gray-800">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#c7b967] rounded-full blur-[120px] opacity-20"></div>
          
          <div className="relative z-10">
            <span className="inline-block py-1 px-3 border border-gray-700 rounded-full text-[10px] font-bold tracking-widest uppercase mb-4 text-[#c7b967]">
              Catalogue V2
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
              Bibliothèque <span className="text-[#c7b967]">Numérique</span>
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto font-light">
              Parcourez une collection soignée, minimaliste et connectée.
            </p>
          </div>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col md:flex-row gap-6 justify-between items-center mb-12">
            <div className="flex gap-2 overflow-x-auto pb-2 w-full md:w-auto no-scrollbar">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => { setSelectedCategory(cat); setSearchQuery(''); }}
                  className={`px-5 py-2 rounded-full text-sm font-bold transition-all whitespace-nowrap border ${
                    selectedCategory === cat && !searchQuery
                      ? 'bg-[#c7b967] text-black border-transparent' 
                      : 'bg-transparent text-gray-500 border-gray-200 dark:border-gray-800 hover:border-[#c7b967] hover:text-black dark:hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <form onSubmit={handleSearch} className="relative w-full md:w-80">
              <input
                type="text"
                placeholder="Rechercher..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-4 pr-10 py-2.5 rounded-lg border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 text-black dark:text-white focus:outline-none focus:border-[#c7b967] dark:focus:border-[#c7b967] transition-colors"
              />
              <button type="submit" className="absolute right-3 top-2.5 text-gray-400 hover:text-[#c7b967]">
                 <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8" strokeWidth="2"/><path strokeLinecap="round" strokeWidth="2" d="M21 21l-4.35-4.35"/></svg>
              </button>
            </form>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {loading && books.length === 0 && Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="bg-gray-100 dark:bg-gray-900 h-96 rounded-xl animate-pulse"></div>
          ))}

          {books.map((book) => {
            const isBorrowed = borrowedBookIds.includes(book.id);
            const userRating = userRatings[book.id] || 0;
            
            return (
            <div 
              key={book.id}
              onClick={() => setSelectedBook(book)}
              className="group cursor-pointer flex flex-col"
            >
              <div className="relative h-80 bg-gray-100 dark:bg-gray-900 rounded-xl overflow-hidden mb-4 border border-gray-200 dark:border-gray-800 shadow-md group-hover:shadow-xl group-hover:border-[#c7b967] transition-all duration-300 transform group-hover:-translate-y-2">
                 <img src={book.image} alt={book.title} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
                 {isBorrowed && <div className="absolute top-3 right-3 bg-[#c7b967] text-black text-[10px] font-bold px-3 py-1.5 rounded-full shadow-lg">Emprunté</div>}
              </div>

              <div>
                <h3 className="font-bold text-black dark:text-white leading-tight line-clamp-1 group-hover:text-[#c7b967] transition-colors">{book.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">{book.authors[0]}</p>
                <div className="flex justify-between items-center gap-3">
                   <div className="flex text-[#c7b967] text-sm gap-0.5">
                     {[...Array(5)].map((_, i) => (
                        <span key={i} className={i < userRating ? "opacity-100" : "opacity-20 text-gray-300"}>★</span>
                     ))}
                   </div>
                   <div className="flex gap-2">
                     <button
                        onClick={() => handleFavoriteClick(book)}
                        className={`p-1.5 rounded-lg transition-all duration-300 transform hover:scale-110 ${
                          favorites.some(f => f.id === book.id)
                            ? 'bg-[#c7b967] text-black shadow-md'
                            : 'bg-gray-100 dark:bg-gray-800 text-gray-400 hover:text-[#c7b967] hover:bg-gray-200 dark:hover:bg-gray-700'
                        }`}
                        title="Ajouter aux favoris"
                     >
                       <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"/></svg>
                     </button>
                     <button 
                        onClick={(e) => handleBorrowClick(e, book)}
                        disabled={isBorrowed}
                        className={`flex-1 px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-300 transform ${
                          isBorrowed 
                            ? 'bg-gray-200 dark:bg-gray-800 text-gray-400 cursor-not-allowed'
                            : 'bg-black dark:bg-white text-white dark:text-black hover:bg-[#c7b967] dark:hover:bg-[#c7b967] hover:text-black shadow-md hover:shadow-lg hover:-translate-y-0.5'
                        }`}
                     >
                       {isBorrowed ? 'Indisponible' : 'Emprunter'}
                     </button>
                   </div>
                </div>
              </div>
            </div>
          )})}
        </div>

        {/* Load More */}
        <div className="mt-16 text-center">
          <button
            onClick={() => fetchBooks(false)}
            disabled={loading}
            className="px-8 py-3 bg-black dark:bg-white text-white dark:text-black font-bold rounded-full hover:bg-[#c7b967] dark:hover:bg-[#c7b967] transition-colors disabled:opacity-50"
          >
            {loading ? '...' : 'Voir plus'}
          </button>
        </div>
      </div>

      {/* Modal */}
      {selectedBook && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-white dark:bg-black border border-gray-100 dark:border-gray-800 rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col md:flex-row relative">
            <button onClick={() => setSelectedBook(null)} className="absolute top-4 right-4 z-10 p-2 bg-black text-white rounded-full hover:bg-[#c7b967] transition-colors">✕</button>
            <div className="w-full md:w-1/3 bg-gray-50 dark:bg-gray-900 flex items-center justify-center p-8">
               <img src={selectedBook.image} className="shadow-xl max-h-64" alt="Cover" />
            </div>
            <div className="w-full md:w-2/3 p-8 overflow-y-auto">
               <span className="text-xs font-bold text-black bg-[#c7b967] px-2 py-1 rounded uppercase mb-2 inline-block">{selectedBook.category[0]}</span>
               <h2 className="text-3xl font-bold text-black dark:text-white mb-1">{selectedBook.title}</h2>
               <p className="text-gray-500 dark:text-gray-400 italic mb-6">{selectedBook.authors.join(', ')}</p>
               
               <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-8 border-l-2 border-[#c7b967] pl-4">
                  {selectedBook.description?.substring(0, 300)}...
               </p>

               <div className="flex gap-4 mt-8">
                  <button 
                     onClick={(e) => { handleBorrowClick(e, selectedBook); setSelectedBook(null); }}
                     disabled={borrowedBookIds.includes(selectedBook.id)}
                     className={`flex-1 py-4 font-bold rounded-xl text-lg transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl ${
                       borrowedBookIds.includes(selectedBook.id)
                         ? 'bg-gray-300 dark:bg-gray-700 text-gray-500 cursor-not-allowed'
                         : 'bg-black dark:bg-white text-white dark:text-black hover:bg-[#c7b967] dark:hover:bg-[#c7b967] hover:text-black'
                     }`}
                  >
                     {borrowedBookIds.includes(selectedBook.id) ? 'Déjà Emprunté' : 'Emprunter Maintenant'}
                  </button>
                  <button 
                     onClick={() => { handleFavoriteClick(selectedBook); }}
                     className={`px-6 py-4 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-110 shadow-lg hover:shadow-xl ${
                       favorites.some(f => f.id === selectedBook.id)
                         ? 'bg-[#c7b967] text-black hover:bg-[#b0a255]'
                         : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 border-2 border-gray-200 dark:border-gray-700 hover:border-[#c7b967] hover:text-[#c7b967]'
                     }`}
                  >
                     {favorites.some(f => f.id === selectedBook.id) ? '♥ Aimé' : '♡ Aimer'}
                  </button>
               </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default BooksLibrarySection;