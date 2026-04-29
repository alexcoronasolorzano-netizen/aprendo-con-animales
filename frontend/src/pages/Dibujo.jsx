import React, { useRef, useState, useEffect } from 'react';
import { aiService } from '../services/api';
import { speakText } from '../services/audio';
import ReactMarkdown from 'react-markdown';

export default function Dibujo() {
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [lunaResponse, setLunaResponse] = useState('');
  const [loading, setLoading] = useState(false);
  const [animal, setAnimal] = useState('Gato'); // Por defecto
  const [color, setColor] = useState('#2C3E50');
  
  const animales = ['Gato 🐱', 'Perro 🐶', 'Mariposa 🦋', 'Dinosaurio 🦖'];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      // Set white background
      ctx.fillStyle = "white";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
    }
  }, []);

  const startDrawing = (e) => {
    const { offsetX, offsetY } = e.nativeEvent;
    const ctx = canvasRef.current.getContext('2d');
    ctx.beginPath();
    ctx.moveTo(offsetX, offsetY);
    setIsDrawing(true);
  };

  const draw = (e) => {
    if (!isDrawing) return;
    const { offsetX, offsetY } = e.nativeEvent;
    const ctx = canvasRef.current.getContext('2d');
    ctx.lineTo(offsetX, offsetY);
    ctx.strokeStyle = color;
    ctx.lineWidth = 5;
    ctx.stroke();
  };

  const stopDrawing = () => {
    const ctx = canvasRef.current.getContext('2d');
    ctx.closePath();
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    setLunaResponse('');
  };

  const handleAnalyze = async () => {
    const canvas = canvasRef.current;
    const base64Image = canvas.toDataURL('image/jpeg');
    setLoading(true);
    setLunaResponse('');
    
    try {
      const cleanAnimal = animal.split(' ')[0]; // Quitar emoji para el prompt
      const response = await aiService.analyzeDibujo(cleanAnimal, base64Image);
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
    <div className="fade-in" style={{ padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>¡A Dibujar! 🎨</h2>
      
      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px', alignItems: 'center' }}>
        <span style={{ fontWeight: 800 }}>¿Qué vamos a dibujar?</span>
        <select 
          value={animal} 
          onChange={(e) => setAnimal(e.target.value)}
          style={{ padding: '10px', borderRadius: '8px', fontSize: '1.2rem', border: '2px solid var(--secondary-color)' }}
        >
          {animales.map(a => <option key={a} value={a}>{a}</option>)}
        </select>
        
        <input 
          type="color" 
          value={color} 
          onChange={(e) => setColor(e.target.value)} 
          style={{ width: '40px', height: '40px', cursor: 'pointer', border: 'none' }}
        />
      </div>

      <div className="glass" style={{ padding: '10px', display: 'inline-block' }}>
        <canvas
          ref={canvasRef}
          width={600}
          height={400}
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseOut={stopDrawing}
          style={{ border: '4px dashed var(--secondary-light)', borderRadius: '16px', cursor: 'crosshair', background: 'white' }}
        />
      </div>

      <div style={{ marginTop: '20px', display: 'flex', gap: '20px' }}>
        <button 
          onClick={clearCanvas} 
          className="btn-primary" 
          style={{ background: 'var(--text-dark)' }}
        >
          Borrar 🗑️
        </button>
        <button 
          onClick={handleAnalyze} 
          className="btn-primary"
          disabled={loading}
        >
          {loading ? 'Luna está mirando... 👀' : '¡Míralo Luna! ✨'}
        </button>
      </div>

      {lunaResponse && (
        <div className="glass fade-in" style={{ marginTop: '30px', padding: '20px', maxWidth: '600px', width: '100%' }}>
          <h3 style={{ color: 'var(--primary-color)' }}>Luna dice:</h3>
          <div style={{ fontSize: '1.2rem', marginTop: '10px' }}>
            <ReactMarkdown>{lunaResponse}</ReactMarkdown>
          </div>
        </div>
      )}
    </div>
  );
}
