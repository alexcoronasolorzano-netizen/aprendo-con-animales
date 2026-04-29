import React, { useState } from 'react';
import { aiService } from '../services/api';
import { speakText } from '../services/audio';
import ReactMarkdown from 'react-markdown';

const animales = [
  { animal: 'León', emoji: '🦁' },
  { animal: 'Gato', emoji: '🐱' },
  { animal: 'Pato', emoji: '🦆' },
  { animal: 'Mono', emoji: '🐒' }
];

export default function Palabras() {
  const [selected, setSelected] = useState(null);
  const [lunaResponse, setLunaResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSelect = async (item) => {
    setSelected(item);
    setLoading(true);
    setLunaResponse('');
    try {
      const response = await aiService.getPalabras(item.animal, item.emoji);
      if (response.error) throw new Error(response.error);
      setLunaResponse(response.reply);
      speakText(response.reply);
    } catch (error) {
      const msg = "¡Uy! Hay un problema de conexión con la magia. 🌿 Dile a un adulto que revise la llave (API Key).";
      setLunaResponse(msg);
      speakText(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fade-in" style={{ padding: '20px' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>¡Adivina la Palabra! 🦁</h2>
      
      <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap' }}>
        {animales.map((item) => (
          <button 
            key={item.animal}
            onClick={() => handleSelect(item)}
            className="hover-bounce"
            style={{
              padding: '20px 40px',
              fontSize: '2rem',
              background: selected?.animal === item.animal ? 'var(--accent-color)' : 'white',
              color: 'var(--text-dark)',
              border: 'none',
              borderRadius: 'var(--radius-lg)',
              boxShadow: 'var(--shadow-md)',
              cursor: 'pointer',
              fontWeight: 800,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '10px'
            }}
          >
            <span style={{ fontSize: '3rem' }}>{item.emoji}</span>
            {item.animal}
          </button>
        ))}
      </div>

      {selected && (
        <div className="glass fade-in" style={{ marginTop: '40px', padding: '30px', maxWidth: '800px', margin: '40px auto 0' }}>
          {loading ? (
            <p>Luna está buscando datos curiosos... ✨🐾</p>
          ) : (
            <div style={{ fontSize: '1.2rem' }}>
              <ReactMarkdown>{lunaResponse}</ReactMarkdown>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
