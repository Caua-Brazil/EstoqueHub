import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

export default function TableFooter({ 
  startIndex, 
  endIndex, 
  totalItems, 
  currentPage, 
  totalPages, 
  onPrev, 
  onNext 
}) {
  return (
    <div className="px-6 py-4 bg-gray-100 border-t-2 border-gray-200 flex items-center justify-between rounded-b-lg">
        <div className="text-sm text-gray-700 font-normal">
            <span className="font-bold">{startIndex}</span>-
            <span className="font-bold">{endIndex}</span> de 
            <span className="font-normal"> {totalItems}</span>
        </div>
        <div className="flex items-center gap-3">
            <button 
                onClick={onPrev} 
                disabled={currentPage === 1}
                className={`px-3 py-1 text-sm font-medium rounded-md border flex items-center gap-1 ${
                    currentPage === 1 
                    ? 'bg-gray-200 text-gray-500 cursor-not-allowed border-gray-300' 
                    : 'bg-white text-gray-700 border-gray-300 hover:bg-white hover:text-primary-blue shadow-sm'
                }`}
            >
                <FaChevronLeft size={10} /> Anterior
            </button>
            
            <button 
                onClick={onNext} 
                disabled={currentPage === totalPages}
                className={`px-3 py-1 text-sm font-medium rounded-md border flex items-center gap-1 ${
                    currentPage === totalPages 
                    ? 'bg-gray-200 text-gray-500 cursor-not-allowed border-gray-300' 
                    : 'bg-white text-gray-700 border-gray-300 hover:bg-white hover:text-primary-blue shadow-sm'
                }`}
            >
                Próximo <FaChevronRight size={10} />
            </button>
        </div>
    </div>
  );
}