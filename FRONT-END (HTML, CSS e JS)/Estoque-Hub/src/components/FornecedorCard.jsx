import { 
  FaEnvelope, FaPhone, FaMapMarkerAlt, 
  FaBoxOpen, FaBuilding 
} from 'react-icons/fa';
import AcaoMenu from './AcaoMenu';

export default function FornecedorCard({ fornecedor, onEdit, onDelete, quantidadeItens }) {
  
  // Helpers de formatação locais (ou você pode importar de um arquivo utils)
  const formatCNPJ = (cnpj) => {
    if (!cnpj) return 'N/A';
    const numbers = cnpj.replace(/\D/g, '');
    if (numbers.length === 14) return numbers.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, '$1.$2.$3/$4-$5');
    return cnpj;
  };

  const formatPhone = (phone) => {
    if (!phone) return 'N/A';
    const numbers = phone.replace(/\D/g, ''); 
    if (numbers.length === 11) return numbers.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
    if (numbers.length === 10) return numbers.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
    return phone;
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-lg transition-all flex flex-col relative group">
      
      {/* Cabeçalho Card */}
      <div className="p-6 pb-4">
        <div className="flex justify-between items-start">
            <div className="flex gap-3 items-center">
                
                {/* Ícone Prédio Centralizado */}
                <div className="bg-blue-50 w-12 h-12 rounded-lg text-primary-blue flex items-center justify-center flex-shrink-0">
                    <FaBuilding size={20} />
                </div>

                <div className="overflow-hidden">
                    {/* Nome com limite e tooltip */}
                    <h3 className="text-lg font-bold text-gray-800 leading-tight truncate w-[200px]" title={fornecedor.nome}>
                      {fornecedor.nome}
                    </h3>
                    <p className="text-sm text-gray-500 font-mono mt-1">{formatCNPJ(fornecedor.cnpj)}</p>
                </div>
            </div>
            
            <div className="relative inline-block text-left">
                <AcaoMenu 
                    onEdit={onEdit}
                    onDelete={onDelete}
                />
            </div>
        </div>
      </div>

      <div className="border-t border-gray-100 w-full"></div>

      {/* Corpo Card */}
      <div className="p-6 py-4 space-y-3 flex-1">
        <div className="flex items-center gap-3 text-sm text-gray-600">
            <FaEnvelope className="text-gray-400 flex-shrink-0" />
            <span className="truncate" title={fornecedor.email}>{fornecedor.email}</span>
        </div>
        <div className="flex items-center gap-3 text-sm text-gray-600">
            <FaPhone className="text-gray-400 flex-shrink-0" />
            <span>{formatPhone(fornecedor.telefone)}</span>
        </div>
        <div className="flex items-start gap-3 text-sm text-gray-600">
            <FaMapMarkerAlt className="text-gray-400 mt-1 flex-shrink-0" />
            <span className="line-clamp-2" title={fornecedor.endereco}>{fornecedor.endereco}</span>
        </div>
      </div>

      {/* Rodapé Card */}
      <div className="bg-gray-50 p-3 rounded-b-xl border-t border-gray-100 flex items-center justify-center gap-2 text-gray-600">
         <FaBoxOpen className="text-primary-blue" />
         <span className="font-bold text-gray-800">{quantidadeItens}</span>
         <span className="text-xs uppercase font-medium">Itens Fornecidos</span>
      </div>
    </div>
  );
}