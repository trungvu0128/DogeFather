import React from 'react';
import { Send, Twitter } from 'lucide-react';

const Footer = ({ token }) => {
  return (
    <footer style={{
      background: 'var(--bg-main)',
      color: 'var(--text-main)',
      padding: '4rem 2rem 2rem',
      textAlign: 'center',
      borderTop: '1px solid rgba(255,255,255,0.05)'
    }}>
      <div style={{
        maxWidth: '800px',
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '2rem'
      }}>
        <h3 style={{ 
          fontSize: '2.5rem', 
          color: 'var(--text-main)',
          fontFamily: 'var(--font-serif)'
         }}>
          JOIN THE <span style={{color: 'var(--accent-red)'}}>FAMILY</span>
        </h3>
        
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <button style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', background: 'transparent', border: '1px solid #fff', color: '#fff' }}>
            <Twitter size={20} />
            TWITTER
          </button>
        </div>

        <p style={{ marginTop: '2rem', fontSize: '1rem', color: 'var(--accent-silver)' }}>
          &copy; {new Date().getFullYear()} {token.name}. Not financial advice. Built for the culture.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
