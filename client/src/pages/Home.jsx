import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiActivity, FiTarget, FiTrendingUp, FiHeart } from 'react-icons/fi';
import { FaCalculator, FaUtensils, FaDumbbell, FaChartLine, FaStar } from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import './Home.css';

const fadeUp = { hidden: { opacity: 0, y: 40 }, visible: (i) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6, ease: 'easeOut' } }) };

const Home = () => {
  const { t } = useLanguage();
  const { user } = useAuth();

  const features = [
    { icon: <FaCalculator />, title: t('feat_calc'), desc: t('feat_calc_desc'), color: '#10b981', link: '/health-calculator' },
    { icon: <FaUtensils />, title: t('feat_diet'), desc: t('feat_diet_desc'), color: '#3b82f6', link: '/diet-planner' },
    { icon: <FaDumbbell />, title: t('feat_workout'), desc: t('feat_workout_desc'), color: '#8b5cf6', link: '/workout-plans' },
    { icon: <FaChartLine />, title: t('feat_progress'), desc: t('feat_progress_desc'), color: '#f59e0b', link: '/progress' },
  ];

  const testimonials = [
    { name: 'Rahul Sharma', role: 'Fitness Enthusiast', text: 'This app completely changed how I approach my health. The AI recommendations are spot on!', rating: 5, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop' },
    { name: 'Priya Patel', role: 'Yoga Instructor', text: 'The diet planner and workout routines are incredibly well-designed. My clients love it.', rating: 5, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop' },
    { name: 'Arjun Reddy', role: 'Software Engineer', text: 'As someone with a sedentary job, the progress tracking keeps me motivated every day.', rating: 4, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' },
  ];

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero-bg">
          <div className="hero-orb hero-orb-1"></div>
          <div className="hero-orb hero-orb-2"></div>
          <div className="hero-orb hero-orb-3"></div>
        </div>
        <div className="container hero-content">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="hero-text">
            <div className="hero-badge"><FiHeart /> AI-Powered Health Platform</div>
            <h1>{t('hero_title')}</h1>
            <p>{t('hero_subtitle')}</p>
            <div className="hero-actions">
              <Link to={user ? '/dashboard' : '/register'} className="btn btn-primary btn-lg">{t('get_started')} →</Link>
              <a href="#features" className="btn btn-secondary btn-lg">{t('learn_more')}</a>
            </div>
            <div className="hero-stats">
              <div className="hero-stat"><strong>10K+</strong><span>Active Users</span></div>
              <div className="hero-stat"><strong>50K+</strong><span>Health Checks</span></div>
              <div className="hero-stat"><strong>4.9★</strong><span>User Rating</span></div>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }} className="hero-visual">
            <div className="hero-card-stack">
              <div className="floating-card fc-1"><FiActivity size={24} /><div><span className="fc-label">BMI Score</span><span className="fc-value" style={{ color: '#10b981' }}>22.4</span></div></div>
              <div className="floating-card fc-2"><FiTarget size={24} /><div><span className="fc-label">Daily Goal</span><span className="fc-value" style={{ color: '#3b82f6' }}>2,400 cal</span></div></div>
              <div className="floating-card fc-3"><FiTrendingUp size={24} /><div><span className="fc-label">Health Score</span><span className="fc-value" style={{ color: '#f59e0b' }}>85/100</span></div></div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="features-section" id="features">
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="section-header">
            <motion.h2 variants={fadeUp} custom={0}>{t('features_title')}</motion.h2>
            <motion.p variants={fadeUp} custom={1}>{t('features_subtitle')}</motion.p>
          </motion.div>
          <div className="features-grid">
            {features.map((feat, i) => (
              <motion.div key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                <Link to={user ? feat.link : '/register'} className="feature-card">
                  <div className="feature-icon" style={{ background: `${feat.color}15`, color: feat.color }}>{feat.icon}</div>
                  <h3>{feat.title}</h3>
                  <p>{feat.desc}</p>
                  <span className="feature-arrow" style={{ color: feat.color }}>Explore →</span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials-section">
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="section-header">
            <motion.h2 variants={fadeUp} custom={0}>{t('testimonials_title')}</motion.h2>
          </motion.div>
          <div className="testimonials-grid">
            {testimonials.map((test, i) => (
              <motion.div key={i} custom={i + 1} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="testimonial-card">
                <div className="testimonial-stars">{Array(test.rating).fill(0).map((_, j) => <FaStar key={j} />)}</div>
                <p className="testimonial-text">"{test.text}"</p>
                <div className="testimonial-author">
                  <img src={test.avatar} alt={test.name} className="testimonial-avatar-img" />
                  <div><strong>{test.name}</strong><span>{test.role}</span></div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="home-footer">
        <div className="container">
          <p>© 2024 HealthAI — AI-Powered Personal Health Checkup System. Built with ❤️</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
