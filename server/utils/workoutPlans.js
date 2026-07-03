// Predefined workout plans by goal — with images

const workoutPlans = {
  lose: {
    title: 'Weight Loss Workout Plan',
    description: 'High-intensity cardio and fat-burning exercises designed to help you shed weight effectively.',
    daysPerWeek: 5,
    image: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=800&h=400&fit=crop',
    exercises: [
      { name: 'HIIT Sprints', reps: '8 × 30s sprint / 30s rest', duration: '15 min', category: 'cardio', description: 'Maximum effort sprints with brief rest intervals to burn maximum calories', image: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=300&h=200&fit=crop' },
      { name: 'Jump Rope', reps: '4 × 2 min', duration: '12 min', category: 'cardio', description: 'Fast-paced jump rope sessions for cardio and coordination', image: 'https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?w=300&h=200&fit=crop' },
      { name: 'Burpees', reps: '4 × 12', duration: '8 min', category: 'full body', description: 'Squat, jump back to plank, push-up, jump forward, jump up — full body fat burner', image: 'https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=300&h=200&fit=crop' },
      { name: 'Mountain Climbers', reps: '4 × 40s', duration: '6 min', category: 'cardio', description: 'In plank position, drive knees alternately toward chest at speed', image: 'https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?w=300&h=200&fit=crop' },
      { name: 'Jump Squats', reps: '4 × 15', duration: '6 min', category: 'lower body', description: 'Squat down then explode upward into a jump for lower body burn', image: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=300&h=200&fit=crop' },
      { name: 'High Knees', reps: '4 × 30s', duration: '5 min', category: 'cardio', description: 'Run in place bringing knees as high as possible for cardio blast', image: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=300&h=200&fit=crop' },
      { name: 'Bicycle Crunches', reps: '4 × 25', duration: '6 min', category: 'core', description: 'Alternate elbow to opposite knee in cycling motion to burn belly fat', image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=200&fit=crop' },
      { name: 'Plank Hold', reps: '3 × 60s hold', duration: '5 min', category: 'core', description: 'Full plank on forearms, keep body in a straight line for core strength', image: 'https://images.unsplash.com/photo-1566241142559-40e1dab266c6?w=300&h=200&fit=crop' },
      { name: 'Walking Lunges', reps: '3 × 16 steps', duration: '6 min', category: 'lower body', description: 'Continuous lunges forward, alternating legs with each step', image: 'https://images.unsplash.com/photo-1434608519344-49d77a699e1d?w=300&h=200&fit=crop' },
      { name: 'Cool Down Stretches', reps: '1 session', duration: '8 min', category: 'flexibility', description: 'Deep stretches for all worked muscle groups to aid recovery', image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=300&h=200&fit=crop' }
    ]
  },
  gain: {
    title: 'Muscle Gain Workout Plan',
    description: 'Heavy compound lifts and progressive overload exercises to build muscle mass and strength.',
    daysPerWeek: 5,
    image: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=800&h=400&fit=crop',
    exercises: [
      { name: 'Barbell Squats', reps: '4 × 8-10', duration: '10 min', category: 'lower body', description: 'Heavy barbell back squats with full depth for maximum leg growth', image: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=300&h=200&fit=crop' },
      { name: 'Bench Press', reps: '4 × 8-10', duration: '10 min', category: 'upper body', description: 'Flat barbell bench press — the king of chest exercises for mass', image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=300&h=200&fit=crop' },
      { name: 'Deadlifts', reps: '4 × 6-8', duration: '12 min', category: 'full body', description: 'Conventional deadlift with heavy weight for overall strength and mass', image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=300&h=200&fit=crop' },
      { name: 'Overhead Press', reps: '4 × 8-10', duration: '8 min', category: 'upper body', description: 'Standing barbell press overhead for broad, powerful shoulders', image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=300&h=200&fit=crop' },
      { name: 'Pull-ups / Lat Pulldown', reps: '4 × 10', duration: '8 min', category: 'upper body', description: 'Full range of motion pull-ups for a wide, thick back', image: 'https://images.unsplash.com/photo-1598971639058-999690407017?w=300&h=200&fit=crop' },
      { name: 'Dumbbell Rows', reps: '4 × 10 each arm', duration: '8 min', category: 'upper body', description: 'Bend at hips, pull dumbbell to chest to build back thickness', image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=300&h=200&fit=crop' },
      { name: 'Leg Press', reps: '4 × 12', duration: '8 min', category: 'lower body', description: 'Heavy leg press for quad and glute mass building', image: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=300&h=200&fit=crop' },
      { name: 'Dumbbell Curls', reps: '3 × 12', duration: '5 min', category: 'upper body', description: 'Standing dumbbell curls for bicep size and peak', image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=300&h=200&fit=crop' },
      { name: 'Tricep Dips', reps: '3 × 12', duration: '5 min', category: 'upper body', description: 'Weighted dips for tricep and chest development', image: 'https://images.unsplash.com/photo-1598971639058-999690407017?w=300&h=200&fit=crop' },
      { name: 'Standing Calf Raises', reps: '4 × 15', duration: '5 min', category: 'lower body', description: 'Heavy calf raises for lower leg development', image: 'https://images.unsplash.com/photo-1434608519344-49d77a699e1d?w=300&h=200&fit=crop' },
      { name: 'Foam Rolling & Stretching', reps: '1 session', duration: '10 min', category: 'recovery', description: 'Deep tissue release and flexibility work to aid muscle recovery', image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=300&h=200&fit=crop' }
    ]
  },
  maintain: {
    title: 'Fitness Maintenance Plan',
    description: 'Balanced workout routine combining cardio and strength to maintain your current fitness level.',
    daysPerWeek: 4,
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=400&fit=crop',
    exercises: [
      { name: 'Jogging / Running', reps: '1 session', duration: '25 min', category: 'cardio', description: 'Maintain a steady pace, aim for 5-6 km for heart health', image: 'https://images.unsplash.com/photo-1461897104016-0b3b00cc81ee?w=300&h=200&fit=crop' },
      { name: 'Push-ups', reps: '3 × 15', duration: '5 min', category: 'upper body', description: 'Standard push-ups with proper form for upper body maintenance', image: 'https://images.unsplash.com/photo-1598971639058-999690407017?w=300&h=200&fit=crop' },
      { name: 'Bodyweight Squats', reps: '3 × 15', duration: '5 min', category: 'lower body', description: 'Bodyweight squats to keep legs strong and functional', image: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=300&h=200&fit=crop' },
      { name: 'Plank Hold', reps: '3 × 45s hold', duration: '5 min', category: 'core', description: 'Full plank on forearms, keep body in a straight line', image: 'https://images.unsplash.com/photo-1566241142559-40e1dab266c6?w=300&h=200&fit=crop' },
      { name: 'Dumbbell Rows', reps: '3 × 12', duration: '6 min', category: 'upper body', description: 'Moderate weight rows for back strength maintenance', image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=300&h=200&fit=crop' },
      { name: 'Lunges', reps: '3 × 12 each leg', duration: '6 min', category: 'lower body', description: 'Forward lunges to maintain leg and glute strength', image: 'https://images.unsplash.com/photo-1434608519344-49d77a699e1d?w=300&h=200&fit=crop' },
      { name: 'Bicycle Crunches', reps: '3 × 20', duration: '5 min', category: 'core', description: 'Alternate elbow to opposite knee for core stability', image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=200&fit=crop' },
      { name: 'Swimming / Cycling', reps: '1 session', duration: '20 min', category: 'cardio', description: 'Low-impact cardio to maintain cardiovascular fitness', image: 'https://images.unsplash.com/photo-1461897104016-0b3b00cc81ee?w=300&h=200&fit=crop' },
      { name: 'Stretching Routine', reps: '1 session', duration: '10 min', category: 'flexibility', description: 'Full body stretching focusing on major muscle groups', image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=300&h=200&fit=crop' }
    ]
  }
};

module.exports = { workoutPlans };
