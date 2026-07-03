import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMessageCircle, FiX, FiSend, FiMic } from 'react-icons/fi';
import { useLanguage } from '../context/LanguageContext';
import axios from 'axios';
import './Chatbot.css';

const Chatbot = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([{ from: 'bot', text: "Hello! 👋 I'm your Health Assistant. Ask me about BMI, diet, workouts, sleep, or any health topic!" }]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const { t } = useLanguage();
  const endRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const send = async () => {
    if (!input.trim() || loading) return;
    const msg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { from: 'user', text: msg }]);
    setLoading(true);
    try {
      const res = await axios.post('/api/chatbot/query', { message: msg });
      setMessages(prev => [...prev, { from: 'bot', text: res.data.response }]);
    } catch {
      setMessages(prev => [...prev, { from: 'bot', text: 'Sorry, I encountered an error. Please try again.' }]);
    } finally { setLoading(false); }
  };

  const startVoice = () => {
    if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) return;
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SR();
    recognition.lang = 'en-US';
    recognition.onresult = (e) => { setInput(e.results[0][0].transcript); };
    recognition.start();
  };

  return (
    <>
      <motion.button className="chatbot-toggle" onClick={() => setOpen(!open)} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
        {open ? <FiX size={24} /> : <FiMessageCircle size={24} />}
      </motion.button>
      <AnimatePresence>
        {open && (
          <motion.div className="chatbot-window" initial={{ opacity: 0, y: 20, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.9 }}>
            <div className="chatbot-header"><FiMessageCircle /><span>{t('chatbot_title')}</span></div>
            <div className="chatbot-messages">
              {messages.map((m, i) => (
                <div key={i} className={`chat-msg ${m.from}`}><div className="chat-bubble">{m.text}</div></div>
              ))}
              {loading && <div className="chat-msg bot"><div className="chat-bubble typing">Thinking...</div></div>}
              <div ref={endRef} />
            </div>
            <div className="chatbot-input">
              <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && send()} placeholder={t('chatbot_placeholder')} />
              <button className="icon-btn" onClick={startVoice} title="Voice"><FiMic /></button>
              <button className="icon-btn send-btn" onClick={send}><FiSend /></button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;
