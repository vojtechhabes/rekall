import { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  icon?: string;
}

const Input = ({ label = "Label", icon, ...rest }: InputProps) => {
  return (
    <section className="input-container">
      {icon && (
        <i className="material-symbols-rounded input-container__icon">{icon}</i>
      )}
      <div className="input-container__group">
        <label className="input-container__label">{label}</label>
        <input
          {...rest}
          type="password"
          className="input-container__input"
          placeholder=" "
        />
      </div>
    </section>
  );
};

export default Input;
