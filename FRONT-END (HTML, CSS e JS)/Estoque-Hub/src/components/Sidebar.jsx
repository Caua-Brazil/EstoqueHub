import { FaBox, FaTruck } from 'react-icons/fa';
import logo from "../assets/logo.png"
// Nota: Removi o import da logo para garantir que o código rode. 
// Você pode adicionar a logo depois, usando a técnica da pasta public.

export default function Sidebar({ activeTab, setActiveTab }) {
  return (
    // Reconstrução do aside com as classes originais
    <aside className="w-64 bg-gray-900 text-white flex flex-col shadow-lg"> 
        
        {/* ÁREA DA LOGO (Com texto, para segurança) */}
        <div className="h-25 flex items-center justify-center border-b border-gray-700 p-4">
           <img src={logo} alt="logo" className="h-15 w-auto object-contain"/>
        </div>

        {/* NAVEGAÇÃO */}
        <nav className="flex-1 mt-6 px-4 space-y-2">
          
          <button
            onClick={() => setActiveTab('items')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded transition-colors ${
              activeTab === 'items' ? 'bg-primary-blue text-white' : 'text-gray-400 hover:bg-gray-800'
            }`}
          >
            <FaBox />
            <span>Itens de Estoque</span>
          </button>

          <button
            onClick={() => setActiveTab('suppliers')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded transition-colors ${
              activeTab === 'suppliers' ? 'bg-primary-blue text-white' : 'text-gray-400 hover:bg-gray-800'
            }`}
          >
            <FaTruck />
            <span>Fornecedores</span>
          </button>
        </nav>

        {/* RODAPÉ */}
        <div className="p-4 border-t border-gray-700 text-xs text-gray-500 text-center">
          Cauã Brazil - Avaliação
        </div>
      </aside>
  );
}