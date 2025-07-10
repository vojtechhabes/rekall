import Button from "./Button";
import { useLocation } from "react-router";
import { useContent } from "../../contexts/ContentContext";

interface HeaderProps {
  backLink?: string;
}

const Header = ({ backLink }: HeaderProps) => {
  const location = useLocation();
  const { sets } = useContent();

  const getBackLink = () => {
    if (backLink) return backLink;

    const path = location.pathname;
    if (path === "/") return undefined;
    if (path === "/search" || path === "/account") return "/";
    if (path.startsWith("/folder/")) return "/";

    if (path.startsWith("/set/")) {
      const setId = path.split("/")[2];
      const currentSet = sets.get(setId);

      if (path.endsWith("/edit")) {
        return `/set/${setId}`;
      }
      if (path.endsWith("/learn")) {
        return `/set/${setId}`;
      }

      if (currentSet?.parentFolderId) {
        return `/folder/${currentSet.parentFolderId}`;
      }
      return "/";
    }

    return "/";
  };

  const currentBackLink = getBackLink();
  return (
    <header className="header">
      <div className="header__content">
        {currentBackLink && (
          <section className="header__actions header__actions--left">
            <Button
              icon={currentBackLink === "/" ? "home" : "arrow_back"}
              format="small"
              color="background"
              to={currentBackLink}
            />
          </section>
        )}

        <div className="header__title-container">
          <img
            className="header__logo"
            src="/symbol_logo.svg"
            alt="Rekall logo"
          />
          <h1 className="heading heading--medium header__title">Rekall</h1>
        </div>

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
