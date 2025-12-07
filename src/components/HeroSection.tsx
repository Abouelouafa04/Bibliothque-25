import React from 'react';

const HeroSection = () => {
  return (
    <section className="relative bg-white dark:bg-black pt-4 pb-6 lg:pt-8 lg:pb-12 overflow-hidden transition-colors duration-300">
      
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-[#c7b967] dark:bg-[#c7b967]/10 rounded-full blur-[100px] opacity-40"></div>
        <div className="absolute bottom-0 left-0 w-[40%] h-[40%] bg-gray-200 dark:bg-gray-800 rounded-full blur-[100px] opacity-40"></div>
      </div>

      <div className="container mx-auto px-4 lg:px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-20">
          
          {/* Left: Typography */}
          <div className="w-full lg:w-1/2 text-center lg:text-left space-y-6 lg:space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 py-2 px-4 rounded-full bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-sm text-gray-600 dark:text-gray-300 text-[10px] lg:text-xs font-bold tracking-widest uppercase">
                <span className="w-2 h-2 rounded-full bg-[#c7b967] animate-pulse"></span>
                Système de Gestion 2.0
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-black dark:text-white tracking-tight leading-[1.1]">
                Gérez vos lectures <br />
                <span className="text-[#c7b967]">
                  avec élégance.
                </span>
              </h1>
              <p className="text-base sm:text-lg text-gray-500 dark:text-gray-400 font-medium max-w-lg mx-auto lg:mx-0 leading-relaxed">
                Une plateforme centralisée et minimaliste pour explorer notre catalogue, suivre vos emprunts en temps réel et découvrir de nouveaux horizons.
              </p>
            </div>
          </div>

          {/* Right: Services Composition */}
          <div className="w-full lg:w-1/2 relative h-[350px] sm:h-[400px] lg:h-[500px] flex items-center justify-center mt-4 lg:mt-0">
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] border border-gray-100 dark:border-gray-800 rounded-full opacity-50"></div>
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] sm:w-[350px] h-[200px] sm:h-[350px] border border-gray-100 dark:border-gray-800 rounded-full opacity-50"></div>

             <div className="absolute top-4 lg:top-20 left-2 lg:left-10 bg-white dark:bg-gray-900 p-4 lg:p-5 rounded-3xl shadow-xl border border-gray-50 dark:border-gray-800 max-w-[180px] lg:max-w-[220px] animate-float-slow z-20">
                <div className="w-10 h-10 lg:w-12 lg:h-12 bg-[#c7b967]/20 rounded-2xl flex items-center justify-center text-[#c7b967] mb-3">
                   <svg className="w-5 h-5 lg:w-6 lg:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>
                </div>
                <h3 className="font-bold text-black dark:text-white text-sm lg:text-lg">Catalogue</h3>
                <p className="text-[10px] lg:text-xs text-gray-500 dark:text-gray-400 mt-1">Accès instantané.</p>
             </div>

             <div className="absolute top-1/2 right-2 lg:right-4 -translate-y-1/2 bg-black dark:bg-[#c7b967] p-4 lg:p-5 rounded-3xl shadow-xl border border-gray-800 dark:border-[#c7b967] max-w-[200px] lg:max-w-[240px] animate-float-medium z-30">
                <div className="flex justify-between items-start mb-3">
                   <div className="w-10 h-10 lg:w-12 lg:h-12 bg-white/20 rounded-2xl flex items-center justify-center text-white dark:text-black">
                      <svg className="w-5 h-5 lg:w-6 lg:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                   </div>
                   <span className="px-2 py-1 bg-[#c7b967] dark:bg-black text-black dark:text-[#c7b967] text-[10px] font-bold rounded-full">Actif</span>
                </div>
                <h3 className="font-bold text-white dark:text-black text-sm lg:text-lg">Gestion Simplifiée</h3>
                <p className="text-[10px] lg:text-xs text-gray-400 dark:text-black/70 mt-1">Suivez vos retours.</p>
             </div>

             <div className="absolute bottom-4 lg:bottom-20 left-6 lg:left-20 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md p-3 lg:p-4 rounded-3xl shadow-lg border border-white dark:border-gray-700 max-w-[160px] lg:max-w-[200px] animate-float-fast z-10 flex items-center gap-3">
                <div className="w-8 h-8 lg:w-10 lg:h-10 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center text-[#c7b967] flex-shrink-0">
                   <svg className="w-4 h-4 lg:w-5 lg:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
                </div>
                <div>
                   <h3 className="font-bold text-black dark:text-white text-xs lg:text-sm">Favoris</h3>
                   <p className="text-[9px] lg:text-[10px] text-gray-500 dark:text-gray-400">Ma liste</p>
                </div>
             </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full leading-none z-20">
        <svg className="relative block w-full h-[50px] lg:h-[100px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" opacity=".25" className="fill-gray-50 dark:fill-gray-900 transition-colors duration-300"></path>
            <path d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z" opacity=".5" className="fill-gray-50 dark:fill-gray-900 transition-colors duration-300"></path>
            <path d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z" className="fill-gray-50 dark:fill-gray-900 transition-colors duration-300"></path>
        </svg>
      </div>

      <style>{`
        @keyframes float-slow { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-20px); } }
        @keyframes float-medium { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-15px); } }
        @keyframes float-fast { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-10px); } }
        .animate-float-slow { animation: float-slow 6s ease-in-out infinite; }
        .animate-float-medium { animation: float-medium 5s ease-in-out infinite; }
        .animate-float-fast { animation: float-fast 4s ease-in-out infinite; }
      `}</style>
    </section>
  );
};

export default HeroSection;