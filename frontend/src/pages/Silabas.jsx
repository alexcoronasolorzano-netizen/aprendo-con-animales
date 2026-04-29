import React, { useState } from 'react';
import { aiService } from '../services/api';
import { speakText } from '../services/audio';
import ReactMarkdown from 'react-markdown';

const silabasBase = ['MA', 'PE', 'SI', 'TO', 'LU'];

export default function Silabas() {
  const [selected, setSelected] = useState(null);
  const [lunaResponse, setLunaResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSelect = async (silaba) => {
    setSelected(silaba);
    setLoading(true);
    setLunaResponse('');
    try {
      const response = await aiService.getSilabas(silaba);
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
      <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>¡Armemos Sílabas! 🧩</h2>
      
      <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap' }}>
        {silabasBase.map((silaba) => (
          <button 
            key={silaba}
            onClick={() => handleSelect(silaba)}
            className="hover-bounce"
            style={{
              padding: '20px 40px',
              fontSize: '2.5rem',
              background: selected === silaba ? 'var(--secondary-color)' : 'white',
              color: selected === silaba ? 'white' : 'var(--text-dark)',
              border: 'none',
              borderRadius: 'var(--radius-lg)',
              boxShadow: 'var(--shadow-md)',
              cursor: 'pointer',
              fontWeight: 800,
            }}
          >
            {silaba}
          </button>
        ))}
      </div>

      {selected && (
        <div className="glass fade-in" style={{ marginTop: '40px', padding: '30px', maxWidth: '800px', margin: '40px auto 0' }}>
          <h3 style={{ fontSize: '2rem', marginBottom: '20px' }}>Sílaba: {selected}</h3>
          {loading ? (
            <p>Luna está pensando palabras divertidas... ✨🐾</p>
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
