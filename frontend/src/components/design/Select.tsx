import { SelectHTMLAttributes } from "react";

interface Option {
  value: string;
  label: string;
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  icon?: string;
  options: Option[];
}

const Select = ({ label = "Label", icon, options, ...rest }: SelectProps) => {
  return (
    <section className="input-container">
      {icon && (
        <i className="material-symbols-rounded input-container__icon">{icon}</i>
      )}
      <div className="input-container__group">
        <label className="input-container__label">{label}</label>
        <select {...rest} className="input-container__input">
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </section>
  );
};

export default Select;
