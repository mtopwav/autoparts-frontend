import "./footer.css";

const columns = [
  {
    title: "Product",
    links: [
      { href: "#product", label: "Why salers use it" },
      { href: "#packages", label: "Packages" },
      { href: "#privacy", label: "Privacy" },
      { href: "#terms", label: "Terms" },
    ],
  },
  {
    title: "Account",
    links: [
      { href: "#signin", label: "Sign in" },
      { href: "#signup", label: "Create account" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="site-footer-brand">
          <a className="site-footer-logo" href="#top">
            <span className="site-footer-mark" aria-hidden="true">A</span>
            Autospare POS
          </a>
          <p>Point of sale for spare parts salers.</p>
        </div>

        {columns.map((column) => (
          <nav key={column.title} className="site-footer-col" aria-label={column.title}>
            <h2>{column.title}</h2>
            {column.links.map((link) => (
              <a key={link.href} href={link.href}>{link.label}</a>
            ))}
          </nav>
        ))}
      </div>

      <div className="site-footer-bar">
        <p>© 2026 Autospare POS</p>
        <p>Developed by <strong>FRECOM TECHNOLOGY</strong></p>
      </div>
    </footer>
  );
}
