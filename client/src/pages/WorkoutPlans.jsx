import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import './WorkoutPlans.css';

const goalLabels = { lose: '🔥 Weight Loss', gain: '💪 Muscle Gain', maintain: '⚖️ Fitness Maintenance' };

const WorkoutPlans = () => {
  const { token, user } = useAuth();
  const { t } = useLanguage();
  const userGoal = user?.goal || 'maintain';
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPlan = async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/health/workout/${userGoal}`, { headers: { Authorization: `Bearer ${token}` } });
        const data = await res.json();
        if (data.success) setPlan(data.data);
      } catch {} finally { setLoading(false); }
    };
    fetchPlan();
  }, [userGoal, token]);

  return (
    <div className="page">
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="page-header">
          <h1>💪 {t('workout_plans')}</h1>
          <p>Personalized workout routine based on your goal: <strong>{goalLabels[userGoal]}</strong></p>
        </motion.div>

        {loading ? <p style={{ textAlign: 'center' }}>{t('loading')}</p> : plan && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            {/* Workout Header with Hero Image */}
            <div className="workout-hero">
              {plan.image && <img src={plan.image} alt={plan.title} className="workout-hero-img" />}
              <div className="workout-hero-overlay">
                <h2>{plan.title}</h2>
                <p>{plan.description}</p>
                <span className="badge badge-blue">{plan.daysPerWeek} {t('days_per_week')}</span>
              </div>
            </div>

            <h3 className="exercises-heading">🏋️ {t('exercises')} ({plan.exercises?.length})</h3>

            <div className="exercises-grid">
              {plan.exercises?.map((ex, i) => {
                const getEmoji = (cat) => {
                  if(cat==='cardio') return '🏃';
                  if(cat==='lower body') return '🦵';
                  if(cat==='upper body') return '💪';
                  if(cat==='core') return '🧘';
                  if(cat==='full body') return '🏋️';
                  if(cat==='flexibility') return '🤸';
                  if(cat==='recovery') return '💆';
                  return '🏋️';
                };
                return (
                <motion.div key={i} className="card exercise-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                  <div className="exercise-emoji">{getEmoji(ex.category)}</div>
                  <div className="exercise-body">
                    <h4>{ex.name}</h4>
                    <p className="exercise-desc">{ex.description}</p>
                    <div className="exercise-meta">
                      <span className="badge badge-green">🔁 {ex.reps}</span>
                      <span className="badge badge-blue">⏱️ {ex.duration}</span>
                    </div>
                    <span className="exercise-category-text">{ex.category}</span>
                  </div>
                </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default WorkoutPlans;
