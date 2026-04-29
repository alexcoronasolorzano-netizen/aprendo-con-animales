import React, { useState } from 'react';
import { aiService } from '../services/api';
import { speakText } from '../services/audio';
import ReactMarkdown from 'react-markdown';

const cuentos = [
  { titulo: 'El oso goloso', emoji: '🐻' },
  { titulo: 'La mariposa valiente', emoji: '🦋' },
  { titulo: 'El sapo cantor', emoji: '🐸' }
];

export default function Cuentitos() {
  const [selected, setSelected] = useState(null);
  const [lunaResponse, setLunaResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSelect = async (cuento) => {
    setSelected(cuento);
    setLoading(true);
    setLunaResponse('');
    try {
      const response = await aiService.getCuentitos(cuento.titulo);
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
      <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>¡Hora del Cuentito! 📖</h2>
      
      <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap' }}>
        {cuentos.map((cuento) => (
          <button 
            key={cuento.titulo}
            onClick={() => handleSelect(cuento)}
            className="hover-bounce"
            style={{
              padding: '20px 40px',
              fontSize: '1.5rem',
              background: selected?.titulo === cuento.titulo ? 'var(--primary-color)' : 'white',
              color: selected?.titulo === cuento.titulo ? 'white' : 'var(--text-dark)',
              border: 'none',
              borderRadius: 'var(--radius-lg)',
              boxShadow: 'var(--shadow-md)',
              cursor: 'pointer',
              fontWeight: 800,
              display: 'flex',
              alignItems: 'center',
              gap: '15px'
            }}
          >
            <span style={{ fontSize: '2.5rem' }}>{cuento.emoji}</span>
            {cuento.titulo}
          </button>
        ))}
      </div>

      {selected && (
        <div className="glass fade-in" style={{ marginTop: '40px', padding: '30px', maxWidth: '800px', margin: '40px auto 0' }}>
          <h3 style={{ fontSize: '2rem', marginBottom: '20px' }}>{selected.emoji} {selected.titulo}</h3>
          <p style={{ fontStyle: 'italic', color: '#666', marginBottom: '20px' }}>
            Había una vez un lindo {selected.emoji} que quería aprender muchas cosas nuevas...
          </p>
          <hr style={{ margin: '20px 0', border: '1px solid var(--secondary-light)' }} />
          {loading ? (
            <p>Luna está pensando unas preguntas divertidas... ✨🐾</p>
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
