import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiStar, FiSend } from 'react-icons/fi';
import { FaStar, FaRegStar } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import toast from 'react-hot-toast';
import './Feedback.css';

const Feedback = () => {
  const { token } = useAuth();
  const { t } = useLanguage();
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [message, setMessage] = useState('');
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchFeedback = async () => {
    try {
      const res = await fetch('/api/feedback');
      const data = await res.json();
      if (data.success) setFeedbacks(data.data);
    } catch {}
  };

  useEffect(() => { fetchFeedback(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (rating === 0) return toast.error('Please select a rating');
    setLoading(true);
    try {
      const res = await fetch('/api/feedback', {
        method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ rating, message })
      });
      const data = await res.json();
      if (data.success) { toast.success('Feedback submitted!'); setRating(0); setMessage(''); fetchFeedback(); }
    } catch { toast.error('Failed to submit'); } finally { setLoading(false); }
  };

  return (
    <div className="page">
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="page-header">
          <h1>💬 {t('feedback_title')}</h1>
          <p>We'd love to hear from you! Rate your experience and share suggestions.</p>
        </motion.div>

        <div className="feedback-layout">
          <motion.form className="card feedback-form" onSubmit={handleSubmit} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <h3>{t('submit_feedback')}</h3>
            <div className="rating-input">
              <label className="form-label">{t('rating')}</label>
              <div className="stars">
                {[1,2,3,4,5].map(s => (
                  <button key={s} type="button" className="star-btn" onMouseEnter={() => setHover(s)} onMouseLeave={() => setHover(0)} onClick={() => setRating(s)}>
                    {s <= (hover || rating) ? <FaStar className="star filled" /> : <FaRegStar className="star" />}
                  </button>
                ))}
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">{t('message')}</label>
              <textarea className="form-input" value={message} onChange={e => setMessage(e.target.value)} rows={4} required placeholder="Share your thoughts..." />
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}><FiSend />{loading ? t('loading') : t('submit_feedback')}</button>
          </motion.form>

          <div className="feedback-list">
            <h3>Recent Feedback</h3>
            {feedbacks.length === 0 ? <p className="no-feedback">No feedback yet. Be the first!</p> :
              feedbacks.map((fb, i) => (
                <motion.div key={fb._id || i} className="card feedback-item" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                  <div className="fb-header">
                    <strong>{fb.userName || 'Anonymous'}</strong>
                    <div className="fb-stars">{Array(fb.rating).fill(0).map((_, j) => <FaStar key={j} />)}</div>
                  </div>
                  <p>{fb.message}</p>
                  <span className="fb-date">{new Date(fb.createdAt).toLocaleDateString()}</span>
                </motion.div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Feedback;
