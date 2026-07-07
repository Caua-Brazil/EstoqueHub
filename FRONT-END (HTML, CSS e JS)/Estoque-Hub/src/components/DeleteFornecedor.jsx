import { FaExclamationTriangle } from 'react-icons/fa';

export default function DeleteFornecedorModal({ isOpen, onClose, onConfirm, fornecedorName }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-[60] backdrop-blur-sm">
        <div className="bg-white p-6 rounded-xl w-full max-w-sm shadow-2xl text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 text-red-600">
                <FaExclamationTriangle size={30} />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Excluir Fornecedor?</h3>
            <p className="text-gray-500 mb-6">
                Tem certeza que deseja excluir <strong>"{fornecedorName}"</strong>? <br/>
                Esta ação não pode ser desfeita.
            </p>
            <div className="flex justify-center gap-3">
                <button 
                    onClick={onClose} 
                    className="px-5 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 font-medium transition"
                >
                    Cancelar
                </button>
                <button 
                    onClick={onConfirm} 
                    className="px-5 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 font-medium transition shadow-lg"
                >
                    Excluir
                </button>
            </div>
        </div>
    </div>
  );
}