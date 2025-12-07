import React from 'react';

const ContactPage = () => {
  return (
    <div className="min-h-screen bg-white dark:bg-black pb-20 transition-colors duration-300">
      <section className="bg-black text-white py-20 px-4 text-center">
         <h1 className="text-5xl font-bold mb-4">Contact</h1>
         <div className="w-16 h-1 bg-[#c7b967] mx-auto"></div>
      </section>

      <section className="container mx-auto px-4 -mt-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           <div className="bg-white dark:bg-gray-900 p-8 rounded-xl shadow-xl text-center border border-gray-100 dark:border-gray-800">
              <div className="font-bold text-lg mb-2 text-black dark:text-white">Email</div>
              <div className="text-gray-500">hello@biblio.com</div>
           </div>
           <div className="bg-white dark:bg-gray-900 p-8 rounded-xl shadow-xl text-center border border-gray-100 dark:border-gray-800">
              <div className="font-bold text-lg mb-2 text-black dark:text-white">Téléphone</div>
              <div className="text-gray-500">+212 6123456</div>
           </div>
           <div className="bg-white dark:bg-gray-900 p-8 rounded-xl shadow-xl text-center border border-gray-100 dark:border-gray-800">
              <div className="font-bold text-lg mb-2 text-black dark:text-white">Visite</div>
              <div className="text-gray-500">Casa, Maroc</div>
           </div>
        </div>

        <div className="max-w-2xl mx-auto mt-16">
           <form className="space-y-6">
              <input type="text" placeholder="Nom" className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-4 rounded-lg outline-none focus:border-[#c7b967] dark:focus:border-[#c7b967] text-black dark:text-white" />
              <input type="email" placeholder="Email" className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-4 rounded-lg outline-none focus:border-[#c7b967] dark:focus:border-[#c7b967] text-black dark:text-white" />
              <textarea rows={4} placeholder="Message" className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-4 rounded-lg outline-none focus:border-[#c7b967] dark:focus:border-[#c7b967] text-black dark:text-white"></textarea>
              <button className="w-full py-4 bg-black dark:bg-white text-white dark:text-black font-bold rounded-lg hover:bg-[#c7b967] hover:text-black dark:hover:bg-[#c7b967] transition-colors">Envoyer</button>
           </form>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;