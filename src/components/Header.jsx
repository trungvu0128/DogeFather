import React from 'react';
import { Menu, X } from 'lucide-react';

const Header = ({ token }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <header style={{
      padding: '1rem 2rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      position: 'relative'
    }}>
      <div style={{
        fontFamily: 'var(--font-serif)',
        fontSize: '2rem',
        fontWeight: '900',
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        color: 'var(--text-main)',
        textShadow: '0 0 10px rgba(255,255,255,0.2)'
      }}>
        {token.name}
      </div>

      <nav className={`nav-links ${isOpen ? 'open' : ''}`} style={{
        display: 'flex',
        gap: '2rem',
        alignItems: 'center'
      }}>
        <a href="#about" style={linkStyle}>The Tale</a>
        <a href="#gallery" style={linkStyle}>Archives</a>
        <a href="#chart" style={linkStyle}>Market</a>
        <button style={{ marginLeft: '1rem' }} className="btn-red" onClick={() => window.open(`https://pump.fun/coin/${token.address}`, '_blank')}>
          Buy Now
        </button>
      </nav>

      <button className="mobile-menu" onClick={() => setIsOpen(!isOpen)} style={{
        display: 'none',
        background: 'transparent',
        border: 'none',
        boxShadow: 'none',
        padding: 0,
        color: 'var(--text-main)'
      }}>
        {isOpen ? <X size={32} /> : <Menu size={32} />}
      </button>

      <style>{`
        a {
          text-decoration: none;
          color: var(--accent-silver);
          font-family: var(--font-title);
          font-size: 1.1rem;
          letter-spacing: 2px;
          transition: all 0.2s;
        }
        a:hover {
          color: var(--text-main);
          transform: translateY(-2px);
        }
        @media (max-width: 768px) {
          .mobile-menu {
            display: block !important;
          }
          .nav-links {
            position: absolute;
            top: 100%;
            left: 0;
            width: 100%;
            background: var(--bg-secondary);
            flex-direction: column;
            padding: 2rem;
            border-bottom: 1px solid rgba(255,255,255,0.1);
            display: none !important;
          }
          .nav-links.open {
            display: flex !important;
          }
          .nav-links button {
            width: 100%;
            margin-left: 0 !important;
          }
        }
      `}</style>
    </header>
  );
};

const linkStyle = {
  textTransform: 'uppercase'
};

export default Header;
