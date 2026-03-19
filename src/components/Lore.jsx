import React from 'react';
import { motion } from 'framer-motion';

const Lore = () => {
  const cards = [
    {
      title: "1. The Pure Joke",
      desc: "Created in 2013 as a pure joke, Dogecoin was just meant to mock the chaotic cryptocurrency boom. For years, it was worth practically nothing."
    },
    {
      title: "2. Enter Elon Musk",
      desc: "In 2018, the billionaire reached out to Dogecoin's creators to help fight Twitter crypto scammers, sparking his fascination. By 2019, Musk publicly tweeted that it was his \"favorite cryptocurrency.\""
    },
    {
      title: "3. The Dogefather Rises",
      desc: "His relentless memes and massive influence triggered huge buying sprees, sending the joke coin's value into the billions and officially cementing Musk’s title as \"The Dogefather.\""
    },
    {
      title: "4. The Ultimate Punchline",
      desc: "The meme recently crossed into real-world politics. Musk was appointed to co-lead a new government agency designed to slash federal spending. Its official name: the Department of Government Efficiency—or D.O.G.E."
    }
  ];

  return (
    <section id="about" style={{
      padding: '6rem 2rem',
      background: 'var(--bg-main)',
      position: 'relative'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        position: 'relative',
        zIndex: 10
      }}>
        <h2 style={{
          fontSize: '3rem',
          textAlign: 'center',
          color: 'var(--text-main)',
          marginBottom: '4rem',
           fontFamily: 'var(--font-serif)'
        }}>
          THE TALE OF THE <span style={{ color: 'var(--accent-red)' }}>DOGEFATHER</span>
        </h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '2rem'
        }}>
          {cards.map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: idx * 0.2, duration: 0.6, ease: "easeOut" }}
              className="card"
            >
              <h3 style={{ 
                fontSize: '1.5rem', 
                marginBottom: '1rem', 
                color: 'var(--accent-silver)',
                fontFamily: 'var(--font-title)',
                letterSpacing: '2px'
              }}>
                {card.title}
              </h3>
              <p style={{ 
                fontSize: '1rem', 
                color: 'var(--text-main)', 
                opacity: 0.8,
                lineHeight: 1.8
              }}>
                {card.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Lore;
