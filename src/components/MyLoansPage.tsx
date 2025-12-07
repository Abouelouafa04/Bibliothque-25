import React, { useState } from 'react';

export interface Loan {
  id: string;
  bookTitle: string;
  author: string;
  coverImage: string;
  borrowDate: string;
  dueDate: string;
  status: 'Active' | 'Overdue' | 'Returned';
  progress: number;
}

interface MyLoansPageProps {
  loans: Loan[];
  onReturn: (id: string) => void;
  onExtend: (id: string) => void;
}

const MyLoansPage = ({ loans, onReturn, onExtend }: MyLoansPageProps) => {
  const [activeTab, setActiveTab] = useState<'Current' | 'History'>('Current');

  const getDaysRemaining = (dueDate: string) => {
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due.getTime() - today.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
  };

  const displayLoans = loans.filter(loan => {
    if (activeTab === 'Current') return loan.status === 'Active' || loan.status === 'Overdue';
    return loan.status === 'Returned';
  });

  const activeCount = loans.filter(l => l.status === 'Active').length;
  const overdueCount = loans.filter(l => l.status === 'Overdue').length;
  const historyCount = loans.filter(l => l.status === 'Returned').length;

  return (
    <div className="min-h-screen bg-white dark:bg-black pt-10 pb-20 transition-colors duration-300">
      <div className="container mx-auto px-4">

        {/* Banner */}
        <div className="relative mb-12 rounded-2xl bg-black dark:bg-[#111] p-10 overflow-hidden text-center border border-gray-800">
          <div className="relative z-10">
             <h1 className="text-4xl font-bold text-white mb-2">Mon Tableau de Bord</h1>
             <p className="text-gray-400 font-light">Suivi de vos emprunts et échéances.</p>
          </div>
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#c7b967] rounded-full blur-[100px] opacity-10"></div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-6 rounded-xl">
               <div className="text-xs font-bold text-gray-500 uppercase">En cours</div>
               <div className="text-4xl font-bold text-black dark:text-white mt-2">{activeCount}</div>
            </div>
            <div className="bg-[#c7b967] text-black p-6 rounded-xl relative overflow-hidden">
               <div className="relative z-10">
                 <div className="text-xs font-bold uppercase opacity-70">Retard</div>
                 <div className="text-4xl font-bold mt-2">{overdueCount}</div>
               </div>
            </div>
            <div className="bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-6 rounded-xl">
               <div className="text-xs font-bold text-gray-500 uppercase">Historique</div>
               <div className="text-4xl font-bold text-black dark:text-white mt-2">{historyCount}</div>
            </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 border-b border-gray-200 dark:border-gray-800 mb-8">
          <button 
            onClick={() => setActiveTab('Current')}
            className={`pb-3 text-sm font-bold border-b-2 transition-colors ${activeTab === 'Current' ? 'border-[#c7b967] text-black dark:text-white' : 'border-transparent text-gray-400 hover:text-black dark:hover:text-white'}`}
          >
            En cours
          </button>
          <button 
             onClick={() => setActiveTab('History')}
             className={`pb-3 text-sm font-bold border-b-2 transition-colors ${activeTab === 'History' ? 'border-[#c7b967] text-black dark:text-white' : 'border-transparent text-gray-400 hover:text-black dark:hover:text-white'}`}
          >
            Historique
          </button>
        </div>

        {/* List */}
        <div className="space-y-4">
           {displayLoans.length === 0 ? (
             <div className="text-center py-20 bg-gray-50 dark:bg-gray-900 rounded-xl">
                <p className="text-gray-500">Aucun emprunt.</p>
             </div>
           ) : (
             displayLoans.map(loan => {
               const daysLeft = getDaysRemaining(loan.dueDate);
               const isOverdue = daysLeft < 0 && loan.status !== 'Returned';

               return (
                <div key={loan.id} className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl p-6 flex flex-col md:flex-row gap-6 hover:border-[#c7b967] dark:hover:border-[#c7b967] transition-colors">
                  <div className="w-full md:w-24 h-32 bg-gray-200 flex-shrink-0 rounded-lg overflow-hidden">
                     <img src={loan.coverImage} alt={loan.bookTitle} className="w-full h-full object-cover grayscale" />
                  </div>

                  <div className="flex-grow">
                     <div className="flex justify-between items-start mb-2">
                        <div>
                           <h3 className="font-bold text-lg text-black dark:text-white">{loan.bookTitle}</h3>
                           <p className="text-sm text-gray-500">{loan.author}</p>
                        </div>
                        {activeTab === 'Current' && (
                          <span className={`text-xs font-bold px-2 py-1 rounded ${isOverdue ? 'bg-black text-white' : 'bg-[#c7b967] text-black'}`}>
                            {isOverdue ? 'Retard' : `${daysLeft}j restants`}
                          </span>
                        )}
                     </div>

                     {activeTab === 'Current' && (
                        <div className="w-full bg-gray-100 dark:bg-gray-800 rounded-full h-1.5 mt-4 mb-6 overflow-hidden">
                           <div className={`h-full ${isOverdue ? 'bg-red-500' : 'bg-[#c7b967]'}`} style={{ width: `${Math.min(100, loan.progress)}%` }}></div>
                        </div>
                     )}

                     {activeTab === 'Current' && (
                        <div className="flex gap-3">
                           <button onClick={() => onReturn(loan.id)} className="px-4 py-2 bg-black dark:bg-white text-white dark:text-black text-sm font-bold rounded-lg hover:opacity-80">Retourner</button>
                           {!isOverdue && <button onClick={() => onExtend(loan.id)} className="px-4 py-2 border border-gray-300 dark:border-gray-700 text-sm font-bold rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 text-black dark:text-white">Prolonger</button>}
                        </div>
                     )}
                  </div>
                </div>
               );
             })
           )}
        </div>
      </div>
    </div>
  );
};

export default MyLoansPage;