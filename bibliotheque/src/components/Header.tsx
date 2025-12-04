import React, { useState, useEffect } from 'react';

interface HeaderProps {
  onNavigate: (page: string) => void;
  currentPage: string;
  favoritesCount?: number;
  isAuthModalOpen: boolean;
  authMode: 'login' | 'signup';
  onOpenAuth: (mode: 'login' | 'signup') => void;
  onCloseAuth: () => void;
  onOpenQR?: () => void;
}

const Header = ({ 
  onNavigate, 
  currentPage, 
  favoritesCount = 0,
  isAuthModalOpen,
  authMode,
  onOpenAuth,
  onCloseAuth,
  onOpenQR
}: HeaderProps) => {

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMobileNavigate = (page: string) => {
    onNavigate(page);
    setIsMobileMenuOpen(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCloseAuth();
  };

  // --- Styles Helper ---
  const getLinkClass = (pageName: string, isMobile = false) => {
    const isActive = currentPage === pageName;
    const base = isMobile 
      ? "flex items-center gap-3 px-4 py-3 rounded-xl text-lg font-medium transition-colors"
      : "group flex items-center gap-2 font-medium transition-colors relative cursor-pointer text-sm tracking-wide";
    
    // Desktop: Light Mode -> Black text / Dark Mode -> White text. Gold accent on hover/active.
    const colors = isMobile
      ? isActive ? "bg-[#c7b967] text-black" : "text-gray-600 hover:bg-gray-50 hover:text-black dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white"
      : isActive ? "text-[#c7b967]" : "text-gray-500 hover:text-black dark:text-gray-400 dark:hover:text-white";

    return `${base} ${colors}`;
  };

  const getUnderlineClass = (pageName: string) => {
    const isActive = currentPage === pageName;
    return `absolute -bottom-2 left-0 h-0.5 bg-[#c7b967] transition-all duration-300 ${isActive ? 'w-full' : 'w-0 group-hover:w-full'}`;
  };

  return (
    <>
      {/* --- Main Header --- */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
        ? 'bg-white/95 dark:bg-black/95 backdrop-blur-lg shadow-xl py-3 border-b border-gray-200 dark:border-gray-700' 
        : 'bg-white dark:bg-black py-4 border-b border-gray-100 dark:border-gray-800'
      }`}>
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            
            {/* Brand/Logo */}
            <div onClick={() => handleMobileNavigate('home')} className="flex items-center gap-3 group cursor-pointer z-50 relative">
              <div className="bg-[#c7b967] text-white p-2 rounded-lg shadow-sm group-hover:rotate-3 transition-transform duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold text-black dark:text-white tracking-tight leading-none">Bibliothèque</span>
              </div>
            </div>

            {/* Desktop Navigation & Auth */}
            <div className="hidden lg:flex items-center gap-8">
              <nav className="flex items-center gap-8">
                <a onClick={(e) => { e.preventDefault(); onNavigate('books'); }} className={getLinkClass('books')}>
                  LIVRES <span className={getUnderlineClass('books')}></span>
                </a>
                <a onClick={(e) => { e.preventDefault(); onNavigate('loans'); }} className={getLinkClass('loans')}>
                  EMPRUNTS <span className={getUnderlineClass('loans')}></span>
                </a>
                <a onClick={(e) => { e.preventDefault(); onNavigate('favorites'); }} className={getLinkClass('favorites')}>
                  <div className="relative flex items-center gap-1">
                    <span>FAVORIS</span>
                    {favoritesCount > 0 && (
                      <span className="bg-[#c7b967] text-black text-[10px] font-bold h-4 w-4 flex items-center justify-center rounded-full">
                        {favoritesCount}
                      </span>
                    )}
                  </div>
                  <span className={getUnderlineClass('favorites')}></span>
                </a>

                {/* Support Dropdown */}
                <div className="relative group">
                  <button className={`flex items-center gap-1 font-medium transition-colors focus:outline-none text-sm tracking-wide ${currentPage === 'regulations' || currentPage === 'contact' ? 'text-[#c7b967]' : 'text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white'}`}>
                    <span>SUPPORT</span>
                    <svg className="w-3 h-3 transition-transform duration-300 group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                    </svg>
                  </button>
                  <div className="absolute right-0 mt-4 w-56 bg-white dark:bg-black rounded-xl shadow-xl ring-1 ring-black/5 dark:ring-white/10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform origin-top-right translate-y-2 group-hover:translate-y-0 overflow-hidden z-50 p-2">
                     <a onClick={(e) => { e.preventDefault(); onNavigate('regulations'); }} className="block px-4 py-3 text-sm text-gray-700 dark:text-gray-300 hover:bg-[#c7b967] hover:text-black rounded-lg transition-colors cursor-pointer font-medium">
                       Règlement
                     </a>
                     <a onClick={(e) => { e.preventDefault(); onNavigate('contact'); }} className="block px-4 py-3 text-sm text-gray-700 dark:text-gray-300 hover:bg-[#c7b967] hover:text-black rounded-lg transition-colors cursor-pointer font-medium">
                       Contactez-Nous
                     </a>
                  </div>
                </div>
              </nav>

              <div className="h-6 w-px bg-gray-200 dark:bg-gray-800"></div>

              <div className="flex items-center gap-3">
                  {/* QR Code Scan Button */}
                  <button 
                    onClick={onOpenQR}
                    className="p-2 text-gray-500 hover:text-black dark:text-gray-400 dark:hover:text-white transition-colors"
                    title="Scanner un QR Code"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z"></path>
                    </svg>
                  </button>

                  <button onClick={() => onOpenAuth('login')} className="text-sm font-bold text-black dark:text-white hover:text-[#c7b967] dark:hover:text-[#c7b967] transition-colors px-4">Connexion</button>
                  <button onClick={() => onOpenAuth('signup')} className="px-5 py-2 bg-black dark:bg-white text-white dark:text-black text-sm font-bold rounded-full shadow-lg hover:bg-[#c7b967] hover:text-black dark:hover:bg-[#c7b967] transition-all duration-300">Inscription</button>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex lg:hidden items-center gap-3">
                <button 
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className="text-black dark:text-white focus:outline-none p-2 rounded-lg transition-colors z-50"
                >
                  {isMobileMenuOpen ? (
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                  ) : (
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
                  )}
                </button>
            </div>
          </div>
        </div>
      </header>

      {/* --- Mobile Menu Overlay --- */}
      <div className={`fixed inset-0 bg-white/95 dark:bg-black/95 backdrop-blur-xl z-40 lg:hidden transition-all duration-300 ${isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}`}>
         <div className="container mx-auto px-4 pt-24 pb-8 flex flex-col h-full overflow-y-auto">
            <nav className="flex flex-col gap-2 mb-8">
               <a onClick={() => handleMobileNavigate('home')} className={getLinkClass('home', true)}>Accueil</a>
               <a onClick={() => handleMobileNavigate('books')} className={getLinkClass('books', true)}>Livres</a>
               <a onClick={() => handleMobileNavigate('loans')} className={getLinkClass('loans', true)}>Mes Emprunts</a>
               <a onClick={() => handleMobileNavigate('favorites')} className={getLinkClass('favorites', true)}>
                  <span>Favoris</span>
                  {favoritesCount > 0 && <span className="px-2 py-0.5 bg-[#c7b967] text-black text-xs font-bold rounded-full ml-2">{favoritesCount}</span>}
               </a>
               <div className="h-px bg-gray-100 dark:bg-gray-800 my-4"></div>
               <a onClick={() => { setIsMobileMenuOpen(false); if(onOpenQR) onOpenQR(); }} className="flex items-center gap-3 px-4 py-3 rounded-xl text-lg font-medium transition-colors text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z"></path></svg>
                  Scanner un code
               </a>
               <a onClick={() => handleMobileNavigate('regulations')} className={getLinkClass('regulations', true)}>Règlement</a>
               <a onClick={() => handleMobileNavigate('contact')} className={getLinkClass('contact', true)}>Contact</a>
            </nav>

            <div className="mt-auto space-y-4">
               <button onClick={() => { setIsMobileMenuOpen(false); onOpenAuth('signup'); }} className="w-full py-4 bg-black dark:bg-white text-white dark:text-black font-bold rounded-xl shadow-lg">
                  Créer un compte
               </button>
               <button onClick={() => { setIsMobileMenuOpen(false); onOpenAuth('login'); }} className="w-full py-4 border border-gray-200 dark:border-gray-800 text-black dark:text-white font-bold rounded-xl">
                  Se connecter
               </button>
            </div>
         </div>
      </div>

      {/* --- Auth Modal --- */}
      {isAuthModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
           <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onCloseAuth}></div>
           <div className="bg-white dark:bg-black rounded-3xl shadow-2xl w-full max-w-md overflow-hidden relative z-10 border border-gray-100 dark:border-gray-800 flex flex-col">
              <div className="p-8 text-center">
                 <h2 className="text-2xl font-bold text-black dark:text-white mb-2">{authMode === 'signup' ? 'Bienvenue' : 'Bon retour'}</h2>
                 <p className="text-gray-500 mb-8 text-sm">Entrez vos coordonnées pour continuer</p>
                 <form className="space-y-4" onSubmit={handleSubmit}>
                    {authMode === 'signup' && <input type="text" placeholder="Nom complet" className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 outline-none focus:border-[#c7b967] dark:focus:border-[#c7b967] transition-colors text-black dark:text-white" required />}
                    <input type="email" placeholder="Adresse Email" className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 outline-none focus:border-[#c7b967] dark:focus:border-[#c7b967] transition-colors text-black dark:text-white" required />
                    <input type="password" placeholder="Mot de passe" className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 outline-none focus:border-[#c7b967] dark:focus:border-[#c7b967] transition-colors text-black dark:text-white" required />
                    <button className="w-full py-3 bg-[#c7b967] text-black font-bold rounded-xl hover:opacity-90 transition-opacity shadow-lg">Valider</button>
                 </form>
                 <div className="mt-6 text-sm text-gray-500">
                    {authMode === 'signup' ? <>Déjà membre ? <button onClick={() => onOpenAuth('login')} className="text-black dark:text-white font-bold underline decoration-[#c7b967]">Connexion</button></> : <>Pas de compte ? <button onClick={() => onOpenAuth('signup')} className="text-black dark:text-white font-bold underline decoration-[#c7b967]">Inscription</button></>}
                 </div>
              </div>
              <button onClick={onCloseAuth} className="absolute top-4 right-4 text-gray-400 hover:text-black dark:hover:text-white">
                 <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
              </button>
           </div>
        </div>
      )}
    </>
  );
};

export default Header;