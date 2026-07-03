import { useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import toast from 'react-hot-toast';

const DailyReminder = () => {
  const { t } = useLanguage();
  const waterTimer = useRef(null);
  const workoutTimer = useRef(null);

  useEffect(() => {
    // Water reminder every 90 minutes
    waterTimer.current = setInterval(() => {
      toast(t('water_reminder'), { icon: '💧', duration: 5000 });
    }, 90 * 60 * 1000);

    // Workout reminder every 4 hours
    workoutTimer.current = setInterval(() => {
      toast(t('workout_reminder'), { icon: '🏋️', duration: 5000 });
    }, 4 * 60 * 60 * 1000);

    return () => {
      clearInterval(waterTimer.current);
      clearInterval(workoutTimer.current);
    };
  }, [t]);

  return null;
};

export default DailyReminder;
