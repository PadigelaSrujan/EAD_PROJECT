import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiUserPlus } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import toast from 'react-hot-toast';
import './Auth.css';

const Register = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '', age: '', gender: 'male', height: '', weight: '', goal: 'maintain' });
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const set = (key, val) => setForm(prev => ({ ...prev, [key]: val }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await register({ ...form, age: Number(form.age), height: Number(form.height), weight: Number(form.weight) });
      toast.success('Registration successful!');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally { setLoading(false); }
  };

  return (
    <div className="auth-page">
      <motion.div className="auth-card card-glass" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <div className="auth-header">
          <div className="auth-icon"><FiUserPlus /></div>
          <h1>{t('register_title')}</h1>
          <p>Start your health journey today</p>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group"><label className="form-label">{t('name')}</label><input type="text" className="form-input" value={form.name} onChange={e => set('name', e.target.value)} required placeholder="John Doe" /></div>
            <div className="form-group"><label className="form-label">{t('email')}</label><input type="email" className="form-input" value={form.email} onChange={e => set('email', e.target.value)} required placeholder="you@example.com" /></div>
          </div>
          <div className="form-group"><label className="form-label">{t('password')}</label><input type="password" className="form-input" value={form.password} onChange={e => set('password', e.target.value)} required minLength={6} placeholder="Min 6 characters" /></div>
          <div className="form-row">
            <div className="form-group"><label className="form-label">{t('age')}</label><input type="number" className="form-input" value={form.age} onChange={e => set('age', e.target.value)} required min={10} max={100} placeholder="25" /></div>
            <div className="form-group"><label className="form-label">{t('gender')}</label>
              <select className="form-select" value={form.gender} onChange={e => set('gender', e.target.value)}><option value="male">{t('male')}</option><option value="female">{t('female')}</option><option value="other">{t('other')}</option></select>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group"><label className="form-label">{t('height')}</label><input type="number" className="form-input" value={form.height} onChange={e => set('height', e.target.value)} required min={100} max={250} placeholder="170" /></div>
            <div className="form-group"><label className="form-label">{t('weight')}</label><input type="number" className="form-input" value={form.weight} onChange={e => set('weight', e.target.value)} required min={20} max={300} placeholder="70" /></div>
          </div>
          <div className="form-group"><label className="form-label">{t('goal')}</label>
            <select className="form-select" value={form.goal} onChange={e => set('goal', e.target.value)}><option value="lose">{t('lose')}</option><option value="gain">{t('gain')}</option><option value="maintain">{t('maintain')}</option></select>
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>{loading ? t('loading') : t('register')}</button>
        </form>
        <p className="auth-footer">{t('have_account')} <Link to="/login">{t('login')}</Link></p>
      </motion.div>
    </div>
  );
};

export default Register;
