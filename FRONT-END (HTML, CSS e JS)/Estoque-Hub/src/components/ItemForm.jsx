import { useState, useEffect } from 'react';
// IMPORT NOVO: Adicionei o FaChevronDown para fazer a setinha personalizada
import { FaChevronDown } from 'react-icons/fa';

export default function ItemForm({ itemToEdit, fornecedores, onClose, onSave }) {
  
  const [formData, setFormData] = useState({
    id_item_estoque: null, 
    nome: '', 
    descricao: '', 
    quantidade: 0, 
    categoria: '', 
    preco: '', 
    data_aquisicao: '', 
    id_fornecedor: '' 
  });

  useEffect(() => {
    if (itemToEdit) {
      setFormData({
        id_item_estoque: itemToEdit.id_item_estoque,
        nome: itemToEdit.nome,
        descricao: itemToEdit.descricao || '',
        quantidade: itemToEdit.quantidade,
        categoria: itemToEdit.categoria || '',
        preco: itemToEdit.preco || '',
        data_aquisicao: itemToEdit.data_aquisicao ? itemToEdit.data_aquisicao.split('T')[0] : '',
        id_fornecedor: itemToEdit.id_fornecedor || itemToEdit.fornecedor_id 
      });
    } else {
      const today = new Date().toISOString().split('T')[0];
      setFormData({
        id_item_estoque: null, nome: '', descricao: '', quantidade: 0, categoria: '', preco: '', data_aquisicao: today, id_fornecedor: '' 
      });
    }
  }, [itemToEdit]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 backdrop-blur-sm">
      
      <div className="bg-white rounded-xl w-full max-w-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* CABEÇALHO */}
        <div className="px-8 py-5 border-b border-gray-200 bg-gray-50">
            <h3 className="text-2xl font-bold text-gray-800">
            {formData.id_item_estoque ? 'Editar Item' : 'Novo Item'}
            </h3>
        </div>
        
        <form onSubmit={handleSubmit} className="flex flex-col flex-1 overflow-y-auto">
          
          <div className="px-8 py-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
                
                <div className="col-span-2">
                    <label className="text-sm font-semibold text-gray-700">Nome <span className="text-red-500">*</span></label>
                    <input name="nome" value={formData.nome} onChange={handleChange} className="w-full border p-2 rounded-lg outline-none focus:ring-2 focus:ring-primary-blue" required maxLength={50}/>
                </div>
                <div className="col-span-2">
                    <label className="text-sm font-semibold text-gray-700">Descrição</label>
                    <input name="descricao" value={formData.descricao} onChange={handleChange} className="w-full border p-2 rounded-lg outline-none focus:ring-2 focus:ring-primary-blue" />
                </div>
                <div>
                    <label className="text-sm font-semibold text-gray-700">Quantidade <span className="text-red-500">*</span></label>
                    <input type="number" name="quantidade" value={formData.quantidade} onChange={handleChange} className="w-full border p-2 rounded-lg outline-none focus:ring-2 focus:ring-primary-blue" placeholder="0" required />
                </div>
                <div>
                    <label className="text-sm font-semibold text-gray-700">Preço</label>
                    <input type="number" step="0.01" name="preco" value={formData.preco} onChange={handleChange} className="w-full border p-2 rounded-lg outline-none focus:ring-2 focus:ring-primary-blue" placeholder="R$ 0,00"/>
                </div>
                <div>
                    <label className="text-sm font-semibold text-gray-700">Categoria</label>
                    <input name="categoria" value={formData.categoria} onChange={handleChange} className="w-full border p-2 rounded-lg outline-none focus:ring-2 focus:ring-primary-blue" />
                </div>
                <div>
                    <label className="text-sm font-semibold text-gray-700">Data Aquisição</label>
                    <input type="date" name="data_aquisicao" value={formData.data_aquisicao} onChange={handleChange} className="w-full border p-2 rounded-lg outline-none focus:ring-2 focus:ring-primary-blue" />
                </div>
                
                {/* --- AQUI ESTÁ A MUDANÇA DA SETA --- */}
                <div className="col-span-2">
                    <label className="text-sm font-semibold text-gray-700">Fornecedor <span className="text-red-500">*</span></label>
                    
                    {/* Criei um container RELATIVE para posicionar o ícone */}
                    <div className="relative">
                        <select 
                            name="id_fornecedor" 
                            value={formData.id_fornecedor} 
                            onChange={handleChange} 
                            // Adicionei 'appearance-none' para sumir a seta padrão e 'bg-white'
                            className="w-full border p-2 rounded-lg outline-none focus:ring-2 focus:ring-primary-blue appearance-none bg-white cursor-pointer" 
                            required
                        >
                            <option value="">Selecione</option>
                            {fornecedores.map(f => (
                                <option key={f.id_fornecedor} value={f.id_fornecedor}>{f.nome}</option>
                            ))}
                        </select>
                        
                        {/* Ícone da seta posicionado manualmente na direita */}
                        <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none text-gray-500">
                            <FaChevronDown size={12} />
                        </div>
                    </div>

                </div>
            </div>
          </div>
          
          <div className="px-8 py-5 border-t border-gray-200 bg-gray-50 flex justify-end gap-3 mt-auto">
            <button type="button" onClick={onClose} className="px-5 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 font-medium">Cancelar</button>
            <button type="submit" className="px-5 py-2 bg-primary-blue text-white rounded-lg hover:bg-blue-800 font-medium">Salvar</button>
          </div>

        </form>
      </div>
    </div>
  );
}