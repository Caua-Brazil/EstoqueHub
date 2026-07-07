import { useState, useEffect } from 'react';
import { FaEllipsisH } from 'react-icons/fa';

const ActionMenu = ({ onEdit, onDelete }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [menuPos, setMenuPos] = useState({ top: 0, left: 0 });

  // Fecha o menu ao clicar fora, rolar ou redimensionar a tela
  useEffect(() => {
    const handleClose = () => setIsOpen(false);

    if (isOpen) {
      window.addEventListener('click', handleClose);
      window.addEventListener('scroll', handleClose, true);
      window.addEventListener('resize', handleClose);
    }

    return () => {
      window.removeEventListener('click', handleClose);
      window.removeEventListener('scroll', handleClose, true);
      window.removeEventListener('resize', handleClose);
    };
  }, [isOpen]);

  const toggleMenu = (e) => {
    e.stopPropagation(); // Impede que o click feche o menu imediatamente
    
    if (isOpen) {
      setIsOpen(false);
    } else {
      // CALCULA A POSIÇÃO NA TELA
      const rect = e.currentTarget.getBoundingClientRect();
      setMenuPos({
        top: rect.bottom + 5,  // 5px abaixo do botão
        left: rect.right - 128 // Alinha à direita (128px é a largura do menu w-32)
      });
      setIsOpen(true);
    }
  };

  return (
    <>

      {/* BOTÃO DOS TRÊS PONTINHOS */}
      <button 
        onClick={toggleMenu} 
        className="text-gray-400 hover:text-gray-600 p-2 rounded-full hover:bg-gray-100 transition"
      >
        <FaEllipsisH />
      </button>

      {/* MENU FLUTUANTE (Renderizado fora do fluxo normal com fixed) */}
      {isOpen && (
        <div 
          className="fixed w-32 bg-white rounded-md shadow-2xl border border-gray-100 z-50 overflow-hidden animate-fade-in"
          style={{ top: menuPos.top, left: menuPos.left }}
          onClick={(e) => e.stopPropagation()} // Evita fechar se clicar dentro do menu (opcional)
        >
          <button 
            onClick={() => { onEdit(); setIsOpen(false); }} 
            className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition border-b border-gray-50"
          >
            Editar
          </button>
          <button 
            onClick={() => { onDelete(); setIsOpen(false); }} 
            className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition"
          >
            Excluir
          </button>
        </div>
      )}
    </>
  );
};

export default ActionMenu;