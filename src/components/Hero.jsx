import React, { useState } from 'react';
import { Copy, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = ({ token }) => {
  const [copied, setCopied] = useState(false);

  const copyAddress = () => {
    navigator.clipboard.writeText(token.address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section style={{
      minHeight: 'calc(100vh - 120px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '4rem 2rem',
      position: 'relative'
    }}>
      <div style={{
        maxWidth: '1400px',
        width: '100%',
        display: 'grid',
        gridTemplateColumns: '1fr 1.5fr',
        gap: '2rem',
        alignItems: 'center'
      }} className="hero-grid">
        
        {/* Left Column: Text & CTA */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{ display: 'flex', flexDirection: 'column', gap: '2rem', paddingRight: '2rem' }}
        >
          <h1 style={{
            fontSize: 'clamp(3rem, 6vw, 5.5rem)',
             fontFamily: 'var(--font-serif)',
            color: 'var(--text-main)',
            textShadow: '0 0 40px rgba(255,255,255,0.2)',
            margin: 0,
            lineHeight: 1.1
          }}>
            THE <br/><span style={{ color: 'var(--accent-red)' }}>DOGEFATHER</span>
          </h1>
          <p style={{
            fontSize: '1.1rem',
            fontFamily: 'var(--font-body)',
            borderLeft: '2px solid var(--accent-red)',
            paddingLeft: '1.5rem',
            color: 'var(--accent-silver)',
            opacity: 0.9,
            maxWidth: '450px'
          }}>
            "I'm gonna make him an offer he can't refuse... to buy the dip."
            The boss of all meme coins has arrived. Join the family before we take over the blockchain.
          </p>

          <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', marginTop: '1rem' }}>
            <button 
              className="btn-red" 
              onClick={() => window.open(`https://pump.fun/coin/${token.address}`, '_blank')}
            >
              Buy on Pump.fun
            </button>
            <button onClick={() => window.open('https://dexscreener.com', '_blank')} style={{
              background: 'transparent', border: '1px solid #fff', color: '#fff'
            }}>
              View Chart
            </button>
          </div>

          {/* CA Copier */}
          <div style={{
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: 'var(--radius-btn)',
            padding: '1rem 1.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            marginTop: '2rem',
            backdropFilter: 'blur(10px)'
          }}>
            <code style={{ fontSize: '0.9rem', wordBreak: 'break-all', fontFamily: 'monospace', color: 'var(--accent-silver)' }}>
              CA: <span style={{ color: '#fff' }}>{token.address}</span>
            </code>
            <motion.button 
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={copyAddress}
              style={{
                padding: '0.5rem',
                minWidth: 'auto',
                background: 'transparent',
                border: 'none',
                color: '#fff',
                boxShadow: 'none'
              }}
            >
              {copied ? <CheckCircle2 color="var(--accent-green)" /> : <Copy />}
            </motion.button>
          </div>
        </motion.div>

        {/* Right Column: Mascot (Bigger) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          style={{ position: 'relative' }}
        >
          <div style={{
            position: 'absolute',
            inset: '-40px',
            background: 'radial-gradient(circle, rgba(211,47,47,0.3) 0%, transparent 70%)',
            zIndex: 0
          }}></div>
          <img 
            src="/assets/gallery2.jpg" 
            alt="Dogefather Mascot" 
            style={{
              width: '100%',
              maxWidth: '850px',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '4px',
              boxShadow: '0 30px 60px rgba(0,0,0,0.9)',
              position: 'relative',
              zIndex: 1
            }} 
          />
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            text-align: center;
          }
          .hero-grid > div:first-child {
            align-items: center;
          }
          .hero-grid p {
            border-left: none !important;
            border-top: 2px solid var(--accent-red);
            padding-left: 0 !important;
            padding-top: 1.5rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
