import Button from "./Button";

interface HeaderProps {
  title?: string;
  backLink?: string;
}

const Header = ({ title, backLink }: HeaderProps) => {
  return (
    <header className="header">
      <div className="header__content">
        {backLink && (
          <section className="header__actions header__actions--left">
            <Button
              icon={backLink === "/" ? "home" : "arrow_back"}
              format="small"
              color="background"
              to={backLink}
            />
          </section>
        )}
        {title && (
          <h1 className="heading heading--medium header__title">{title}</h1>
        )}

        <section className="header__actions header__actions--right">
          <Button
            icon="search"
            format="small"
            color="background"
            to="/search"
          />
          <Button
            icon="account_circle"
            format="small"
            color="background"
            to="/account"
          />
        </section>
      </div>
    </header>
  );
};

export default Header;
