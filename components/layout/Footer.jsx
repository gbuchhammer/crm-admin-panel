import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="app-footer">
      <span>
        Copyright © <span className="app-footer__brand">Company YP</span> {year}
      </span>
    </footer>
  );
}
