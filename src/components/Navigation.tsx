import { useRef, useState } from "react";
import { Navbar, Container, Nav } from "react-bootstrap";
import { Link, useLocation } from "react-router-dom";
import { localePath, pathWithoutLocale } from "../data/locale";
import { useDismiss } from "../hooks/useDismiss";
import { useLocale, useMessages } from "../hooks/useLocale";
import { isActivePath } from "../utils/isActivePath";
import LanguageMenu from "./LanguageMenu";

const Navigation = () => {
  const currentPath = pathWithoutLocale(useLocation().pathname);
  const locale = useLocale();
  const { siteName, nav, toggleMenu } = useMessages();
  const [isExpanded, setIsExpanded] = useState(false);
  const navbarRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const collapse = () => setIsExpanded(false);

  useDismiss({
    isOpen: isExpanded,
    containerRef: navbarRef,
    triggerRef: toggleRef,
    setIsOpen: setIsExpanded,
  });

  const navLinks = [
    { path: "/", label: nav.home },
    { path: "/about", label: nav.about },
    { path: "/portfolio", label: nav.portfolio },
    { path: "/resume", label: nav.resume },
  ];

  return (
    <Navbar
      ref={navbarRef}
      className="navbar-lavender navbar-dark navbar-glass"
      expand="lg"
      fixed="top"
      expanded={isExpanded}
      onToggle={setIsExpanded}
    >
      <Container fluid className="site-container">
        <Navbar.Brand as={Link} to={localePath(locale, "/")} className="me-4" onClick={collapse}>
          {siteName}
        </Navbar.Brand>
        <div className="navbar-actions d-lg-none">
          <LanguageMenu />
          <Navbar.Toggle
            ref={toggleRef}
            aria-controls="basic-navbar-nav"
            aria-expanded={isExpanded}
            label={toggleMenu}
          />
        </div>
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            {navLinks.map(({ path, label }) => {
              const isActive = isActivePath(path, currentPath);
              return (
                <Nav.Link
                  key={path}
                  as={Link}
                  to={localePath(locale, path)}
                  className={isActive ? "active" : ""}
                  aria-current={isActive ? "page" : undefined}
                  onClick={collapse}
                >
                  <span className="nav-link-label" data-label={label}>
                    {label}
                  </span>
                </Nav.Link>
              );
            })}
          </Nav>
          <LanguageMenu className="d-none d-lg-block" />
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Navigation;
