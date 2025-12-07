import React, { useState, useEffect } from 'react';
import { LibraryBook } from './BooksLibrarySection';

interface QRScannerModalProps {
  onClose: () => void;
  onBorrow: (book: LibraryBook) => void;
}

const QRScannerModal = ({ onClose, onBorrow }: QRScannerModalProps) => {
  const [scanning, setScanning] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
       setScanning(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed inset-0 z-[100] bg-black flex items-center justify-center">
      <button onClick={onClose} className="absolute top-6 right-6 text-white text-xl">✕</button>
      
      {scanning ? (
         <div className="text-center">
            <div className="w-64 h-64 border-2 border-[#c7b967] relative rounded-xl overflow-hidden mb-4">
               <div className="absolute top-0 left-0 w-full h-1 bg-[#c7b967] animate-[scan_2s_infinite]"></div>
            </div>
            <p className="text-gray-400 font-mono text-sm">Scanning...</p>
            <style>{`@keyframes scan { 0% { top: 0 } 100% { top: 100% } }`}</style>
         </div>
      ) : (
         <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl max-w-sm w-full text-center">
            <h3 className="text-xl font-bold text-black dark:text-white mb-2">Livre Détecté</h3>
            <div className="h-32 bg-gray-200 mb-4 rounded-lg"></div>
            <button onClick={() => { onBorrow({ id: 'scan', title: 'Scanned Book', authors: ['Unknown'], image: '', description: '', category: [], pageCount: 0, publisher: '', publishedDate: '' }); onClose(); }} className="w-full py-3 bg-black dark:bg-[#c7b967] text-white dark:text-black font-bold rounded-lg">Confirmer</button>
         </div>
      )}
    </div>
  );
};

export default QRScannerModal;