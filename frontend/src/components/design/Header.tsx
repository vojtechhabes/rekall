import Button from "./Button";
import { useLocation } from "react-router";
import { useContent } from "../../contexts/ContentContext";
import { useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { useNavigate } from "react-router";
import { useAuth } from "../../contexts/AuthContext";
import PaymentModal from "./PaymentModal";
import { ModalHandle } from "./Modal";

interface HeaderProps {
  backLink?: string;
}

const Header = ({ backLink }: HeaderProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const { sets } = useContent();
  const [showSearch, setShowSearch] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const bigSearchRef = useRef<HTMLDivElement>(null);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const paymentModalRef = useRef<ModalHandle>(null);

  const closeSearch = () => {
    if (bigSearchRef.current && searchContainerRef.current) {
      const tl = gsap.timeline();

      tl.to(searchContainerRef.current, {
        opacity: 0,
        y: -10,
        duration: 0.3,
        ease: "power2.inOut",
      })
        .to(
          bigSearchRef.current,
          {
            opacity: 0,
            duration: 0.3,
            ease: "power2.inOut",
          },
          "-=0.2"
        )
        .call(() => {
          setShowSearch(false);
        });
    } else {
      setShowSearch(false);
    }
  };

  useEffect(() => {
    if (showSearch && bigSearchRef.current && searchContainerRef.current) {
      gsap.set(bigSearchRef.current, { opacity: 0 });
      gsap.set(searchContainerRef.current, {
        opacity: 0,
        y: 10,
      });

      const tl = gsap.timeline();

      tl.to(bigSearchRef.current, {
        opacity: 1,
        duration: 0.3,
        ease: "power2.outIn",
      })
        .to(
          searchContainerRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.3,
            ease: "power2.outIn",
          },
          "-=0.2"
        )
        .call(() => {
          searchInputRef.current?.focus();
        });
    }
  }, [showSearch]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && showSearch) {
        closeSearch();
      }
    };

    if (showSearch) {
      document.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [showSearch]);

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

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchInputRef.current?.value.trim();
    if (query && query.length >= 3) {
      closeSearch();
      const searchParams = new URLSearchParams();
      searchParams.set("query", query);
      navigate(`/search?${searchParams.toString()}`);
    }
  };

  return (
    <>
      {showSearch && (
        <div className="big-search" ref={bigSearchRef} onClick={closeSearch}>
          <section
            className="big-search__container"
            ref={searchContainerRef}
            onClick={(e) => {
              e.stopPropagation();
              searchInputRef.current?.focus();
            }}
          >
            <form className="big-search__form" onSubmit={handleSearch}>
              <input
                className="big-search__input"
                type="text"
                placeholder="Ask about your content..."
                ref={searchInputRef}
              />
              <Button icon="search" format="normal" color="primary" />
            </form>
          </section>
        </div>
      )}
      <header className="header">
        <div className="header__content">
          <section className="header__actions header__actions--left">
            {user &&
              new Date(user.createdAt).getTime() >
                Date.now() - 14 * 24 * 60 * 60 * 1000 &&
              user.paymentType === "none" && (
                <Button
                  icon="star"
                  format="small"
                  color="primary"
                  onClick={() => paymentModalRef.current?.open()}
                />
              )}
            {currentBackLink && (
              <Button
                icon={currentBackLink === "/" ? "home" : "arrow_back"}
                format="small"
                color="background"
                to={currentBackLink}
              />
            )}
          </section>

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
              onClick={() => setShowSearch(!showSearch)}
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
      <PaymentModal ref={paymentModalRef} />
    </>
  );
};

export default Header;
