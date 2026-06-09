import { Telescope } from 'lucide-react';
import './Header.css';

export function Header() {
  return (
    <header className="site-header glass-panel">
      <div className="header-container">
        <div className="header-brand">
          <Telescope size={24} color="var(--color-accent)" />
          <span className="brand-name">ASTRO Planetário</span>
        </div>
        <nav className="header-nav">
          <a href="#attractions">Sessões</a>
          <a href="#store">Loja</a>
        </nav>
      </div>
    </header>
  );
}
