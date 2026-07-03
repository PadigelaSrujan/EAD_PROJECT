import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiSun, FiCloud, FiMoon } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import './DietPlanner.css';

const mealIcons = { breakfast: <FiSun />, lunch: <FiCloud />, dinner: <FiMoon /> };
const goalLabels = { lose: '🔥 Weight Loss', gain: '💪 Weight Gain', maintain: '⚖️ Maintenance' };

const DietPlanner = () => {
  const { token, user } = useAuth();
  const { t } = useLanguage();
  const userGoal = user?.goal || 'maintain';
  const [plan, setPlan] = useState(null);
  const [foods, setFoods] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPlan = async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/health/diet/${userGoal}`, { headers: { Authorization: `Bearer ${token}` } });
        const data = await res.json();
        if (data.success) { setPlan(data.data.meals); setFoods(data.data.foods); }
      } catch {} finally { setLoading(false); }
    };
    fetchPlan();
  }, [userGoal, token]);

  return (
    <div className="page">
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="page-header">
          <h1>🍽️ {t('diet_planner')}</h1>
          <p>Personalized meal plan based on your goal: <strong>{goalLabels[userGoal]}</strong></p>
        </motion.div>

        {loading ? <p style={{ textAlign: 'center' }}>{t('loading')}</p> : plan && (
          <>
            {['breakfast', 'lunch', 'dinner'].map(meal => (
              <motion.div key={meal} className="meal-section" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <h2 className="meal-title">{mealIcons[meal]} {t(meal)}</h2>
                <div className="meal-grid">
                  {plan[meal]?.map((item, i) => (
                    <motion.div key={i} className="card meal-card" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                      {item.image && (
                        <div className="meal-image-wrap">
                          <img src={item.image} alt={item.name} className="meal-image" loading="lazy" />
                          <div className="meal-cal-badge">{item.calories} cal</div>
                        </div>
                      )}
                      <div className="meal-body">
                        <h4>{item.name}</h4>
                        <p className="meal-desc">{item.description}</p>
                        <div className="meal-macros">
                          <div className="macro-pill protein"><span>{item.protein}g</span> Protein</div>
                          <div className="macro-pill carbs"><span>{item.carbs}g</span> Carbs</div>
                          <div className="macro-pill fat"><span>{item.fat}g</span> Fat</div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}

            {foods && (
              <motion.div className="foods-section" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <div className="card foods-card good">
                  <h3>✅ {t('recommended_foods')}</h3>
                  <div className="food-tags">{foods.recommended?.map((f, i) => <span key={i} className="food-tag green">{f}</span>)}</div>
                </div>
                <div className="card foods-card bad">
                  <h3>❌ {t('foods_to_avoid')}</h3>
                  <div className="food-tags">{foods.avoid?.map((f, i) => <span key={i} className="food-tag red">{f}</span>)}</div>
                </div>
              </motion.div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default DietPlanner;
