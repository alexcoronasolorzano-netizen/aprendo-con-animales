export const speakText = (text) => {
  if (!('speechSynthesis' in window)) {
    console.warn('SpeechSynthesis is not supported in this browser.');
    return;
  }

  // Cancel any ongoing speech
  window.speechSynthesis.cancel();

  // Remove emojis before speaking so it doesn't read out "cara sonriente" etc.
  const cleanText = text.replace(/([\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDD10-\uDDFF])/g, '');

  const utterance = new SpeechSynthesisUtterance(cleanText);
  utterance.lang = 'es-MX'; // Mexican Spanish, good for Latin America
  utterance.rate = 0.9; // Slightly slower for a 6yo
  utterance.pitch = 1.2; // Slightly higher pitch for a friendly "Luna" voice

  // Try to find a specific female Spanish voice if available
  const voices = window.speechSynthesis.getVoices();
  const femaleVoice = voices.find(v => v.lang.startsWith('es') && (v.name.includes('Female') || v.name.includes('Mujer') || v.name.includes('Monica') || v.name.includes('Paulina')));
  
  if (femaleVoice) {
    utterance.voice = femaleVoice;
  }

  window.speechSynthesis.speak(utterance);
};
