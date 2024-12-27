import { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  icon?: string;
}

const Input = ({ label = "Label", icon, ...rest }: InputProps) => {
  return (
    <section className="form__input-container">
      {icon && (
        <i className="material-symbols-rounded form__input-container__icon">
          {icon}
        </i>
      )}
      <div className="form__input-container__group">
        <label className="form__input-container__group__label">{label}</label>
        <input
          {...rest}
          type="password"
          className="form__input-container__group__input"
          placeholder=" "
        />
      </div>
    </section>
  );
};

export default Input;
