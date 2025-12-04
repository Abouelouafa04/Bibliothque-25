import React from 'react';

const LoginSection = () => {
  return (
    <section className="py-20 bg-gray-50 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-5 pointer-events-none">
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-purple-300 mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
        <div className="absolute top-0 -right-4 w-96 h-96 rounded-full bg-blue-300 mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
      </div>

      <div className="container mx-auto px-4 text-center relative z-10">
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-12 tracking-wide">
          Se connecter
        </h2>

        <div className="flex flex-col md:flex-row justify-center items-center gap-6 max-w-4xl mx-auto">
          {/* Staff Login Button */}
          <button className="group w-full md:w-auto min-w-[280px] relative px-8 py-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full transition-all duration-300 ease-out shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center justify-center overflow-hidden">
            <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out"></span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 transition-transform group-hover:rotate-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11.536 11H10v2h2v2h2v2l1.464-1.464A6 6 0 0121 9z" />
            </svg>
            <span className="font-semibold text-lg tracking-wide">Connexion du personnel</span>
          </button>

          {/* Members Login Button */}
          <button className="group w-full md:w-auto min-w-[280px] relative px-8 py-4 bg-blue-500 hover:bg-blue-600 text-white rounded-full transition-all duration-300 ease-out shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center justify-center overflow-hidden">
            <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out"></span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 transition-transform group-hover:scale-110" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            <span className="font-semibold text-lg tracking-wide">Connexion des membres</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default LoginSection;