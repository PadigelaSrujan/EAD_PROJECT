import { useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { calcBMI, getBMICategory, calcBMR, calcDailyCalories } from '../utils/calculations';
import toast from 'react-hot-toast';
import './HealthCalculator.css';

const HealthCalculator = () => {
  const { token, user } = useAuth();
  const { t } = useLanguage();

  // Auto-fill form with user profile data
  const [form, setForm] = useState({
    age: user?.age || '',
    gender: user?.gender || 'male',
    height: user?.height || '',
    weight: user?.weight || '',
    activityLevel: user?.activityLevel || 'moderate',
    sleepHours: user?.sleepHours || '7',
    waterIntake: user?.waterIntake || '2.5',
    goal: user?.goal || 'maintain'
  });
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/health', {
        method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ ...form, age: +form.age, height: +form.height, weight: +form.weight, sleepHours: +form.sleepHours, waterIntake: +form.waterIntake })
      });
      const data = await res.json();
      if (data.success) { setResults(data.data); toast.success('Health metrics calculated!'); }
      else toast.error(data.message);
    } catch { toast.error('Failed to calculate'); } finally { setLoading(false); }
  };

  const bmiInfo = results ? getBMICategory(results.bmi) : null;

  const barData = results ? [
    { name: t('bmi'), value: results.bmi, fill: bmiInfo?.color },
    { name: t('bmr'), value: results.bmr / 100, fill: '#3b82f6' },
    { name: 'Calories', value: results.dailyCalories / 100, fill: '#8b5cf6' }
  ] : [];

  const pieData = results ? [
    { name: t('health_score'), value: results.healthScore, fill: '#10b981' },
    { name: 'Remaining', value: 100 - results.healthScore, fill: 'var(--bg-input)' }
  ] : [];

  return (
    <div className="page">
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="page-header">
          <h1>🧮 {t('health_calculator')}</h1>
          <p>Your profile details are pre-filled. Just click Calculate to get your health metrics!</p>
        </motion.div>

        <div className="calc-layout">
          <motion.form className="card calc-form" onSubmit={handleSubmit} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            {user?.age && user?.height && user?.weight && (
              <div className="profile-prefill-badge">
                <span className="badge badge-green">✅ Auto-filled from your profile</span>
              </div>
            )}
            <div className="form-row">
              <div className="form-group"><label className="form-label">{t('age')}</label><input type="number" className="form-input" value={form.age} onChange={e => set('age', e.target.value)} required min={10} max={100} /></div>
              <div className="form-group"><label className="form-label">{t('gender')}</label><select className="form-select" value={form.gender} onChange={e => set('gender', e.target.value)}><option value="male">{t('male')}</option><option value="female">{t('female')}</option><option value="other">{t('other')}</option></select></div>
            </div>
            <div className="form-row">
              <div className="form-group"><label className="form-label">{t('height')}</label><input type="number" className="form-input" value={form.height} onChange={e => set('height', e.target.value)} required min={100} max={250} /></div>
              <div className="form-group"><label className="form-label">{t('weight')}</label><input type="number" className="form-input" value={form.weight} onChange={e => set('weight', e.target.value)} required min={20} max={300} /></div>
            </div>
            <div className="form-group"><label className="form-label">{t('activity_level')}</label>
              <select className="form-select" value={form.activityLevel} onChange={e => set('activityLevel', e.target.value)}>
                <option value="sedentary">{t('sedentary')}</option><option value="light">{t('light')}</option><option value="moderate">{t('moderate')}</option><option value="active">{t('active')}</option><option value="very_active">{t('very_active')}</option>
              </select>
            </div>
            <div className="form-row">
              <div className="form-group"><label className="form-label">{t('sleep_hours')}</label><input type="number" className="form-input" value={form.sleepHours} onChange={e => set('sleepHours', e.target.value)} step="0.5" min={1} max={16} /></div>
              <div className="form-group"><label className="form-label">{t('water_intake')}</label><input type="number" className="form-input" value={form.waterIntake} onChange={e => set('waterIntake', e.target.value)} step="0.1" min={0} max={10} /></div>
            </div>
            <div className="form-group"><label className="form-label">{t('goal')}</label>
              <select className="form-select" value={form.goal} onChange={e => set('goal', e.target.value)}><option value="lose">{t('lose')}</option><option value="gain">{t('gain')}</option><option value="maintain">{t('maintain')}</option></select>
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>{loading ? t('loading') : t('calculate')}</button>
          </motion.form>

          {results && (() => {
            const waterVal = results.waterIntake || +form.waterIntake;
            const getWaterStatus = (w) => {
              if (w < 4) return { label: '⚠️ Low', color: '#ef4444', badgeClass: 'red', message: 'You should drink at least 8 glasses (2L) of water daily. Increase your intake!' };
              if (w < 8) return { label: '🔶 Average', color: '#f59e0b', badgeClass: 'yellow', message: 'Your water intake is okay but could be better. Try to reach 8 glasses daily.' };
              return { label: '✅ Good', color: '#10b981', badgeClass: 'green', message: 'Great job! You are well hydrated. Keep it up!' };
            };
            const waterStatus = getWaterStatus(waterVal);

            return (
            <motion.div className="calc-results" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <div className="results-stats">
                <div className="card stat-card"><div className="stat-value" style={{ color: bmiInfo?.color }}>{results.bmi}</div><div className="stat-label">{t('bmi')}</div><span className={`badge badge-${bmiInfo?.color === '#10b981' ? 'green' : bmiInfo?.color === '#f59e0b' ? 'yellow' : 'red'}`}>{bmiInfo?.label}</span></div>
                <div className="card stat-card"><div className="stat-value" style={{ color: '#3b82f6' }}>{results.bmr}</div><div className="stat-label">{t('bmr')} (cal/day)</div></div>
                <div className="card stat-card"><div className="stat-value" style={{ color: '#8b5cf6' }}>{results.dailyCalories}</div><div className="stat-label">{t('daily_calories')}</div></div>
                <div className="card stat-card"><div className="stat-value" style={{ color: '#10b981' }}>{results.healthScore}/100</div><div className="stat-label">{t('health_score')}</div></div>
              </div>

              {/* Water Intake Status */}
              <div className="card water-status-card" style={{ marginTop: 20, borderLeft: `4px solid ${waterStatus.color}` }}>
                <div className="water-status-header">
                  <h3>💧 Water Intake Status</h3>
                  <span className={`badge badge-${waterStatus.badgeClass}`}>{waterStatus.label}</span>
                </div>
                <div className="water-status-body">
                  <div className="water-status-value" style={{ color: waterStatus.color }}>{waterVal} glasses/day</div>
                  <p className="water-status-msg">{waterStatus.message}</p>
                  <div className="water-progress-bar">
                    <div className="water-progress-fill" style={{ width: `${Math.min((waterVal / 10) * 100, 100)}%`, background: waterStatus.color }}></div>
                  </div>
                  <div className="water-progress-labels">
                    <span>0</span><span>Low (&lt;4)</span><span>Average (4-7)</span><span>Good (8+)</span><span>10</span>
                  </div>
                </div>
              </div>

              <div className="card" style={{ marginTop: 20 }}>
                <h3 style={{ marginBottom: 16 }}>📊 Health Overview</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={barData}><CartesianGrid strokeDasharray="3 3" stroke="var(--border)" /><XAxis dataKey="name" stroke="var(--text-muted)" /><YAxis stroke="var(--text-muted)" /><Tooltip contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8 }} /><Bar dataKey="value" radius={[8, 8, 0, 0]}>{barData.map((e, i) => <Cell key={i} fill={e.fill} />)}</Bar></BarChart>
                </ResponsiveContainer>
              </div>

              {results.recommendations && (
                <div className="card" style={{ marginTop: 20 }}>
                  <h3 style={{ marginBottom: 16 }}>🤖 {t('recommendations')}</h3>
                  {Object.entries(results.recommendations).filter(([, v]) => v?.length).map(([key, items]) => (
                    <div key={key} className="rec-section"><h4>{t(`${key}_rec`) || key}</h4><ul>{items.map((item, i) => <li key={i}>{item}</li>)}</ul></div>
                  ))}
                </div>
              )}
            </motion.div>
            );
          })()}
        </div>
      </div>
    </div>
  );
};

export default HealthCalculator;
