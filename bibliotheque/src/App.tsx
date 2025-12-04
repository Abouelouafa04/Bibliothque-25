import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import HomePage from './components/HomePage';
import BooksLibrarySection, { LibraryBook } from './components/BooksLibrarySection';
import MyLoansPage, { Loan } from './components/MyLoansPage';
import FavoritesPage from './components/FavoritesPage';
import RegulationsPage from './components/RegulationsPage';
import ContactPage from './components/ContactPage';
import QRScannerModal from './components/QRScannerModal';

// Mock Initial Data for immediate demonstration
const initialLoans: Loan[] = [
  {
    id: 'L001',
    bookTitle: "Harry Potter et l'École des Sorciers",
    author: "J.K. Rowling",
    coverImage: "https://placehold.co/128x196/111827/c7b967?text=Harry+Potter",
    borrowDate: "2023-10-01",
    dueDate: "2023-10-15",
    status: 'Overdue',
    progress: 100
  },
  {
    id: 'L002',
    bookTitle: "Clean Code",
    author: "Robert C. Martin",
    coverImage: "https://placehold.co/128x196/c7b967/000000?text=Clean+Code",
    borrowDate: "2023-10-10",
    dueDate: "2023-10-24",
    status: 'Active',
    progress: 60
  }
];

const App = () => {
  // Page Navigation State
  const [currentPage, setCurrentPage] = useState('home');
  
  // Auth Modal State (Lifted from Header)
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('signup');

  // QR Scanner State
  const [isQRModalOpen, setIsQRModalOpen] = useState(false);

  // Shared Data State: Loans
  const [loans, setLoans] = useState<Loan[]>(initialLoans);

  // Shared Data State: Favorites
  const [favorites, setFavorites] = useState<LibraryBook[]>([]);

  // Shared Data State: Ratings (New)
  const [userRatings, setUserRatings] = useState<Record<string, number>>({});

  // Theme State
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Effect: Initialize Theme
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDarkMode(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  // Action: Toggle Theme
  const toggleTheme = () => {
    setIsDarkMode(prev => {
      const newMode = !prev;
      if (newMode) {
        document.documentElement.classList.add('dark');
        localStorage.setItem('theme', 'dark');
      } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('theme', 'light');
      }
      return newMode;
    });
  };

  // Helper: Navigate
  const navigateTo = (page: string) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Helper: Auth Modal
  const openAuthModal = (mode: 'login' | 'signup') => {
    setAuthMode(mode);
    setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
  };

  // Action: Borrow a book (Transform LibraryBook -> Loan)
  const addToLoans = (book: LibraryBook) => {
    // Prevent duplicates based on ID logic usually, but here we just push
    const today = new Date();
    const dueDate = new Date();
    dueDate.setDate(today.getDate() + 14); // +14 days loan period

    const newLoan: Loan = {
      id: book.id,
      bookTitle: book.title,
      author: book.authors[0] || 'Auteur Inconnu',
      coverImage: book.image,
      borrowDate: today.toISOString().split('T')[0],
      dueDate: dueDate.toISOString().split('T')[0],
      status: 'Active',
      progress: 0
    };

    setLoans(prev => [newLoan, ...prev]);
  };

  // Action: Return a book
  const returnLoan = (id: string) => {
    setLoans(prev => prev.map(loan => {
      if (loan.id === id) {
        return { ...loan, status: 'Returned', progress: 100 };
      }
      return loan;
    }));
  };

  // Action: Extend a loan
  const extendLoan = (id: string) => {
    setLoans(prev => prev.map(loan => {
      if (loan.id === id) {
        const currentDue = new Date(loan.dueDate);
        currentDue.setDate(currentDue.getDate() + 7); // Add 7 days
        return { 
          ...loan, 
          dueDate: currentDue.toISOString().split('T')[0],
          status: 'Active',
          progress: Math.max(0, loan.progress - 10) // Reduce progress visually
        };
      }
      return loan;
    }));
  };

  // Action: Toggle Favorite
  const toggleFavorite = (book: LibraryBook) => {
    setFavorites(prev => {
      const isExists = prev.some(f => f.id === book.id);
      if (isExists) {
        return prev.filter(f => f.id !== book.id);
      } else {
        return [...prev, book];
      }
    });
  };

  // Action: Remove Favorite (Direct)
  const removeFavorite = (bookId: string) => {
    setFavorites(prev => prev.filter(f => f.id !== bookId));
  };

  // Action: Rate Book (New)
  const handleRateBook = (bookId: string, rating: number) => {
    setUserRatings(prev => ({
      ...prev,
      [bookId]: rating
    }));
  };

  // Derived state: List of currently borrowed book IDs (Active or Overdue)
  const borrowedBookIds = loans
    .filter(l => l.status === 'Active' || l.status === 'Overdue')
    .map(l => l.id);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-black text-gray-900 dark:text-white transition-colors duration-300">
      <Header 
        onNavigate={navigateTo} 
        currentPage={currentPage} 
        favoritesCount={favorites.length}
        isAuthModalOpen={isAuthModalOpen}
        authMode={authMode}
        onOpenAuth={openAuthModal}
        onCloseAuth={closeAuthModal}
        onOpenQR={() => setIsQRModalOpen(true)}
      />
      
      <main className="pt-16">
        {currentPage === 'home' && (
          <HomePage 
            onNavigate={navigateTo} 
            onOpenAuth={openAuthModal}
          />
        )}
        
        {currentPage === 'books' && (
          <BooksLibrarySection 
            borrowedBookIds={borrowedBookIds}
            onBorrow={addToLoans}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
            userRatings={userRatings}
            onRateBook={handleRateBook}
          />
        )}
        
        {currentPage === 'loans' && (
          <MyLoansPage 
            loans={loans} 
            onReturn={returnLoan}
            onExtend={extendLoan}
          />
        )}

        {currentPage === 'favorites' && (
          <FavoritesPage
            favorites={favorites}
            onRemove={removeFavorite}
            onBorrow={addToLoans}
            borrowedBookIds={borrowedBookIds}
          />
        )}

        {currentPage === 'regulations' && (
          <RegulationsPage />
        )}

        {currentPage === 'contact' && (
          <ContactPage />
        )}
      </main>
      
      {isQRModalOpen && (
        <QRScannerModal 
          onClose={() => setIsQRModalOpen(false)}
          onBorrow={(book) => {
             addToLoans(book);
          }}
        />
      )}

      <footer className="bg-black text-white pt-10 pb-4 text-center transition-colors duration-300 border-t border-gray-800">
        <div className="container mx-auto px-4 mb-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            <div>
                <h4 className="font-bold text-lg mb-4 text-[#c7b967]">À propos</h4>
                <p className="text-sm text-gray-400">Une bibliothèque moderne dédiée à la diffusion du savoir et de la culture pour tous, avec élégance.</p>
            </div>
            <div>
                <h4 className="font-bold text-lg mb-4 text-[#c7b967]">Liens Rapides</h4>
                <ul className="text-sm space-y-2 text-gray-400">
                    <li><a href="#" onClick={(e) => {e.preventDefault(); navigateTo('home')}} className="hover:text-[#c7b967] cursor-pointer transition-colors">Accueil</a></li>
                    <li><a href="#" onClick={(e) => {e.preventDefault(); navigateTo('books')}} className="hover:text-[#c7b967] cursor-pointer transition-colors">Catalogue des Livres</a></li>
                    <li><a href="#" onClick={(e) => {e.preventDefault(); navigateTo('loans')}} className="hover:text-[#c7b967] cursor-pointer transition-colors">Mes Emprunts</a></li>
                    <li><a href="#" onClick={(e) => {e.preventDefault(); navigateTo('favorites')}} className="hover:text-[#c7b967] cursor-pointer transition-colors">Ma Liste de Souhaits</a></li>
                    <li><a href="#" onClick={(e) => {e.preventDefault(); navigateTo('regulations')}} className="hover:text-[#c7b967] cursor-pointer transition-colors">Règlement Intérieur</a></li>
                    <li><a href="#" onClick={(e) => {e.preventDefault(); navigateTo('contact')}} className="hover:text-[#c7b967] cursor-pointer transition-colors">Contact & Plan</a></li>
                </ul>
            </div>
            <div>
                <h4 className="font-bold text-lg mb-4 text-[#c7b967]">Contact</h4>
                <p className="text-sm text-gray-400">Email: contact@biblio.com</p>
                <p className="text-sm text-gray-400">Tel: +123 456 789</p>
            </div>
        </div>
        <div className="border-t border-gray-800 pt-4">
             <p className="text-gray-500">&copy; {new Date().getFullYear()} Gestion Du Bibliotheque. Tous droits réservés.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;