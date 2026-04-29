import React, { useState, useRef, useEffect } from 'react';
import { Send, X } from 'lucide-react';
import { aiService } from '../services/api';
import { speakText } from '../services/audio';
import ReactMarkdown from 'react-markdown';

export default function LunaChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "¡Hola! Soy Luna 🌿 tu amiga mágica. ¿Qué vamos a aprender hoy? 🐾", sender: "luna" }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setMessages(prev => [...prev, { text: userMessage, sender: "user" }]);
    setInput('');
    setLoading(true);

    try {
      const response = await aiService.chatLibre(userMessage);
      if (response.error) throw new Error(response.error);
      setMessages(prev => [...prev, { text: response.reply, sender: "luna" }]);
      speakText(response.reply);
    } catch (error) {
      const msg = "¡Uy! Hay un problema de conexión con la magia. 🌿 Dile a un adulto que revise la llave (API Key).";
      setMessages(prev => [...prev, { text: msg, sender: "luna" }]);
      speakText(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="luna-chat-container fade-in">
      {isOpen && (
        <div className="luna-window glass fade-in">
          <div className="luna-header">
            <span>🌿 Luna Tutora Mágica</span>
            <button 
              onClick={() => setIsOpen(false)}
              style={{ marginLeft: 'auto', background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}
            >
              <X size={24} />
            </button>
          </div>
          
          <div className="luna-messages">
            {messages.map((msg, idx) => (
              <div key={idx} className={`message ${msg.sender}`}>
                {msg.sender === "user" ? (
                  msg.text
                ) : (
                  <ReactMarkdown>{msg.text}</ReactMarkdown>
                )}
              </div>
            ))}
            {loading && (
              <div className="message luna">
                <div className="spinner"></div> Pensando... 🐾
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form className="luna-input-area" onSubmit={handleSend}>
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Pregúntale a Luna..."
            />
            <button type="submit" disabled={loading}>
              <Send size={20} />
            </button>
          </form>
        </div>
      )}
      
      {!isOpen && (
        <div className="luna-avatar hover-bounce" onClick={() => setIsOpen(true)}>
          🌿
        </div>
      )}
    </div>
  );
}
