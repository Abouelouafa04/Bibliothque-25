import React from 'react';

const testimonials = [
  { id: 1, name: "Sarah L.", role: "Membre", avatar: "https://placehold.co/100x100/black/white?text=S", rating: 5, comment: "Le design minimaliste est apaisant. Une vraie réussite." },
  { id: 2, name: "Thomas V.", role: "Étudiant", avatar: "https://placehold.co/100x100/gray/white?text=T", rating: 5, comment: "Efficace et beau. Je trouve mes livres en deux clics." },
  { id: 3, name: "Marie C.", role: "Chercheuse", avatar: "https://placehold.co/100x100/c7b967/black?text=M", rating: 4, comment: "L'interface sombre est parfaite pour mes recherches nocturnes." }
];

const TestimonialsSection = () => {
  return (
    <section className="py-24 bg-gray-50 dark:bg-black overflow-hidden relative">
      
      {/* Glow Effects */}
      <div className="absolute inset-0 pointer-events-none">
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#c7b967] rounded-full blur-[150px] opacity-0 dark:opacity-10 mix-blend-overlay"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-black dark:text-white mb-4">La Communauté</h2>
          <div className="w-12 h-1 bg-black dark:bg-[#c7b967] mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((review) => (
            <div key={review.id} className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-lg border border-transparent hover:border-black dark:hover:border-[#c7b967] transition-colors duration-500">
              <div className="flex items-center gap-4 mb-6">
                <img src={review.avatar} alt={review.name} className="w-12 h-12 rounded-full object-cover grayscale" />
                <div>
                  <h4 className="font-bold text-black dark:text-white">{review.name}</h4>
                  <p className="text-xs text-gray-500 uppercase">{review.role}</p>
                </div>
              </div>
              <p className="text-gray-600 dark:text-gray-300 italic mb-4">"{review.comment}"</p>
              <div className="flex text-[#c7b967]">
                 {[...Array(5)].map((_, i) => <span key={i} className={i < review.rating ? "opacity-100" : "opacity-20 text-gray-400"}>★</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;