import React, { useState } from 'react';
import { aiService } from '../services/api';
import { speakText } from '../services/audio';
import ReactMarkdown from 'react-markdown';

const alfabeto = [
  { letra: 'A', animal: 'Abeja', emoji: '🐝' },
  { letra: 'B', animal: 'Búho', emoji: '🦉' },
  { letra: 'C', animal: 'Cocodrilo', emoji: '🐊' },
  { letra: 'D', animal: 'Delfín', emoji: '🐬' },
  { letra: 'E', animal: 'Elefante', emoji: '🐘' }
];

export default function Letras() {
  const [selected, setSelected] = useState(null);
  const [lunaResponse, setLunaResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSelect = async (item) => {
    setSelected(item);
    setLoading(true);
    setLunaResponse('');
    try {
      const response = await aiService.getLetras(item.letra, item.animal);
      
      // Manejar el caso donde la API da un error encapsulado (como cuando la API key es inválida)
      if (response.error) {
        throw new Error(response.error);
      }
      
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
      <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>¡Descubre las Letras! 🅰️</h2>
      
      <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap' }}>
        {alfabeto.map((item) => (
          <button 
            key={item.letra}
            onClick={() => handleSelect(item)}
            className="hover-bounce"
            style={{
              padding: '20px 30px',
              fontSize: '3rem',
              background: selected?.letra === item.letra ? 'var(--primary-color)' : 'white',
              color: selected?.letra === item.letra ? 'white' : 'var(--text-dark)',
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
            {item.letra}
            <span style={{ fontSize: '2rem' }}>{item.emoji}</span>
          </button>
        ))}
      </div>

      {selected && (
        <div className="glass fade-in" style={{ marginTop: '40px', padding: '30px', maxWidth: '800px', margin: '40px auto 0' }}>
          <h3 style={{ fontSize: '2rem', marginBottom: '20px' }}>{selected.animal} {selected.emoji}</h3>
          {loading ? (
            <p>Luna está pensando una sorpresa para ti... ✨🐾</p>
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
