import React from 'react';

const TickerBar = ({ token }) => {
  return (
    <div className="marquee-container">
      <div className="marquee-content">
        {Array(10).fill(`${token.ticker} - THE BOSS - `).map((text, i) => (
          <span key={i} style={{ paddingRight: '2rem' }}>{text}</span>
        ))}
      </div>
      <div className="marquee-content">
        {Array(10).fill(`${token.ticker} - THE BOSS - `).map((text, i) => (
          <span key={`dup-${i}`} style={{ paddingRight: '2rem' }}>{text}</span>
        ))}
      </div>
    </div>
  );
};

export default TickerBar;
