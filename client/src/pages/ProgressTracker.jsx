import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import toast from 'react-hot-toast';
import './ProgressTracker.css';

const ProgressTracker = () => {
  const { token } = useAuth();
  const { t } = useLanguage();
  const [entries, setEntries] = useState([]);
  const [form, setForm] = useState({ weight: '', caloriesConsumed: '', workoutCompleted: false, workoutDuration: '', waterIntake: '', sleepHours: '', notes: '' });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const fetchProgress = async () => {
    try {
      const res = await fetch('/api/progress?days=30', { headers: { Authorization: `Bearer ${token}` } });
      const data = await res.json();
      if (data.success) setEntries(data.data);
    } catch {} finally { setLoading(false); }
  };

  useEffect(() => { fetchProgress(); }, []);

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch('/api/progress', {
        method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ ...form, weight: +form.weight, caloriesConsumed: +form.caloriesConsumed, workoutDuration: +form.workoutDuration, waterIntake: +form.waterIntake, sleepHours: +form.sleepHours })
      });
      const data = await res.json();
      if (data.success) { toast.success('Progress logged!'); setForm({ weight: '', caloriesConsumed: '', workoutCompleted: false, workoutDuration: '', waterIntake: '', sleepHours: '', notes: '' }); fetchProgress(); }
    } catch { toast.error('Failed to log progress'); } finally { setSubmitting(false); }
  };

  const chartData = entries.map(e => ({
    date: new Date(e.createdAt).toLocaleDateString('en', { month: 'short', day: 'numeric' }),
    weight: e.weight, calories: e.caloriesConsumed, water: e.waterIntake, sleep: e.sleepHours
  }));

  return (
    <div className="page">
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="page-header">
          <h1>📈 {t('progress_tracker')}</h1>
          <p>Track your daily health metrics and visualize your progress</p>
        </motion.div>

        <div className="progress-layout">
          <motion.form className="card progress-form" onSubmit={handleSubmit} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <h3>{t('add_entry')}</h3>
            <div className="form-group"><label className="form-label">{t('weight')} (kg)</label><input type="number" className="form-input" value={form.weight} onChange={e => set('weight', e.target.value)} step="0.1" required /></div>
            <div className="form-group"><label className="form-label">Calories Consumed</label><input type="number" className="form-input" value={form.caloriesConsumed} onChange={e => set('caloriesConsumed', e.target.value)} /></div>
            <div className="form-group"><label className="form-label">{t('water_intake')} (L)</label><input type="number" className="form-input" value={form.waterIntake} onChange={e => set('waterIntake', e.target.value)} step="0.1" /></div>
            <div className="form-group"><label className="form-label">{t('sleep_hours')}</label><input type="number" className="form-input" value={form.sleepHours} onChange={e => set('sleepHours', e.target.value)} step="0.5" /></div>
            <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <input type="checkbox" id="workout-check" checked={form.workoutCompleted} onChange={e => set('workoutCompleted', e.target.checked)} style={{ width: 18, height: 18, accentColor: 'var(--accent)' }} />
              <label htmlFor="workout-check" style={{ cursor: 'pointer' }}>Workout Completed</label>
            </div>
            {form.workoutCompleted && <div className="form-group"><label className="form-label">{t('duration')} (min)</label><input type="number" className="form-input" value={form.workoutDuration} onChange={e => set('workoutDuration', e.target.value)} /></div>}
            <div className="form-group"><label className="form-label">{t('notes')}</label><textarea className="form-input" value={form.notes} onChange={e => set('notes', e.target.value)} rows={2} /></div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={submitting}>{submitting ? t('loading') : t('add_entry')}</button>
          </motion.form>

          <div className="progress-charts">
            {chartData.length > 0 ? (
              <>
                <motion.div className="card" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <h3>Weight Progress</h3>
                  <ResponsiveContainer width="100%" height={250}>
                    <LineChart data={chartData}><CartesianGrid strokeDasharray="3 3" stroke="var(--border)" /><XAxis dataKey="date" stroke="var(--text-muted)" fontSize={12} /><YAxis stroke="var(--text-muted)" fontSize={12} /><Tooltip contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8 }} /><Legend /><Line type="monotone" dataKey="weight" stroke="#10b981" strokeWidth={2} dot={{ fill: '#10b981' }} /></LineChart>
                  </ResponsiveContainer>
                </motion.div>

                <motion.div className="card" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>
                  <h3>Daily Metrics</h3>
                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={chartData}><CartesianGrid strokeDasharray="3 3" stroke="var(--border)" /><XAxis dataKey="date" stroke="var(--text-muted)" fontSize={12} /><YAxis stroke="var(--text-muted)" fontSize={12} /><Tooltip contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8 }} /><Legend /><Bar dataKey="calories" fill="#8b5cf6" radius={[4,4,0,0]} /><Bar dataKey="water" fill="#06b6d4" radius={[4,4,0,0]} /><Bar dataKey="sleep" fill="#f59e0b" radius={[4,4,0,0]} /></BarChart>
                  </ResponsiveContainer>
                </motion.div>
              </>
            ) : <div className="card" style={{ textAlign: 'center', padding: 60 }}><p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>No progress data yet. Start logging!</p></div>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressTracker;
