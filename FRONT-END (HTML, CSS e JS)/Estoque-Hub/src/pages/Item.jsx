import { useState, useEffect } from 'react';
import api from '../services/api';
import { toast } from 'react-toastify';
// Removi FaPlus e FaSearch

// COMPONENTES (ESTRUTURA NOTA 14)
import PageHeader from '../components/PageHeader';
import ActionBar from '../components/ActionBar';
import ItemTable from '../components/ItemTable';
import TableFooter from '../components/TableFooter';
import ItemForm from '../components/ItemForm';
import DeleteItemModal from '../components/DeleteItem';

const Itens = () => {
  const [itens, setItens] = useState([]);
  const [fornecedores, setFornecedores] = useState([]); 
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState(''); 
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [itemToEdit, setItemToEdit] = useState(null);
  const [deleteModal, setDeleteModal] = useState({ open: false, id: null, nome: '' });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20; 

  useEffect(() => { loadData(); }, []);
  useEffect(() => { setCurrentPage(1); }, [searchTerm]);

  const loadData = async () => {
    try {
      setLoading(true);
      const [resFornecedores, resItens] = await Promise.all([
        api.get('/fornecedores'),
        api.get('/itens')
      ]);
      setFornecedores(resFornecedores.data);
      const itensOrdenados = resItens.data.sort((a, b) => b.id_item_estoque - a.id_item_estoque);
      setItens(itensOrdenados);
    } catch (error) { 
      toast.error("Erro ao carregar dados."); 
    } finally {
      setLoading(false);
    }
  };

  const getNomeFornecedor = (item) => {
    if (item.Fornecedor?.nome) return item.Fornecedor.nome;
    if (item.fornecedor?.nome) return item.fornecedor.nome;
    const found = fornecedores.find(f => f.id_fornecedor === (item.id_fornecedor || item.fornecedor_id));
    return found ? found.nome : ''; 
  };

  const filteredItens = itens.filter(item => {
    const term = searchTerm.toLowerCase();
    const fornecedorNome = getNomeFornecedor(item).toLowerCase();
    return (
      item.nome.toLowerCase().includes(term) ||
      (item.categoria && item.categoria.toLowerCase().includes(term)) ||
      fornecedorNome.includes(term)
    );
  });

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredItens.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredItens.length / itemsPerPage);

  const nextPage = () => setCurrentPage(prev => Math.min(prev + 1, totalPages));
  const prevPage = () => setCurrentPage(prev => Math.max(prev - 1, 1));

  const formatCurrency = (val) => val ? new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(val) : 'R$ 0,00';
  
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString.split('T')[0] + 'T00:00:00'); 
    return date.toLocaleDateString("pt-BR");
  };

  const handleSaveItem = async (formData) => {
    const item = { 
        ...formData, 
        quantidade: parseInt(formData.quantidade), 
        preco: parseFloat(formData.preco), 
        id_fornecedor: parseInt(formData.id_fornecedor) 
    };

    if (!item.nome || isNaN(item.quantidade) || isNaN(item.id_fornecedor)) { 
        toast.error('Campos obrigatórios.'); return; 
    }

    try {
      if (item.id_item_estoque) {
        await api.put(`/itens/${item.id_item_estoque}`, item);
        toast.success("Item atualizado!");
      } else {
        await api.post('/itens', item);
        toast.success("Item cadastrado!");
      }
      setIsFormOpen(false); 
      setItemToEdit(null);
      loadData();
    } catch (error) { toast.error("Erro ao salvar."); }
  };

  const handleEditClick = (item) => { setItemToEdit(item); setIsFormOpen(true); };
  const handleCreateClick = () => { setItemToEdit(null); setIsFormOpen(true); };
  const handleDeleteClick = (item) => { setDeleteModal({ open: true, id: item.id_item_estoque, nome: item.nome }); };

  const handleConfirmDelete = async () => {
    try {
      await api.delete(`/itens/${deleteModal.id}`);
      toast.success("Item excluído!");
      loadData();
    } catch (error) { toast.error("Erro ao excluir item."); } finally { setDeleteModal({ open: false, id: null, nome: '' }); }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen flex flex-col">
      
      <PageHeader 
        title="Itens de Estoque" 
        subtitle="Gerenciamento completo do inventário" 
      />

      {/* COMPONENTE ACTION BAR */}
      <ActionBar 
        searchTerm={searchTerm}
        onSearchChange={(e) => setSearchTerm(e.target.value)}
        onButtonClick={handleCreateClick}
        buttonLabel="Novo Item"
        placeholder="Pesquisar por nome, categoria ou fornecedor..."
      />
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 flex flex-col overflow-hidden">
        
        <ItemTable 
          items={currentItems}
          loading={loading}
          onEdit={handleEditClick}
          onDelete={handleDeleteClick}
          formatCurrency={formatCurrency}
          formatDate={formatDate}
          getNomeFornecedor={getNomeFornecedor}
        />

        {!loading && filteredItens.length > 0 && (
            <TableFooter 
              startIndex={indexOfFirstItem + 1}
              endIndex={Math.min(indexOfLastItem, filteredItens.length)}
              totalItems={filteredItens.length}
              currentPage={currentPage}
              totalPages={totalPages}
              onPrev={prevPage}
              onNext={nextPage}
            />
        )}
      </div>
      
      {isFormOpen && (
        <ItemForm
          itemToEdit={itemToEdit}
          fornecedores={fornecedores}
          onClose={() => setIsFormOpen(false)}
          onSave={handleSaveItem}
        />
      )}

      <DeleteItemModal
        isOpen={deleteModal.open}
        onClose={() => setDeleteModal({ open: false, id: null, nome: ''})}
        onConfirm={handleConfirmDelete}
        itemName={deleteModal.nome}
      />
    </div>
  );
};

export default Itens;