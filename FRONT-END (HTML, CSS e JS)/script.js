/* =================================
   1. VARIÁVEIS GLOBAIS E ESTADO
   ================================= */
const baseURL = 'http://localhost:3000/api';

// Variáveis de estado para edição (Item)
let isEditingItem = false;
let editItemId = null;

// Variáveis de estado para edição (Fornecedor)
let isEditingFornecedor = false;
let editFornecedorId = null;

// Variável para callback do modal de confirmação
let confirmCallback = null;

// Arrays para armazenar os dados vindos da API
let itemsData = [];
let suppliersData = [];


/* =================================
   2. INICIALIZAÇÃO E EVENT LISTENERS
   ================================= */
document.addEventListener('DOMContentLoaded', () => {
    // Carrega os fornecedores (e itens em cadeia) ao iniciar
    listarFornecedores();

    // Event listener para troca de abas (Itens / Fornecedores)
    document.querySelectorAll(".nav-item").forEach((btn) => {
        btn.addEventListener("click", () => {
            const tabName = btn.dataset.tab;
            // Remove 'active' de todos
            document.querySelectorAll(".nav-item").forEach((b) => b.classList.remove("active"));
            document.querySelectorAll(".tabs").forEach((t) => t.classList.remove("active"));
            // Adiciona 'active' ao clicado
            btn.classList.add("active");
            document.getElementById(`${tabName}-tab`).classList.add("active");
            
            // Fecha a sidebar no mobile ao trocar de aba
            if (window.innerWidth <= 768) {
                document.getElementById("sidebar").classList.add("closed");
            }
        });
    });

    // Event listener para o botão de menu (mobile)
    document.getElementById("menuBtn").addEventListener("click", () => {
        document.getElementById("sidebar").classList.toggle("closed");
    });

    // Event listener para busca de itens (input)
    document.getElementById("itemsSearch").addEventListener("input", (e) => {
        buscarItem(e.target.value);
    });

    // Event listener para busca de fornecedores (input)
    document.getElementById("suppliersSearch").addEventListener("input", (e) => {
        buscarFornecedor(e.target.value);
    });
});

/* =================================
   3. FUNÇÕES UTILITÁRIAS (Helpers)
   ================================= */

// Retorna uma badge de status baseada na quantidade
function getStatusBadge(quantity) {
  if (quantity === 0) return `<span class="badge badge-danger">Sem Estoque</span>`;
  if (quantity <= 15) return `<span class="badge badge-warning">Baixo Estoque</span>`;
  return `<span class="badge badge-success">Em Estoque</span>`;
}

// Formata data (YYYY-MM-DD) para (DD/MM/YYYY)
function formatDate(dateString) {
  if (!dateString) return 'N/A';
  // Adiciona T00:00:00 para evitar problemas de fuso horário (UTC)
  const date = new Date(dateString + 'T00:00:00'); 
  return date.toLocaleDateString("pt-BR");
}

// Formata valor numérico para moeda BRL
function formatCurrency(value) {
  if (value === null || value === undefined) return 'R$ 0,00';
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);
}

// Formata número de telefone
function formatPhone(phone) {
    if (!phone) return 'N/A';
    const numbers = phone.replace(/\D/g, ''); // Remove tudo que não é dígito

    if (numbers.length === 11) {
        return numbers.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
    }
    if (numbers.length === 10) {
        return numbers.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
    }
    return phone; // Retorna o original se não se encaixar
}

// Formata CNPJ
function formatCNPJ(cnpj) {
    if (!cnpj) return 'N/A';
    const numbers = cnpj.replace(/\D/g, '');
    if (numbers.length === 14) {
        return numbers.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, '$1.$2.$3/$4-$5');
    }
    return cnpj;
}

/* =================================
   4. FUNÇÕES DE RENDERIZAÇÃO (DOM)
   ================================= */

// Popula o <select> de fornecedores no formulário de Item
function populateFornecedorSelect() {
    const select = document.getElementById('itemFornecedorSelect');
    select.innerHTML = '<option value="">Selecione um fornecedor</option>';
    suppliersData.forEach(supplier => {
        const option = document.createElement('option');
        option.value = supplier.id_fornecedor;
        option.textContent = supplier.nome;
        select.appendChild(option);
    });
}

// Renderiza a tabela de itens
function renderItemsTable(data = itemsData) {
    const tbody = document.getElementById("itemsTableBody");
    tbody.innerHTML = ""; 

    data.forEach(item => {
        // Busca o nome do fornecedor (se existir)
        const fornecedorNome = item.Fornecedor ? item.Fornecedor.nome : 'N/D';
        tbody.innerHTML += `
            <tr>
                <td><strong>${item.nome}</strong></td>
                <td>${item.categoria || 'N/A'}</td>
                <td>${item.quantidade}</td>
                <td>${formatCurrency(item.preco)}</td>
                <td>${fornecedorNome}</td>
                <td>${formatDate(item.data_aquisicao)}</td>
                <td>${getStatusBadge(item.quantidade)}</td>
                <td>
                    <div class="action-buttons">
                        <button class="action-btn" title="Editar" onclick="editarItem(${item.id_item_estoque})">
                            <svg xmlns="http://www.w3.org/2000/svg" height="20" viewBox="0 -960 960 960" width="20"><path d="M200-200h57l391-391-57-57-391 391v57Zm-80 80v-170l528-527q12-11 26.5-17t30.5-6q16 0 31 6t26 18l55 56q12 11 17.5 26t5.5 30q0 16-5.5 30.5T817-647L290-120H120Zm600-584-56-56 56 56Zm-141 141-28-28 57 57-29-29Z"/></svg>
                        </button>
                        <button class="action-btn delete" title="Deletar" onclick="excluirItem(${item.id_item_estoque})">
                            <svg xmlns="http://www.w3.org/2000/svg" height="20" viewBox="0 -960 960 960" width="20"><path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h320v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"/></svg>
                        </button>
                    </div>
                </td>
            </tr>
        `;
    });
}

// Renderiza os cards de fornecedores
function renderSupplierCards(data = suppliersData) {
    const grid = document.getElementById("suppliersCardGrid");
    grid.innerHTML = ""; 

    data.forEach(supplier => {
        // Conta quantos itens estão associados a este fornecedor
        const itemCount = itemsData.filter(item => item.id_fornecedor === supplier.id_fornecedor).length;
        const cardHTML = `
            <div class="supplier-card">
                <div class="supplier-card-header">
                    <h3>${supplier.nome}</h3>
                    <div class="action-buttons">
                        <button class="action-btn" title="Editar" onclick="editarFornecedor(${supplier.id_fornecedor})">
                           <svg xmlns="http://www.w3.org/2000/svg" height="20" viewBox="0 -960 960 960" width="20"><path d="M200-200h57l391-391-57-57-391 391v57Zm-80 80v-170l528-527q12-11 26.5-17t30.5-6q16 0 31 6t26 18l55 56q12 11 17.5 26t5.5 30q0 16-5.5 30.5T817-647L290-120H120Zm600-584-56-56 56 56Zm-141 141-28-28 57 57-29-29Z"/></svg>
                        </button>
                        <button class="action-btn delete" title="Deletar" onclick="excluirFornecedor(${supplier.id_fornecedor})">
                           <svg xmlns="http://www.w3.org/2000/svg" height="20" viewBox="0 -960 960 960" width="20"><path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h320v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"/></svg>
                        </button>
                    </div>
                </div>
                <div class="supplier-card-body">
                    <span class="supplier-card-cnpj">CNPJ: ${formatCNPJ(supplier.cnpj || 'N/A')}</span>
                    <div class="supplier-card-info"><span>✉️</span><span>${supplier.email || 'N/A'}</span></div>
                    <div class="supplier-card-info"><span>📞</span><span>${formatPhone(supplier.telefone || 'N/A')}</span></div>
                    <div class="supplier-card-info"><span>📍</span><span>${supplier.endereco || 'N/A'}</span></div>
                </div>
                <div class="supplier-card-footer">
                    <span>Itens Fornecidos</span>
                    <strong>${itemCount}</strong>
                </div>
            </div>
        `;
        grid.innerHTML += cardHTML;
    });
}

/* =================================
   5. CONTROLES DE MODAL E NOTIFICAÇÕES
   ================================= */

// Funções genéricas para abrir/fechar modais
function openModal(modalId) { document.getElementById(modalId).classList.add('visible'); }
function closeModal(modalId) { document.getElementById(modalId).classList.remove('visible'); }

// Exibe uma notificação (toast)
function showToast(message, type = 'info') {
    const toastContainer = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    toastContainer.appendChild(toast);
    setTimeout(() => { toast.remove(); }, 4000);
}

// Abre o modal de confirmação (para exclusão)
function openConfirmModal(message, subMessage, callback) {
    document.getElementById('confirmMessage').textContent = message;
    document.getElementById('confirmSubMessage').textContent = subMessage;
    openModal('confirmModal');
    confirmCallback = callback; // Armazena a função a ser executada se "Sim"
    
    // Recria o botão "Sim" para limpar listeners antigos
    const confirmYesBtn = document.getElementById('confirmYes');
    const newConfirmYesBtn = confirmYesBtn.cloneNode(true);
    confirmYesBtn.parentNode.replaceChild(newConfirmYesBtn, confirmYesBtn);
    
    // Adiciona o listener ao novo botão
    newConfirmYesBtn.onclick = () => {
        if (confirmCallback) confirmCallback();
        closeConfirmModal();
    };
}
function closeConfirmModal() {
    closeModal('confirmModal');
    confirmCallback = null;
}

/* =================================
   6. FUNÇÕES CRUD - ITENS
   ================================= */

// READ (Listar todos)
function listarItens() {
    axios.get(baseURL + '/itens')
        .then(response => {
            itemsData = response.data; // Armazena os dados globalmente
            
            // Renderiza a tabela e atualiza os cards (para contagem)
            renderItemsTable();
            renderSupplierCards();
        })
        .catch(error => {
            showToast('Erro ao buscar itens.', 'error');
            console.error(error);
        });
}

// READ (Buscar por termo)
function buscarItem(termo) {
    const endpoint = termo ? `/itens/search?termo=${termo}` : '/itens';
    
    axios.get(baseURL + endpoint)
        .then(response => {
            // Atualiza os dados de itens apenas com os resultados da busca
            renderItemsTable(response.data); 
        })
        .catch(error => {
            showToast('Erro ao buscar item.', 'error');
            console.error(error);
        });
}

// Abre o formulário (CREATE)
function openItemForm() {
    resetFormItem(); 
    document.getElementById('formItemTitle').textContent = 'Novo Item';
    
    // Define a data atual como padrão
    const today = new Date();
    const formattedDate = today.getFullYear() + '-' + String(today.getMonth() + 1).padStart(2, '0') + '-' + String(today.getDate()).padStart(2, '0');
    document.getElementById('itemDataAquisicao').value = formattedDate;

    isEditingItem = false;
    editItemId = null;
    openModal('modalItem');
}
function closeItemForm() { closeModal('modalItem'); }
function resetFormItem() { document.getElementById('formItem').reset(); }

// CREATE / UPDATE
function salvarItem() {
    // Coleta dados do formulário
    const item = {
        nome: document.getElementById('itemNome').value,
        quantidade: parseInt(document.getElementById('itemQtd').value),
        preco: parseFloat(document.getElementById('itemPreco').value),
        categoria: document.getElementById('itemCategoria').value,
        data_aquisicao: document.getElementById('itemDataAquisicao').value || null,
        id_fornecedor: parseInt(document.getElementById('itemFornecedorSelect').value),
    };

    // Validação simples
    if (!item.nome || isNaN(item.quantidade) || isNaN(item.id_fornecedor)) {
        showToast('Nome, Quantidade e Fornecedor são obrigatórios.', 'error');
        return;
    }

    // Decide entre PUT (Editar) ou POST (Criar)
    const request = isEditingItem
        ? axios.put(baseURL + `/itens/${editItemId}`, item)
        : axios.post(baseURL + '/itens', item);

    request
        .then(() => {
            showToast(isEditingItem ? 'Item atualizado!' : 'Item cadastrado!', 'success');
            closeItemForm();
            listarFornecedores(); // Recarrega tudo
        })
        .catch(error => {
            showToast('Erro ao salvar item.', 'error');
            console.error(error);
        });
}

// Abre o formulário (UPDATE)
function editarItem(id) {
    const item = itemsData.find(i => i.id_item_estoque === id);
    if (!item) return;

    resetFormItem();
    document.getElementById('formItemTitle').textContent = 'Editar Item';
    isEditingItem = true;
    editItemId = id;

    // Preenche o formulário com os dados do item
    document.getElementById('itemNome').value = item.nome;
    document.getElementById('itemQtd').value = item.quantidade;
    document.getElementById('itemPreco').value = item.preco;
    document.getElementById('itemCategoria').value = item.categoria;
    document.getElementById('itemDataAquisicao').value = item.data_aquisicao ? item.data_aquisicao.split('T')[0] : '';
    document.getElementById('itemFornecedorSelect').value = item.id_fornecedor;

    openModal('modalItem');
}

// DELETE
function excluirItem(id) {
    const item = itemsData.find(i => i.id_item_estoque === id);
    if (!item) return;

    // Abre o modal de confirmação
    openConfirmModal(
        `Excluir ${item.nome}?`,
        'Esta ação não pode ser desfeita.',
        () => {
            // Esta função é o 'callback' executado se o usuário clicar "Sim"
            axios.delete(baseURL + `/itens/${id}`)
                .then(() => {
                    showToast('Item excluído com sucesso!', 'success');
                    listarFornecedores(); // Recarrega tudo
                })
                .catch(error => {
                    showToast('Erro ao excluir item.', 'error');
                    console.error(error);
                });
        }
    );
}

/* =================================
   7. FUNÇÕES CRUD - FORNECEDORES
   ================================= */

// READ (Listar todos)
function listarFornecedores() {
    axios.get(baseURL + '/fornecedores')
        .then(response => {
            suppliersData = response.data; // Armazena globalmente
            populateFornecedorSelect(); // Atualiza o <select> no form de itens
            
            // Chama a listagem de itens *depois* de listar fornecedores
            listarItens(); 
        })
        .catch(error => {
            showToast('Erro ao buscar fornecedores.', 'error');
            console.error(error);
        });
}

// READ (Buscar por termo)
function buscarFornecedor(termo) {
    const endpoint = termo ? `/fornecedores/search?termo=${termo}` : '/fornecedores';
    
    axios.get(baseURL + endpoint)
        .then(response => {
            // Renderiza os cards apenas com os resultados da busca
            renderSupplierCards(response.data);
        })
        .catch(error => {
            showToast('Erro ao buscar fornecedor.', 'error');
            console.error(error);
        });
}

// Abre o formulário (CREATE)
function openFornecedorForm() {
    resetFormFornecedor();
    document.getElementById('formFornecedorTitle').textContent = 'Novo Fornecedor';
    isEditingFornecedor = false;
    editFornecedorId = null;
    openModal('modalFornecedor');
}
function closeFornecedorForm() { closeModal('modalFornecedor'); }
function resetFormFornecedor() { document.getElementById('formFornecedor').reset(); }

// CREATE / UPDATE
function salvarFornecedor() {
    // Coleta dados do formulário
    const fornecedor = {
        nome: document.getElementById('fornecedorNome').value,
        cnpj: document.getElementById('fornecedorCnpj').value,
        email: document.getElementById('fornecedorEmail').value,
        telefone: document.getElementById('fornecedorTelefone').value,
        endereco: document.getElementById('fornecedorEndereco').value,
    };

    // Validação
    if (!fornecedor.nome || !fornecedor.cnpj || !fornecedor.email || !fornecedor.telefone || !fornecedor.endereco) {
        showToast('Todos os campos do fornecedor são obrigatórios.', 'error');
        return;
    }

    // Decide entre PUT (Editar) ou POST (Criar)
    const request = isEditingFornecedor
        ? axios.put(baseURL + `/fornecedores/${editFornecedorId}`, fornecedor)
        : axios.post(baseURL + '/fornecedores', fornecedor);

    request
        .then(() => {
            showToast(isEditingFornecedor ? 'Fornecedor atualizado!' : 'Fornecedor cadastrado!', 'success');
            closeFornecedorForm();
            listarFornecedores(); // Recarrega tudo
        })
        .catch(error => {
            showToast('Erro ao salvar fornecedor.', 'error');
            console.error(error);
        });
}

// Abre o formulário (UPDATE)
function editarFornecedor(id) {
    const fornecedor = suppliersData.find(s => s.id_fornecedor === id);
    if (!fornecedor) return;

    resetFormFornecedor();
    document.getElementById('formFornecedorTitle').textContent = 'Editar Fornecedor';
    isEditingFornecedor = true;
    editFornecedorId = id;

    // Preenche o formulário
    document.getElementById('fornecedorNome').value = fornecedor.nome;
    document.getElementById('fornecedorCnpj').value = fornecedor.cnpj;
    document.getElementById('fornecedorEmail').value = fornecedor.email;
    document.getElementById('fornecedorTelefone').value = fornecedor.telefone;
    document.getElementById('fornecedorEndereco').value = fornecedor.endereco;

    openModal('modalFornecedor');
}

// DELETE
function excluirFornecedor(id) {
    const fornecedor = suppliersData.find(s => s.id_fornecedor === id);
    if (!fornecedor) return;
    
    // Abre o modal de confirmação
    openConfirmModal(
        `Excluir ${fornecedor.nome}?`,
        'Esta ação não pode ser desfeita.',
        () => {
            // Callback executado no "Sim"
            axios.delete(baseURL + `/fornecedores/${id}`)
                .then(() => {
                    showToast('Fornecedor excluído!', 'success');
                    listarFornecedores(); // Recarrega tudo
                })
                .catch(error => {
                    // Erro específico (se o backend proibir exclusão)
                    if (error.response && error.response.status === 400) {
                        showToast(error.response.data.error, 'error');
                    } else {
                        showToast('Erro ao excluir fornecedor.', 'error');
                    }
                    console.error(error);
                });
        }
    );
}