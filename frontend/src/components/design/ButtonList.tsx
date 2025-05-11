import { Link } from "react-router";

interface ButtonListProps {
  items: {
    icon?: string;
    label: string;
    to?: string;
    onClick?: () => void;
  }[];
}

const ButtonList = ({ items }: ButtonListProps) => {
  return (
    <ul className="button-list">
      {items.map((item, index) => (
        <li key={index}>
          {item.to ? (
            <Link
              to={item.to}
              className="button-list__item"
              {...(item.onClick && { onClick: item.onClick })}
            >
              {item.icon && (
                <i className="material-symbols-rounded button-list__icon">
                  {item.icon}
                </i>
              )}
              <span className="button-list__text">{item.label}</span>
            </Link>
          ) : (
            <button
              className="button-list__item"
              {...(item.onClick && { onClick: item.onClick })}
            >
              {item.icon && (
                <i className="material-symbols-rounded button-list__icon">
                  {item.icon}
                </i>
              )}
              <span className="button-list__text">{item.label}</span>
            </button>
          )}
        </li>
      ))}
    </ul>
  );
};

export default ButtonList;
