export const API_URL = 'http://localhost:3001/api';

export const aiService = {
  async getLetras(letra, animal) {
    const res = await fetch(`${API_URL}/letras`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ letra, animal })
    });
    return res.json();
  },
  
  async getSilabas(silaba) {
    const res = await fetch(`${API_URL}/silabas`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ silaba })
    });
    return res.json();
  },
  
  async getPalabras(animal, emoji) {
    const res = await fetch(`${API_URL}/palabras`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ animal, emoji })
    });
    return res.json();
  },
  
  async getCuentitos(titulo) {
    const res = await fetch(`${API_URL}/cuentitos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ titulo })
    });
    return res.json();
  },
  
  async analyzeDibujo(animal, imageBase64) {
    const res = await fetch(`${API_URL}/dibujo`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ animal, imageBase64 })
    });
    return res.json();
  },
  
  async chatLibre(message) {
    const res = await fetch(`${API_URL}/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message })
    });
    return res.json();
  }
};
