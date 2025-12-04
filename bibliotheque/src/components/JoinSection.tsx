import React from 'react';

interface JoinSectionProps {
  onOpenAuth: (mode: 'login' | 'signup') => void;
}

const JoinSection = ({ onOpenAuth }: JoinSectionProps) => {
  return (
    <section className="relative py-24 overflow-hidden bg-white dark:bg-black">
      {/* Decorative Gold Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#c7b967] rounded-full blur-[150px] opacity-5 dark:opacity-10"></div>
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-[#c7b967] rounded-full blur-[100px] opacity-5 dark:opacity-5"></div>
      
      <div className="container mx-auto px-4 relative z-10 text-center">
        <div className="max-w-4xl mx-auto">
          <span className="inline-block py-1 px-3 rounded-full bg-gray-100 dark:bg-white/10 text-[#c7b967] text-sm font-semibold mb-6 border border-[#c7b967]/30 backdrop-blur-sm">
            Rejoignez-nous aujourd'hui
          </span>
          
          <h2 className="text-4xl md:text-6xl font-extrabold text-black dark:text-white mb-6 leading-tight">
            Prêt à explorer un univers <br/> <span className="text-[#c7b967]">d'élégance</span> ?
          </h2>
          
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-10 leading-relaxed max-w-2xl mx-auto font-light">
            Devenez membre et accédez à une collection exclusive, des événements privés et une communauté passionnée.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button 
              onClick={() => onOpenAuth('signup')}
              className="px-10 py-4 bg-[#c7b967] text-black font-bold rounded-full shadow-lg hover:bg-[#b0a255] hover:shadow-[#c7b967]/20 transform hover:-translate-y-1 transition-all duration-300 flex items-center text-lg"
            >
              <span>Devenir Membre</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default JoinSection;