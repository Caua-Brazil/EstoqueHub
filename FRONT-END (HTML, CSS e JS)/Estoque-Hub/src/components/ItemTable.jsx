import { 
  FaExclamationTriangle, FaBoxOpen, FaCheckCircle 
} from 'react-icons/fa';
import AcaoMenu from './AcaoMenu';

export default function ItemTable({ 
  items, 
  loading, 
  onEdit, 
  onDelete, 
  formatCurrency, 
  formatDate, 
  getNomeFornecedor 
}) {

  const getStatusBadge = (quantity) => {
    const qtd = parseInt(quantity);
    if (qtd === 0) return <span className="px-3 py-1 rounded-full text-xs font-bold bg-red-100 text-red-700 flex items-center gap-1 w-fit"><FaExclamationTriangle /> Sem Estoque</span>;
    if (qtd <= 15) return <span className="px-3 py-1 rounded-full text-xs font-bold bg-yellow-100 text-yellow-700 flex items-center gap-1 w-fit"><FaBoxOpen /> Baixo Estoque</span>;
    return <span className="px-3 py-1 rounded-full text-xs font-bold bg-green-100 text-green-700 flex items-center gap-1 w-fit"><FaCheckCircle /> Em Estoque</span>;
  };

  return (
    // MUDANÇA: Removi bg-white, shadow, rounded e border daqui.
    // Deixei apenas o overflow-x-auto para a rolagem funcionar no mobile.
    <div className="overflow-x-auto w-full">
        <table className="min-w-full table-fixed divide-y divide-gray-200">
        
        {/* Cabeçalho cinza claro */}
        <thead className="bg-gray-100">
            <tr>
            <th className="w-[20%] px-6 py-3 text-left text-xs font-bold text-gray-700 uppercase">Nome</th>
            <th className="w-[15%] px-6 py-3 text-left text-xs font-bold text-gray-700 uppercase">Categoria</th>
            <th className="w-[8%]  px-6 py-3 text-left text-xs font-bold text-gray-700 uppercase">Qtd.</th>
            <th className="w-[12%] px-6 py-3 text-left text-xs font-bold text-gray-700 uppercase">Preço</th>
            <th className="w-[15%] px-6 py-3 text-left text-xs font-bold text-gray-700 uppercase">Fornecedor</th>
            <th className="w-[15%] px-6 py-3 text-left text-xs font-bold text-gray-700 uppercase">Data</th>
            <th className="w-[15%] px-6 py-3 text-left text-xs font-bold text-gray-700 uppercase">Status</th>
            <th className="w-[8%]  px-6 py-3 text-right text-xs font-bold text-gray-700 uppercase">Ações</th>
            </tr>
        </thead>
        
        <tbody className="bg-white divide-y divide-gray-200">
            {loading ? ( <tr><td colSpan="8" className="px-6 py-4 text-center">Carregando...</td></tr> ) : 
            items.length === 0 ? ( <tr><td colSpan="8" className="px-6 py-4 text-center text-gray-500">Nenhum item encontrado.</td></tr> ) : 
            (
                items.map((item) => (
                <tr key={item.id_item_estoque} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-bold text-sm truncate" title={item.nome}>{item.nome}</td>
                    <td className="px-6 py-4 text-gray-700 text-sm truncate">{item.categoria || 'N/A'}</td>
                    <td className="px-6 py-4 text-gray-700 text-sm">{item.quantidade}</td>
                    <td className="px-6 py-4 text-gray-700 text-sm">{formatCurrency(item.preco)}</td>
                    <td className="px-6 py-4 text-gray-700 text-sm truncate">{getNomeFornecedor(item)}</td>
                    <td className="px-6 py-4 text-gray-600 text-sm whitespace-nowrap">{formatDate(item.data_aquisicao)}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{getStatusBadge(item.quantidade)}</td>
                    
                    <td className="px-6 py-4 text-right whitespace-nowrap">
                      <div className="relative inline-block text-left">  
                        <AcaoMenu 
                          onEdit={() => onEdit(item)} 
                          onDelete={() => onDelete(item)} 
                        />
                      </div>
                    </td>
                </tr>
                ))
            )}
        </tbody>
        </table>
    </div>
  );
}