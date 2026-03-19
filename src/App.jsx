import React from 'react';
import TickerBar from './components/TickerBar';
import Header from './components/Header';
import Hero from './components/Hero';
import Lore from './components/Lore';
import Gallery from './components/Gallery';
import Chart from './components/Chart';
import Footer from './components/Footer';

const TOKEN_INFO = {
  name: "DOGEFATHER",
  ticker: "$DOGE",
  address: "HYX5gHBDwyHtTgbY2AxZfa8m7gNgHDwxyBxzsyzNpump"
};

function App() {
  return (
    <div className="app-container" style={{ position: 'relative', minHeight: '100vh', overflowX: 'hidden' }}>
      {/* Cinematic Overlays */}
      <div className="cinematic-overlay scanlines"></div>
      <div className="cinematic-overlay grain"></div>

      <div className="sticky-header-wrap">
        <TickerBar token={TOKEN_INFO} />
        <Header token={TOKEN_INFO} />
      </div>

      <main style={{ paddingBottom: '4rem' }}>
        <Hero token={TOKEN_INFO} />
        <Lore />
        <Gallery />
        <Chart token={TOKEN_INFO} />
      </main>

      <Footer token={TOKEN_INFO} />
    </div>
  );
}

export default App;
