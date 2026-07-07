import { useState } from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// CORREÇÃO AQUI: Adicionei o "s" no final para bater com o nome do arquivo
import Itens from './pages/Item'; 
import Fornecedores from './pages/Fornecedor'; 
import Sidebar from './components/Sidebar';

function App() {
  const [activeTab, setActiveTab] = useState('items');

  return (
    <div className="flex h-screen overflow-hidden bg-gray-100">
      <ToastContainer position="top-right" autoClose={3000} />
      {/* SIDEBAR */}

      <Sidebar
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
      />


      {/* CONTEÚDO PRINCIPAL */}

      <main className="flex-1 overflow-y-auto">
        {activeTab === 'items' && <Itens />}
        {activeTab === 'suppliers' && <Fornecedores />}
      </main>
    </div>
  );
} export default App;

