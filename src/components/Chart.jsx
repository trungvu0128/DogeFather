import React from 'react';
import { motion } from 'framer-motion';

const Chart = ({ token }) => {
  return (
    <section id="chart" style={{ padding: '6rem 2rem', background: 'var(--bg-secondary)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        
        {/* Tokenomics Summary */}
        <div id="tokenomics" style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '2rem',
          flexWrap: 'wrap',
          marginBottom: '5rem'
        }}>
          {['1B Total Supply', 'LP Burned', '0% Taxes'].map((stat, i) => (
            <motion.div 
              key={i}
              whileHover={{ scale: 1.05, y: -5 }}
              className="card"
              style={{
                flex: '1 1 250px',
                textAlign: 'center',
                padding: '2rem',
                border: '1px solid rgba(255,255,255,0.05)',
                background: 'var(--bg-main)'
              }}
            >
              <h4 style={{ 
                fontSize: '1.25rem', 
                margin: 0, 
                color: 'var(--accent-silver)',
                fontFamily: 'var(--font-title)',
                letterSpacing: '3px'
              }}>{stat}</h4>
            </motion.div>
          ))}
        </div>

        {/* Chart Container */}
        <h2 style={{ 
          fontSize: '3rem', 
          textAlign: 'center', 
          marginBottom: '2rem',
          fontFamily: 'var(--font-serif)'
         }}>
          DEX <span style={{ color: 'var(--accent-red)' }}>SCREENER</span>
        </h2>
        <div className="card" style={{ padding: 0, overflow: 'hidden', height: '600px', background: '#000', border: '1px solid rgba(255,255,255,0.1)' }}>
          <iframe 
            src={`https://dexscreener.com/solana/${token.address}?embed=1&theme=dark`}
            title="DexScreener Chart"
            style={{ width: '100%', height: '100%', border: 'none' }}
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default Chart;
