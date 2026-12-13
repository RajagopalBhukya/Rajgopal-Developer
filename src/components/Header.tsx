import { useState } from "react";
import { pages } from "../data/navigation";
export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          setOpen(false);
          document.querySelector<HTMLButtonElement>(".menu")?.focus();
        }
      }}
    >
      <div className="nav">
        <a className="brand" href="/" aria-label="Rb. — Rajagopal Bhukya, home">
          Rb<span>.</span>
        </a>
        <nav
          id="main-nav"
          aria-label="Main navigation"
          className={open ? "open" : ""}
        >
          {pages.map(([label, path]) => (
            <a
              key={path}
              href={path}
              onClick={() => setOpen(false)}
              aria-current={location.pathname === path ? "page" : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
        <a
          className="contactlink"
          aria-current={location.pathname === "/contact/" ? "page" : undefined}
          href="/#contact"
        >
          Get in touch
        </a>
        <button
          className="menu"
          aria-label={open ? "Close navigation menu" : "Menu"}
          aria-controls="main-nav"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
    </header>
  );
}
