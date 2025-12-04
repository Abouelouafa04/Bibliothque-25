import React from 'react';
import { LibraryBook } from './BooksLibrarySection';

interface FavoritesPageProps {
  favorites: LibraryBook[];
  onRemove: (bookId: string) => void;
  onBorrow: (book: LibraryBook) => void;
  borrowedBookIds: string[];
}

const FavoritesPage = ({ favorites, onRemove, onBorrow, borrowedBookIds }: FavoritesPageProps) => {
  return (
    <div className="min-h-screen bg-white dark:bg-black pt-10 pb-20 transition-colors duration-300">
      <div className="container mx-auto px-4">
        
        <div className="relative mb-10 rounded-3xl overflow-hidden shadow-2xl bg-black group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#c7b967] rounded-full blur-[100px] opacity-20"></div>
          <div className="relative z-10 px-6 py-12 text-center">
            <h1 className="text-4xl font-bold text-white mb-2">Liste de Souhaits</h1>
            <p className="text-gray-400 font-light">Votre collection personnelle.</p>
          </div>
        </div>

        {favorites.length === 0 ? (
          <div className="text-center py-24 bg-gray-50 dark:bg-gray-900 rounded-2xl">
             <div className="text-4xl mb-4 text-[#c7b967]">♥</div>
             <p className="text-gray-500">Votre liste est vide.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {favorites.map(book => {
               const isBorrowed = borrowedBookIds.includes(book.id);
               return (
                <div key={book.id} className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl overflow-hidden hover:border-[#c7b967] dark:hover:border-[#c7b967] transition-all duration-300 transform hover:shadow-xl hover:-translate-y-1 group">
                  <div className="h-56 bg-gray-100 dark:bg-gray-800 overflow-hidden relative shadow-md group-hover:shadow-lg transition-all">
                     <img src={book.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt={book.title} />
                     <button onClick={() => onRemove(book.id)} className="absolute top-3 right-3 bg-black/80 hover:bg-[#c7b967] text-white hover:text-black w-8 h-8 rounded-full flex items-center justify-center font-bold transition-all duration-300 shadow-md hover:shadow-lg">✕</button>
                  </div>
                  <div className="p-6">
                     <h3 className="font-bold text-lg text-black dark:text-white mb-1 line-clamp-2">{book.title}</h3>
                     <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">{book.authors[0]}</p>
                     <button 
                        onClick={() => onBorrow(book)}
                        disabled={isBorrowed}
                        className={`w-full py-3 text-sm font-bold rounded-lg transition-all duration-300 transform shadow-md hover:shadow-lg ${
                           isBorrowed 
                           ? 'bg-gray-200 dark:bg-gray-800 text-gray-400 cursor-not-allowed' 
                           : 'bg-black dark:bg-white text-white dark:text-black hover:bg-[#c7b967] dark:hover:bg-[#c7b967] hover:text-black hover:-translate-y-0.5'
                        }`}
                     >
                        {isBorrowed ? 'Déjà emprunté' : 'Emprunter'}
                     </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default FavoritesPage;