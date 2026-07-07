import React from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const Pagination = ({ currentPage, totalItems, itemsPerPage, onPageChange }) => {
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  // Se não tiver itens suficientes para mais de 1 página, não mostra nada
  if (totalPages <= 1) return null;

  // Lógica para mostrar apenas algumas páginas (Janela de visualização)
  const renderPageNumbers = () => {
    const pages = [];
    const maxVisibleButtons = 5; // Quantos números aparecem de cada vez
    
    let startPage = Math.max(1, currentPage - Math.floor(maxVisibleButtons / 2));
    let endPage = Math.min(totalPages, startPage + maxVisibleButtons - 1);

    if (endPage - startPage + 1 < maxVisibleButtons) {
      startPage = Math.max(1, endPage - maxVisibleButtons + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(
        <button
          key={i}
          onClick={() => onPageChange(i)}
          className={`px-3 py-1 mx-1 border rounded text-sm font-medium transition-colors
            ${currentPage === i 
              ? 'border-blue-600 text-black font-bold' // Estilo da página ativa (igual imagem 1)
              : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-100' // Estilo normal
            }`}
        >
          {i}
        </button>
      );
    }
    return pages;
  };

  return (
    <div className="flex items-center justify-center mt-8 gap-2">
      {/* Botão ANTERIOR 
          Lógica: Sua imagem mostra 'Anterior' oculto na página 1.
          Para aparecer só depois da página 5, troque 'currentPage > 1' por 'currentPage > 5' 
      */}
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={`flex items-center gap-1 text-gray-500 hover:text-primary-blue transition-opacity
          ${currentPage === 1 ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
      >
        <FaChevronLeft size={12} />
        <span>Anterior</span>
      </button>

      {/* Números das Páginas */}
      <div className="flex items-center">
        {renderPageNumbers()}
      </div>

      {/* Botão SEGUINTE */}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={`flex items-center gap-1 text-gray-500 hover:text-primary-blue transition-opacity
          ${currentPage === totalPages ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
      >
        <span>Seguinte</span>
        <FaChevronRight size={12} />
      </button>
    </div>
  );
};

export default Pagination;