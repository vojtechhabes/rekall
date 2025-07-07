import { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  icon?: string;
}

const Input = ({ label, icon, ...rest }: InputProps) => {
  return (
    <section className="input-container">
      {icon && (
        <i className="material-symbols-rounded input-container__icon">{icon}</i>
      )}
      <div className="input-container__group">
        {label && <label className="input-container__label">{label}</label>}
        <input
          {...rest}
          className="input-container__input"
          placeholder={rest.placeholder || " "}
        />
      </div>
    </section>
  );
};

export default Input;
