import React, { useEffect, useRef } from "react";
import ReactDOM from "react-dom";
import PropTypes from "prop-types";
import "./Modal.css";

/**
 * Um componente de Modal reutilizável, acessível e configurável, renderizado através de um Portal.
 */
function Modal({
  isOpen,
  onClose,
  title,
  children,
  size = "medium",
  showCloseButton = true,
  closeOnEsc = true,
  closeOnOverlayClick = true,
  className = "",
}) {
  const modalRef = useRef(null);

  // Efeito para gestão de foco, fechar com ESC e controlar o scroll
  useEffect(() => {
    if (!isOpen) return;

    // 1. Guarda o elemento que tinha o foco antes de abrir o modal
    const previousActiveElement = document.activeElement;

    // 2. Foca o primeiro elemento interativo dentro do modal
    const focusFirstElement = () => {
      if (modalRef.current) {
        const focusableElements = modalRef.current.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusableElements.length > 0) {
          focusableElements[0].focus();
        }
      }
    };

    // Pequeno timeout para garantir que o DOM foi atualizado/renderizado
    setTimeout(focusFirstElement, 0);

    const handleKeyDown = (event) => {
      // Fechar com ESC
      if (closeOnEsc && event.key === "Escape") {
        onClose();
        return;
      }

      // Trap de Foco (Tab)
      if (event.key === "Tab" && modalRef.current) {
        const focusableElements = modalRef.current.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );

        if (focusableElements.length === 0) return;

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (event.shiftKey) {
          // Shift + Tab: se estiver no primeiro, vai para o último
          if (document.activeElement === firstElement) {
            lastElement.focus();
            event.preventDefault();
          }
        } else {
          // Tab: se estiver no último, vai para o primeiro
          if (document.activeElement === lastElement) {
            firstElement.focus();
            event.preventDefault();
          }
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden"; // Impede a rolagem da página principal

    // Função de limpeza
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = ""; // Restaura a rolagem

      // 3. Restaura o foco para o elemento anterior
      if (previousActiveElement && typeof previousActiveElement.focus === 'function') {
        previousActiveElement.focus();
      }
    };
  }, [isOpen, onClose, closeOnEsc]);

  // Não renderiza nada se o modal estiver fechado
  if (!isOpen) {
    return null;
  }

  // Função para fechar o modal ao clicar no fundo (overlay)
  const handleOverlayClick = (e) => {
    // Só fecha se a prop estiver ativa E o clique for no próprio overlay, não no conteúdo
    if (closeOnOverlayClick && e.target === e.currentTarget) {
      onClose();
    }
  };

  // Constrói a lista de classes CSS para o conteúdo do modal
  const modalClasses = ["modal-content", `modal-${size}`, className]
    .filter(Boolean)
    .join(" ");

  // Usa o Portal para "teleportar" o JSX para um nó diferente do DOM
  return ReactDOM.createPortal(
    <div
      className="modal-overlay"
      onClick={handleOverlayClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      ref={modalRef} // Adiciona a ref aqui para buscar elementos focáveis
    >
      <div className={modalClasses}>
        <div className="modal-header">
          <h3 id="modal-title" className="modal-title">
            {title}
          </h3>
          {showCloseButton && (
            <button
              className="modal-close-btn"
              onClick={onClose}
              aria-label="Fechar"
            >
              &times;
            </button>
          )}
        </div>
        <div className="modal-body">{children}</div>
      </div>
    </div>,
    document.getElementById("modal-root") // O alvo do nosso portal no public/index.html
  );
}

Modal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  title: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
  size: PropTypes.oneOf(["small", "medium", "large", "full"]),
  showCloseButton: PropTypes.bool,
  closeOnEsc: PropTypes.bool,
  closeOnOverlayClick: PropTypes.bool,
  className: PropTypes.string,
};

export default Modal;
