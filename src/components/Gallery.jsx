import React from 'react';
import { motion } from 'framer-motion';

const Gallery = () => {
  const images = [
    '/assets/gallery1.jpg',
    '/assets/gallery2.jpg',
    '/assets/gallery3.jpg',
    '/assets/gallery4.jpg',
    '/assets/gallery5.jpg',
    '/assets/gallery6.jpg'
  ];

  return (
    <section id="gallery" style={{ padding: '6rem 2rem', background: 'var(--bg-main)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ 
          fontSize: '3rem', 
          textAlign: 'center', 
          marginBottom: '3rem',
          color: 'var(--text-main)',
          fontFamily: 'var(--font-serif)'
        }}>
          THE <span style={{ color: 'var(--accent-red)' }}>ARCHIVES</span>
        </h2>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem'
        }}>
          {images.map((src, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
              style={{
                borderRadius: '4px',
                overflow: 'hidden',
                boxShadow: '0 10px 30px rgba(0,0,0,0.8)',
                border: '1px solid rgba(255,255,255,0.05)',
                aspectRatio: '1',
                background: '#000'
              }}
            >
              <img 
                src={src} 
                alt={`DogeFather Gallery ${idx + 1}`} 
                style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
