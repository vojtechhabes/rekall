import { ButtonHTMLAttributes } from "react";
import { Link } from "react-router";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label?: string;
  icon?: string;
  format: "small" | "normal" | "large";
  color:
    | "primary"
    | "secondary"
    | "background"
    | "container"
    | "transparent"
    | "danger"
    | "success";
  to?: string;
}

const Button = ({ label, icon, format, color, to, ...rest }: ButtonProps) => {
  return (
    <>
      {!to ? (
        <button
          {...rest}
          className={`button button--primary button--${format} button--${color}`}
        >
          {icon && (
            <i className="material-symbols-rounded button__icon">{icon}</i>
          )}
          {label && <span className="button__text">{label}</span>}
        </button>
      ) : (
        <Link to={to} className={`button button--${color} button--${format}`}>
          {icon && (
            <i className="material-symbols-rounded button__icon">{icon}</i>
          )}
          {label && <span className="button__text">{label}</span>}
        </Link>
      )}
    </>
  );
};

export default Button;
