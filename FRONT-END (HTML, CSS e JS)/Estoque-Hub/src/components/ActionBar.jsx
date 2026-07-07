import { FaPlus, FaSearch } from 'react-icons/fa';

export default function ActionBar({ 
  searchTerm, 
  onSearchChange, 
  onButtonClick, 
  buttonLabel, 
  placeholder 
}) {
  return (
    <div className="bg-white p-3 rounded-lg shadow mb-6 flex flex-col md:flex-row gap-4 items-center">
      
      {/* Input de Pesquisa */}
      <div className="relative flex-1 w-full">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
              <FaSearch />
          </div>
          <input 
              type="text" 
              placeholder={placeholder} 
              value={searchTerm} 
              onChange={onSearchChange} 
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-blue outline-none transition shadow-sm" 
          />
      </div>

      {/* Botão de Ação */}
      <button 
          onClick={onButtonClick} 
          className="bg-primary-blue text-white px-6 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-800 transition shadow-md whitespace-nowrap font-medium"
      >
        <FaPlus /> {buttonLabel}
      </button>
    </div>
  );
}