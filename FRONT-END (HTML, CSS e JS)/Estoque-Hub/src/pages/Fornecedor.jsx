import { useState, useEffect } from 'react';
import api from '../services/api';
import { toast } from 'react-toastify';
// Removi FaPlus e FaSearch daqui, pois agora estão no ActionBar

// IMPORTAÇÃO DOS COMPONENTES (ORGANIZAÇÃO MÁXIMA)
import PageHeader from '../components/PageHeader';
import ActionBar from '../components/ActionBar';
import FornecedorCard from '../components/FornecedorCard'; 
import FornecedorForm from '../components/FornecedorForm'; 
import DeleteFornecedorModal from '../components/DeleteFornecedor';
import Pagination from '../components/Paginacao';

const Fornecedores = () => {
  const [fornecedores, setFornecedores] = useState([]);
  const [itens, setItens] = useState([]); 
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState(''); 
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedFornecedor, setSelectedFornecedor] = useState(null); 
  const [fornecedorParaDeletar, setFornecedorParaDeletar] = useState(null); 
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12; 

  useEffect(() => { listarFornecedores(); }, []);
  useEffect(() => { setCurrentPage(1); }, [searchTerm]);

  const listarFornecedores = async () => {
    setLoading(true);
    try {
      const [resFornecedores, resItens] = await Promise.all([
        api.get('/fornecedores'),
        api.get('/itens')
      ]);
      const fornecedoresOrdenados = resFornecedores.data.sort((a, b) => b.id_fornecedor - a.id_fornecedor);
      setFornecedores(fornecedoresOrdenados);
      setItens(resItens.data);
    } catch (error) {
      toast.error("Erro ao carregar dados.");
    } finally {
      setLoading(false);
    }
  };

  const filteredFornecedores = fornecedores.filter(f => {
    const term = searchTerm.toLowerCase();
    return (
      f.nome.toLowerCase().includes(term) ||
      f.cnpj.includes(term) ||
      (f.email && f.email.toLowerCase().includes(term))
    );
  });

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredFornecedores.slice(indexOfFirstItem, indexOfLastItem);

  const itemCount = (id) => itens ? itens.filter(i => i.id_fornecedor === id).length : 0;
  
  const handleNew = () => { setSelectedFornecedor(null); setModalOpen(true); };
  const handleEdit = (fornecedor) => { setSelectedFornecedor(fornecedor); setModalOpen(true); };
  
  const handleSubmit = async (dadosDoFormulario) => {
    try {
      if (dadosDoFormulario.id_fornecedor) {
        await api.put(`/fornecedores/${dadosDoFormulario.id_fornecedor}`, dadosDoFormulario);
        toast.success("Fornecedor atualizado!");
      } else {
        await api.post('/fornecedores', dadosDoFormulario);
        toast.success("Fornecedor cadastrado!");
      }
      setModalOpen(false);
      listarFornecedores();
    } catch (error) { toast.error("Erro ao salvar fornecedor."); }
  };

  const handleOpenDelete = (fornecedor) => { setFornecedorParaDeletar(fornecedor); };
  const handleCloseDelete = () => { setFornecedorParaDeletar(null); };

  const handleConfirmDelete = async (id) => {
    try {
      await api.delete(`/fornecedores/${id}`);
      toast.success("Fornecedor excluído!");
      listarFornecedores();
    } catch (error) {
       if (error.response && error.response.status === 400) {
            toast.error(error.response.data.error || "Não é possível excluir: existem itens vinculados.");
       } else {
            toast.error("Erro ao excluir fornecedor.");
       }
    } finally { handleCloseDelete(); }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen flex flex-col">
      
      <PageHeader 
        title="Fornecedores" 
        subtitle="Gerenciamento completo de parceiros" 
      />

      {/* COMPONENTE ACTION BAR */}
      <ActionBar 
        searchTerm={searchTerm}
        onSearchChange={(e) => setSearchTerm(e.target.value)}
        onButtonClick={handleNew}
        buttonLabel="Novo Fornecedor"
        placeholder="Pesquisar por nome, CNPJ ou email..."
      />

      {loading ? <div className="text-center py-10 text-gray-500">Carregando...</div> : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {currentItems.map((f) => ( 
              <FornecedorCard 
                key={f.id_fornecedor} 
                fornecedor={f}
                quantidadeItens={itemCount(f.id_fornecedor)}
                onEdit={() => handleEdit(f)}
                onDelete={() => handleOpenDelete(f)}
              />
            ))}
          </div>

          <Pagination 
            currentPage={currentPage}
            totalItems={filteredFornecedores.length}
            itemsPerPage={itemsPerPage}
            onPageChange={setCurrentPage}
          />
        </>
      )}

      {modalOpen && (
        <FornecedorForm 
            fornecedorToEdit={selectedFornecedor}
            onClose={() => setModalOpen(false)}
            onSave={handleSubmit}
        />
      )}

      {fornecedorParaDeletar && (
        <DeleteFornecedorModal
            isOpen={!!fornecedorParaDeletar}
            onClose={handleCloseDelete}
            onConfirm={() => handleConfirmDelete(fornecedorParaDeletar.id_fornecedor)}
            fornecedorName={fornecedorParaDeletar.nome}
        />
      )}
    </div>
  );
};

export default Fornecedores;