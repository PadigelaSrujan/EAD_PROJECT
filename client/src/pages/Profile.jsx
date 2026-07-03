import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiUser, FiSave } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import toast from 'react-hot-toast';
import './Profile.css';

const Profile = () => {
  const { user, token, updateUser } = useAuth();
  const { t } = useLanguage();
  const [form, setForm] = useState({
    name: user?.name || '', age: user?.age || '', gender: user?.gender || 'male',
    height: user?.height || '', weight: user?.weight || '', goal: user?.goal || 'maintain',
    activityLevel: user?.activityLevel || 'moderate', sleepHours: user?.sleepHours || 7, waterIntake: user?.waterIntake || 8
  });
  const [loading, setLoading] = useState(false);

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/auth/profile', {
        method: 'PUT', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ ...form, age: +form.age, height: +form.height, weight: +form.weight, sleepHours: +form.sleepHours, waterIntake: +form.waterIntake })
      });
      const data = await res.json();
      if (data.success) { updateUser(data.user); toast.success('Profile updated!'); }
      else toast.error(data.message);
    } catch { toast.error('Update failed'); } finally { setLoading(false); }
  };

  return (
    <div className="page">
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="page-header">
          <h1>👤 {t('profile')}</h1>
          <p>Manage your personal information and health preferences</p>
        </motion.div>

        <motion.div className="profile-layout" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <div className="card profile-card">
            <div className="profile-avatar">
              <img src={`https://ui-avatars.com/api/?name=${user?.name || 'User'}&background=10b981&color=fff&size=120`} alt="Avatar" style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} />
            </div>
            <h2>{user?.name}</h2>
            <p>{user?.email}</p>
            <div className="profile-badges">
              <span className="badge badge-green">{t(user?.goal || 'maintain')}</span>
              <span className="badge badge-blue">{t(user?.activityLevel || 'moderate')}</span>
            </div>
          </div>

          <form className="card profile-form" onSubmit={handleSubmit}>
            <h3>Edit Profile</h3>
            <div className="form-group"><label className="form-label">{t('name')}</label><input type="text" className="form-input" value={form.name} onChange={e => set('name', e.target.value)} required /></div>
            <div className="form-row">
              <div className="form-group"><label className="form-label">{t('age')}</label><input type="number" className="form-input" value={form.age} onChange={e => set('age', e.target.value)} min={10} max={100} /></div>
              <div className="form-group"><label className="form-label">{t('gender')}</label><select className="form-select" value={form.gender} onChange={e => set('gender', e.target.value)}><option value="male">{t('male')}</option><option value="female">{t('female')}</option><option value="other">{t('other')}</option></select></div>
            </div>
            <div className="form-row">
              <div className="form-group"><label className="form-label">{t('height')}</label><input type="number" className="form-input" value={form.height} onChange={e => set('height', e.target.value)} min={100} max={250} /></div>
              <div className="form-group"><label className="form-label">{t('weight')}</label><input type="number" className="form-input" value={form.weight} onChange={e => set('weight', e.target.value)} min={20} max={300} /></div>
            </div>
            <div className="form-group"><label className="form-label">{t('goal')}</label><select className="form-select" value={form.goal} onChange={e => set('goal', e.target.value)}><option value="lose">{t('lose')}</option><option value="gain">{t('gain')}</option><option value="maintain">{t('maintain')}</option></select></div>
            <div className="form-group"><label className="form-label">{t('activity_level')}</label><select className="form-select" value={form.activityLevel} onChange={e => set('activityLevel', e.target.value)}><option value="sedentary">{t('sedentary')}</option><option value="light">{t('light')}</option><option value="moderate">{t('moderate')}</option><option value="active">{t('active')}</option><option value="very_active">{t('very_active')}</option></select></div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}><FiSave />{loading ? t('loading') : t('save')}</button>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default Profile;
