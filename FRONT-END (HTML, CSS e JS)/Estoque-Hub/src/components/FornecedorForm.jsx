import { useState, useEffect } from 'react';

export default function FornecedorForm({ fornecedorToEdit, onClose, onSave }) {
  
  const [formData, setFormData] = useState({
    id_fornecedor: null, 
    nome: '', 
    cnpj: '', 
    email: '', 
    telefone: '', 
    endereco: '' 
  });

  useEffect(() => {
    if (fornecedorToEdit) {
      setFormData({
        id_fornecedor: fornecedorToEdit.id_fornecedor,
        nome: fornecedorToEdit.nome,
        cnpj: fornecedorToEdit.cnpj,
        email: fornecedorToEdit.email,
        telefone: fornecedorToEdit.telefone,
        endereco: fornecedorToEdit.endereco
      });
    } else {
      setFormData({
        id_fornecedor: null, nome: '', cnpj: '', email: '', telefone: '', endereco: '' 
      });
    }
  }, [fornecedorToEdit]);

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
        
        {/* CABEÇALHO (Igual ao ItemForm) */}
        <div className="px-8 py-5 border-b border-gray-200 bg-gray-50">
            <h3 className="text-2xl font-bold text-gray-800">
            {formData.id_fornecedor ? 'Editar Fornecedor' : 'Novo Fornecedor'}
            </h3>
        </div>
        
        <form onSubmit={handleSubmit} className="flex flex-col flex-1 overflow-y-auto">
          
          <div className="px-8 py-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
                
                {/* Campo Nome (Ocupa 2 colunas) */}
                <div className="col-span-1 md:col-span-2">
                    <label className="text-sm font-semibold text-gray-700">Nome <span className="text-red-500">*</span></label>
                    <input 
                        name="nome" 
                        value={formData.nome} 
                        onChange={handleChange} 
                        className="w-full border p-2 rounded-lg outline-none focus:ring-2 focus:ring-primary-blue" 
                        required 
                        maxLength={50}
                    />
                </div>

                {/* CNPJ e Telefone (Lado a Lado) */}
                <div>
                    <label className="text-sm font-semibold text-gray-700">CNPJ <span className="text-red-500">*</span></label>
                    <input 
                        name="cnpj" 
                        value={formData.cnpj} 
                        onChange={handleChange} 
                        className="w-full border p-2 rounded-lg outline-none focus:ring-2 focus:ring-primary-blue" 
                        placeholder="00.000.000/0000-00"
                        required 
                    />
                </div>
                <div>
                    <label className="text-sm font-semibold text-gray-700">Telefone <span className="text-red-500">*</span></label>
                    <input 
                        name="telefone" 
                        value={formData.telefone} 
                        onChange={handleChange} 
                        className="w-full border p-2 rounded-lg outline-none focus:ring-2 focus:ring-primary-blue" 
                        placeholder="(00) 00000-0000"
                        required 
                    />
                </div>

                {/* Email (Ocupa 2 colunas para ficar visualmente melhor) */}
                <div className="col-span-1 md:col-span-2">
                    <label className="text-sm font-semibold text-gray-700">Email <span className="text-red-500">*</span></label>
                    <input 
                        type="email"
                        name="email" 
                        value={formData.email} 
                        onChange={handleChange} 
                        className="w-full border p-2 rounded-lg outline-none focus:ring-2 focus:ring-primary-blue" 
                        required 
                    />
                </div>

                {/* Endereço (Ocupa 2 colunas) */}
                <div className="col-span-1 md:col-span-2">
                    <label className="text-sm font-semibold text-gray-700">Endereço <span className="text-red-500">*</span></label>
                    <input 
                        name="endereco" 
                        value={formData.endereco} 
                        onChange={handleChange} 
                        className="w-full border p-2 rounded-lg outline-none focus:ring-2 focus:ring-primary-blue" 
                        required 
                    />
                </div>
            </div>
          </div>
          
          {/* RODAPÉ (Igual ao ItemForm) */}
          <div className="px-8 py-5 border-t border-gray-200 bg-gray-50 flex justify-end gap-3 mt-auto">
            <button type="button" onClick={onClose} className="px-5 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 font-medium">Cancelar</button>
            <button type="submit" className="px-5 py-2 bg-primary-blue text-white rounded-lg hover:bg-blue-800 font-medium">Salvar</button>
          </div>

        </form>
      </div>
    </div>
  );
}