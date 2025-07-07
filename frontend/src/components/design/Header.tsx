import Button from "./Button";
import Input from "./Input";
import { useState, useEffect } from "react";
import { useNavigate, useLocation, useSearchParams } from "react-router";

interface HeaderProps {
  title?: string;
  backLink?: string;
}

const Header = ({ title, backLink }: HeaderProps) => {
  const [showSearch, setShowSearch] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  const isSearchPage = location.pathname === "/search";
  const currentQuery = searchParams.get("query") || "";

  useEffect(() => {
    if (isSearchPage) {
      setShowSearch(true);
    }
  }, [isSearchPage]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.currentTarget as HTMLFormElement;
    const formData = new FormData(form);
    const query = formData.get("query") as string;
    if (query.trim()) {
      navigate(`/search?query=${encodeURIComponent(query.trim())}`);
    }
  };

  const handleSearchCancel = () => {
    if (isSearchPage) {
      navigate("/");
    } else {
      setShowSearch(false);
    }
  };

  return (
    <header className="header">
      <div className="header__content">
        {backLink && !showSearch && (
          <section className="header__actions header__actions--left">
            <Button
              icon={backLink === "/" ? "home" : "arrow_back"}
              format="small"
              color="background"
              to={backLink}
            />
          </section>
        )}
        {title && !showSearch && (
          <h1 className="heading heading--medium header__title">{title}</h1>
        )}
        {showSearch ? (
          <form onSubmit={handleSearch} className="header__search-form">
            <Input
              name="query"
              icon="search"
              type="text"
              autoFocus
              required
              placeholder="Ask about workspace..."
              defaultValue={currentQuery}
            />
            <section className="header__search-actions">
              <Button
                type="submit"
                icon="search"
                format="normal"
                color="primary"
              />
              <Button
                type="button"
                icon="close"
                format="normal"
                color="secondary"
                onClick={handleSearchCancel}
              />
            </section>
          </form>
        ) : (
          <section className="header__actions header__actions--right">
            <Button
              icon="search"
              format="small"
              color="background"
              onClick={() => setShowSearch(true)}
            />
            <Button
              icon="account_circle"
              format="small"
              color="background"
              to="/account"
            />
          </section>
        )}
      </div>
    </header>
  );
};

export default Header;
