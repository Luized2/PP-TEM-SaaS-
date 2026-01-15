import React from "react";
import PropTypes from "prop-types";
import "./Spinner.css";

/**
 * Um componente de spinner reutilizável para indicar estados de carregamento.
 *
 * @param {string} size - Tamanho do spinner ('small', 'medium', 'large').
 * @param {string} className - Classes CSS adicionais.
 * @param {string} label - Texto acessível para leitores de tela (padrão: "Carregando...").
 */
function Spinner({ size = "medium", className = "", label = "Carregando..." }) {
  const spinnerClasses = ["spinner", `spinner-${size}`, className]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={spinnerClasses} role="status">
      <span className="visually-hidden">{label}</span>
    </div>
  );
}

Spinner.propTypes = {
  /** O tamanho do spinner. */
  size: PropTypes.oneOf(["small", "medium", "large"]),
  /** Classes CSS adicionais para personalização. */
  className: PropTypes.string,
  /** Texto acessível para leitores de tela. */
  label: PropTypes.string,
};

export default Spinner;
