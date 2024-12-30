import { Link } from "react-router";

interface HeaderProps {
  title: string;
  backLink?: string;
}

const Header = ({ title, backLink }: HeaderProps) => {
  return (
    <header className="header">
      <div className="header__content">
        {backLink && (
          <section className="header__actions header__actions--left">
            <Link
              className="button button--background button--small-icon"
              to={backLink}
            >
              <i className="material-symbols-rounded">arrow_back</i>
            </Link>
          </section>
        )}
        <h1 className="heading heading--medium header__title">{title}</h1>
        <section className="header__actions header__actions--right">
          <button className="button button--background button--small-icon">
            <i className="material-symbols-rounded">search</i>
          </button>
          <button className="button button--background button--small-icon">
            <i className="material-symbols-rounded">more_vert</i>
          </button>
        </section>
      </div>
    </header>
  );
};

export default Header;
