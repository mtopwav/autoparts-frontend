import { useState } from "react";
import "./header.css";

const links = [
  { href: "#product", label: "Product" },
  { href: "#packages", label: "Packages" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="site-header-bar">
        <a className="site-logo" href="#top" onClick={close}>
          <span className="site-mark" aria-hidden="true">A</span>
          Autospare POS
        </a>

        <button
          type="button"
          className="site-menu-btn"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>

        <nav id="site-nav" className={open ? "is-open" : ""} aria-label="Main">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={close}>
              {link.label}
            </a>
          ))}
          <a className="site-signin" href="#signin" onClick={close}>Sign in</a>
          <a className="site-signup" href="#signup" onClick={close}>Create account</a>
        </nav>
      </div>
    </header>
  );
}
