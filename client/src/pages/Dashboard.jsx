import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiActivity, FiTarget, FiDroplet, FiMoon, FiTrendingUp, FiHeart } from 'react-icons/fi';
import { FaCalculator, FaUtensils, FaDumbbell, FaChartLine } from 'react-icons/fa';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { getBMICategory, getHealthScoreColor, getHealthScoreLabel } from '../utils/calculations';
import './Dashboard.css';

const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: (i) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5 } }) };

const Dashboard = () => {
  const { user, token } = useAuth();
  const { t } = useLanguage();
  const [health, setHealth] = useState(null);
  const [progress, setProgress] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const headers = { Authorization: `Bearer ${token}` };
        const [hRes, pRes] = await Promise.all([
          fetch('/api/health', { headers }).then(r => r.json()).catch(() => null),
          fetch('/api/progress?days=7', { headers }).then(r => r.json()).catch(() => null)
        ]);
        if (hRes?.success) setHealth(hRes.data);
        if (pRes?.success) setProgress(pRes.data);
      } catch {} finally { setLoading(false); }
    };
    load();
  }, [token]);

  const bmiInfo = health ? getBMICategory(health.bmi) : null;
  const scoreColor = health ? getHealthScoreColor(health.healthScore) : '#64748b';
  const scoreLabel = health ? getHealthScoreLabel(health.healthScore) : '';

  const pieData = health ? [
    { name: 'Score', value: health.healthScore },
    { name: 'Remaining', value: 100 - health.healthScore }
  ] : [];

  const quickActions = [
    { icon: <FaCalculator />, label: t('health_calculator'), path: '/health-calculator', color: '#10b981' },
    { icon: <FaUtensils />, label: t('diet_planner'), path: '/diet-planner', color: '#3b82f6' },
    { icon: <FaDumbbell />, label: t('workout_plans'), path: '/workout-plans', color: '#8b5cf6' },
    { icon: <FaChartLine />, label: t('progress_tracker'), path: '/progress', color: '#f59e0b' },
  ];

  if (loading) return <div className="page container" style={{ textAlign: 'center', paddingTop: 80 }}><p>{t('loading')}</p></div>;

  return (
    <div className="page dashboard">
      <div className="container">
        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0} className="dash-header">
          <h1>{t('welcome')}, {user?.name?.split(' ')[0]}! 👋</h1>
          <p>{health ? t('health_summary') : t('no_data')}</p>
        </motion.div>

        {health ? (
          <>
            {/* Stats Grid */}
            <div className="dash-stats">
              {[
                { icon: <FiActivity />, label: t('bmi'), value: health.bmi, sub: bmiInfo?.label, color: bmiInfo?.color },
                { icon: <FiTarget />, label: t('bmr'), value: `${health.bmr}`, sub: 'cal/day', color: '#3b82f6' },
                { icon: <FiTrendingUp />, label: t('daily_calories'), value: `${health.dailyCalories}`, sub: 'cal/day', color: '#8b5cf6' },
                { icon: <FiHeart />, label: t('health_score'), value: `${health.healthScore}/100`, sub: scoreLabel, color: scoreColor },
                { icon: <FiMoon />, label: t('sleep_hours'), value: `${health.sleepHours}h`, sub: health.sleepHours >= 7 ? '✅ Good' : '⚠️ Low', color: health.sleepHours >= 7 ? '#10b981' : '#f59e0b' },
                { icon: <FiDroplet />, label: t('water_intake'), value: `${health.waterIntake}L`, sub: 'daily', color: '#06b6d4' },
              ].map((s, i) => (
                <motion.div key={i} className="stat-card card" custom={i + 1} initial="hidden" animate="visible" variants={fadeUp}>
                  <div className="stat-icon" style={{ color: s.color, background: `${s.color}15` }}>{s.icon}</div>
                  <div className="stat-value" style={{ color: s.color }}>{s.value}</div>
                  <div className="stat-label">{s.label}</div>
                  <div className="stat-sub" style={{ color: s.color }}>{s.sub}</div>
                </motion.div>
              ))}
            </div>

            {/* Charts Row */}
            <div className="dash-charts">
              <motion.div className="card chart-card" custom={7} initial="hidden" animate="visible" variants={fadeUp}>
                <h3>{t('health_score')}</h3>
                <div className="pie-wrap">
                  <ResponsiveContainer width="100%" height={200}>
                    <PieChart><Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} dataKey="value" startAngle={90} endAngle={-270}>
                      <Cell fill={scoreColor} /><Cell fill="var(--border)" />
                    </Pie></PieChart>
                  </ResponsiveContainer>
                  <div className="pie-center"><span style={{ color: scoreColor, fontSize: '1.8rem', fontWeight: 800 }}>{health.healthScore}</span><span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>/100</span></div>
                </div>
              </motion.div>

              <motion.div className="card chart-card" custom={8} initial="hidden" animate="visible" variants={fadeUp}>
                <h3>{t('controlled_diet')}</h3>
                <div style={{ textAlign: 'center', padding: '30px 0' }}>
                  <span style={{ fontSize: '3rem' }}>{health.isControlledDiet ? '✅' : '⚠️'}</span>
                  <p style={{ marginTop: 12, fontSize: '1.1rem', fontWeight: 600, color: health.isControlledDiet ? 'var(--success)' : 'var(--warning)' }}>
                    {health.isControlledDiet ? t('yes') : t('no')}
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Recommendations */}
            {health.recommendations && (
              <motion.div className="card recs-card" custom={9} initial="hidden" animate="visible" variants={fadeUp}>
                <h3>🤖 {t('recommendations')}</h3>
                <div className="recs-grid">
                  {Object.entries(health.recommendations).filter(([, v]) => v?.length > 0).map(([key, items]) => (
                    <div key={key} className="rec-section">
                      <h4>{t(`${key}_rec`) || key}</h4>
                      <ul>{items.map((item, i) => <li key={i}>{item}</li>)}</ul>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </>
        ) : null}

        {/* Quick Actions */}
        <motion.div custom={10} initial="hidden" animate="visible" variants={fadeUp}>
          <h3 style={{ marginBottom: 16, marginTop: 32 }}>{t('quick_actions')}</h3>
          <div className="quick-grid">
            {quickActions.map((a, i) => (
              <Link key={i} to={a.path} className="quick-card card">
                <div className="quick-icon" style={{ color: a.color, background: `${a.color}15` }}>{a.icon}</div>
                <span>{a.label}</span>
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
