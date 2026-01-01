import React, { forwardRef } from "react";
import PropTypes from "prop-types";
import "./Input.css";

const Input = forwardRef(
  (
    {
      type = "text",
      name,
      label,
      error,
      helperText,
      touched,
      required = false,
      className = "",
      ...props
    },
    ref
  ) => {
    const inputClasses = [
      "form-input",
      // Adiciona a classe de erro apenas se o campo foi "tocado" E tem um erro.
      error && touched ? "input-error" : "",
      props.disabled ? "input-disabled" : "",
      className,
    ]
      .filter(Boolean)
      .join(" ");

    const id = `input-${name}`;
    const errorId = `${id}-error`;
    const helperId = `${id}-helper`;

    // Determine aria-describedby value
    // If error & touched: prioritize error.
    // If just helperText: use helper text.
    // Ideally, we could show both, but typically error replaces helper visually or is more critical.
    // Let's chain them if both exist but commonly error overrides.
    // Given the memory "Error messages take precedence over helper text",
    // we will follow that pattern for aria-describedby as well, or maybe include both if visually both are present?
    // Let's implement: if error && touched, use errorId. Else if helperText, use helperId.

    // Wait, if I show helper text ALWAYS (unless error?), or should I hide helper text when error is shown?
    // Common pattern: Error replaces helper text.
    // Or: Error is added below helper text.
    // Let's assume helper text is always visible unless specified otherwise, but error is "more important".
    // If I show both visually, I should describe both.

    // For this implementation, let's keep it simple and consistent with common Material Design patterns where helper text can be persistent.
    // However, the previous code only had error.

    let describedBy = undefined;
    if (error && touched) {
      describedBy = errorId;
    } else if (helperText) {
      describedBy = helperId;
    }

    return (
      <div className="form-group">
        {label && (
          <label htmlFor={id} className="form-label">
            {label}
            {required && <span className="required-mark">*</span>}
          </label>
        )}
        <input
          id={id}
          name={name}
          type={type}
          ref={ref}
          className={inputClasses}
          aria-invalid={!!(error && touched)}
          aria-describedby={describedBy}
          {...props}
        />
        {helperText && !(error && touched) && (
            <div id={helperId} className="input-helper-text">
                {helperText}
            </div>
        )}
        {error && touched && (
          <div id={errorId} className="input-error-message" role="alert">
            {error}
          </div>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

Input.propTypes = {
  type: PropTypes.string,
  name: PropTypes.string.isRequired,
  label: PropTypes.string,
  error: PropTypes.string,
  helperText: PropTypes.string,
  touched: PropTypes.bool,
  required: PropTypes.bool,
  className: PropTypes.string,
};

export default Input;
