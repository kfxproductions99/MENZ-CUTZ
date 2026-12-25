// AXVYN Gym Training Program Structure
// Saturday: Chest (3) + Shoulders (3)
// Sunday: Biceps (3) + Triceps (3)
// Monday: Back (4)
// Tuesday: Chest (3) + Shoulders (3) [Repeat Saturday]
// Wednesday: Biceps (3) + Triceps (3) [Repeat Sunday]
// Thursday: Back (4) [Repeat Monday]
// Friday: Rest Day

export const GYM_EXERCISES_DATABASE = {
  // Chest (3 exercises)
  inclineBenchPress: {
    id: 'inclineBenchPress',
    name: 'Incline Bench Press',
    muscleGroup: 'Chest',
    targetDetail: 'Upper Clavicular Pectoralis & Anterior Deltoids',
    videoUrl: '/Videos/CHEST-INCLINE BENCH PRESS.mp4',
    totalSets: 3,
    targetReps: '8 - 12 Reps',
    restInterval: 60,
  },
  declineBenchPress: {
    id: 'declineBenchPress',
    name: 'Decline Bench Press',
    muscleGroup: 'Chest',
    targetDetail: 'Lower Sternal Pectoralis Major',
    videoUrl: '/Videos/CHEST-DECLINE BENCH PRESS.mp4',
    totalSets: 3,
    targetReps: '8 - 12 Reps',
    restInterval: 60,
  },
  butterflyFly: {
    id: 'butterflyFly',
    name: 'Butterfly (Chest Fly)',
    muscleGroup: 'Chest',
    targetDetail: 'Pectoralis Major Deep Contraction & Squeeze',
    videoUrl: '/Videos/CHEST-BUTTRFLY.mp4',
    totalSets: 3,
    targetReps: '10 - 15 Reps',
    restInterval: 60,
  },

  // Shoulders (3 exercises)
  overheadPress: {
    id: 'overheadPress',
    name: 'Overhead Shoulder Press',
    muscleGroup: 'Shoulders',
    targetDetail: 'Anterior & Medial Deltoid Vertical Power',
    videoUrl: '/Videos/SHOULDER-OVERHEAD SHOULDER PRESS.mp4',
    totalSets: 3,
    targetReps: '8 - 12 Reps',
    restInterval: 60,
  },
  lateralRaise: {
    id: 'lateralRaise',
    name: 'Lateral Raise',
    muscleGroup: 'Shoulders',
    targetDetail: 'Lateral Deltoid Caps & Shoulder Width',
    videoUrl: '/Videos/SHOULDER-LATERAL RAISE.mp4',
    totalSets: 3,
    targetReps: '12 - 15 Reps',
    restInterval: 45,
  },
  rearDeltFly: {
    id: 'rearDeltFly',
    name: 'Rear Delt Fly',
    muscleGroup: 'Shoulders',
    targetDetail: 'Posterior Deltoids, Rhomboids & Rotator Cuff',
    videoUrl: '/Videos/SHOULDER-REAR DELT FLY.mp4',
    totalSets: 3,
    targetReps: '12 - 15 Reps',
    restInterval: 45,
  },

  // Biceps (3 exercises)
  barbellCurl: {
    id: 'barbellCurl',
    name: 'Barbell Curl',
    muscleGroup: 'Biceps',
    targetDetail: 'Biceps Brachii Overall Mass & Peak Force',
    videoUrl: '/Videos/BICEPS-BARBELL CURL.mp4',
    totalSets: 3,
    targetReps: '8 - 12 Reps',
    restInterval: 60,
  },
  hammerCurl: {
    id: 'hammerCurl',
    name: 'Hammer Curl',
    muscleGroup: 'Biceps',
    targetDetail: 'Brachialis, Brachioradialis & Arm Thickness',
    videoUrl: '/Videos/BICEPS-HAMMER CURL.mp4',
    totalSets: 3,
    targetReps: '10 - 12 Reps',
    restInterval: 60,
  },
  inclineDumbbellCurl: {
    id: 'inclineDumbbellCurl',
    name: 'Incline Dumbbell Curl',
    muscleGroup: 'Biceps',
    targetDetail: 'Biceps Long Head Long-Range Stretch',
    videoUrl: '/Videos/BICEPS-INCLINE DUMBELL CURL.mp4',
    totalSets: 3,
    targetReps: '10 - 12 Reps',
    restInterval: 60,
  },

  // Triceps (3 exercises)
  cablePulldown: {
    id: 'cablePulldown',
    name: 'Cable Pulldown (Pushdown)',
    muscleGroup: 'Triceps',
    targetDetail: 'Lateral & Medial Triceps Heads',
    videoUrl: '/Videos/TRICEP-CABLE PULLDOWN.mp4',
    totalSets: 3,
    targetReps: '10 - 12 Reps',
    restInterval: 60,
  },
  overheadDumbbellTricep: {
    id: 'overheadDumbbellTricep',
    name: 'Overhead Dumbbell Extension',
    muscleGroup: 'Triceps',
    targetDetail: 'Triceps Long Head Deep Stretch & Lockout',
    videoUrl: '/Videos/TRICEP-OVERHEAD DUMBELL.mp4',
    totalSets: 3,
    targetReps: '10 - 12 Reps',
    restInterval: 60,
  },
  reverseBarbellExtension: {
    id: 'reverseBarbellExtension',
    name: 'Reverse Barbell Extension',
    muscleGroup: 'Triceps',
    targetDetail: 'Medial Tricep Head & Wrist Stabilizers',
    videoUrl: '/Videos/TRICEPS-REVERSE BARBELL.mp4',
    totalSets: 3,
    targetReps: '10 - 12 Reps',
    restInterval: 60,
  },

  // Back (4 exercises)
  latPulldown: {
    id: 'latPulldown',
    name: 'Lat Pulldown',
    muscleGroup: 'Back',
    targetDetail: 'Latissimus Dorsi Upper Flare & V-Taper',
    videoUrl: '/Videos/BACK-LAT PULLDOWN.mp4',
    totalSets: 3,
    targetReps: '8 - 12 Reps',
    restInterval: 60,
  },
  barbellRow: {
    id: 'barbellRow',
    name: 'Barbell Row',
    muscleGroup: 'Back',
    targetDetail: 'Mid-Back Density, Rhomboids & Thoracic Thickness',
    videoUrl: '/Videos/BACK-BARBELL ROW.mp4',
    totalSets: 3,
    targetReps: '8 - 12 Reps',
    restInterval: 60,
  },
  seatedCableRow: {
    id: 'seatedCableRow',
    name: 'Seated Cable Row',
    muscleGroup: 'Back',
    targetDetail: 'Middle Back, Latissimus Dorsi & Lower Traps',
    videoUrl: '/Videos/BACK-SEATED CABLE ROW.mp4',
    totalSets: 3,
    targetReps: '10 - 12 Reps',
    restInterval: 60,
  },
  straightArmPulldown: {
    id: 'straightArmPulldown',
    name: 'Straight Arm Cable Pulldown',
    muscleGroup: 'Back',
    targetDetail: 'Strict Lat Isolation & Serratus Engagement',
    videoUrl: '/Videos/BACK-STARIGHT ARM CABLE PULLDOWN.mp4',
    totalSets: 3,
    targetReps: '12 - 15 Reps',
    restInterval: 45,
  },
}

// 7-Day Weekly Structure Schedule
export const WEEKLY_GYM_SCHEDULE = [
  {
    dayId: 'saturday',
    dayName: 'Saturday',
    dayShort: 'SAT',
    title: 'CHEST + SHOULDERS',
    subtitle: 'Upper Push Hypertrophy & Deltoid Development',
    isRestDay: false,
    muscleGroups: [
      {
        name: 'CHEST',
        iconName: 'Shield',
        countLabel: '3 EXERCISES',
        exercises: [
          GYM_EXERCISES_DATABASE.inclineBenchPress,
          GYM_EXERCISES_DATABASE.declineBenchPress,
          GYM_EXERCISES_DATABASE.butterflyFly,
        ],
      },
      {
        name: 'SHOULDERS',
        iconName: 'Sparkles',
        countLabel: '3 EXERCISES',
        exercises: [
          GYM_EXERCISES_DATABASE.overheadPress,
          GYM_EXERCISES_DATABASE.lateralRaise,
          GYM_EXERCISES_DATABASE.rearDeltFly,
        ],
      },
    ],
  },
  {
    dayId: 'sunday',
    dayName: 'Sunday',
    dayShort: 'SUN',
    title: 'BICEPS + TRICEPS',
    subtitle: 'Arm Hypertrophy, Long Head & Brachialis Density',
    isRestDay: false,
    muscleGroups: [
      {
        name: 'BICEPS',
        iconName: 'Zap',
        countLabel: '3 EXERCISES',
        exercises: [
          GYM_EXERCISES_DATABASE.barbellCurl,
          GYM_EXERCISES_DATABASE.hammerCurl,
          GYM_EXERCISES_DATABASE.inclineDumbbellCurl,
        ],
      },
      {
        name: 'TRICEPS',
        iconName: 'Flame',
        countLabel: '3 EXERCISES',
        exercises: [
          GYM_EXERCISES_DATABASE.cablePulldown,
          GYM_EXERCISES_DATABASE.overheadDumbbellTricep,
          GYM_EXERCISES_DATABASE.reverseBarbellExtension,
        ],
      },
    ],
  },
  {
    dayId: 'monday',
    dayName: 'Monday',
    dayShort: 'MON',
    title: 'BACK',
    subtitle: 'Posterior Chain Volume, Lat Flare & Scapular Density',
    isRestDay: false,
    muscleGroups: [
      {
        name: 'BACK',
        iconName: 'Layers',
        countLabel: '4 EXERCISES',
        exercises: [
          GYM_EXERCISES_DATABASE.latPulldown,
          GYM_EXERCISES_DATABASE.barbellRow,
          GYM_EXERCISES_DATABASE.seatedCableRow,
          GYM_EXERCISES_DATABASE.straightArmPulldown,
        ],
      },
    ],
  },
  {
    dayId: 'tuesday',
    dayName: 'Tuesday',
    dayShort: 'TUE',
    title: 'CHEST + SHOULDERS',
    subtitle: 'Upper Push Power (Repeat Saturday Protocol)',
    isRestDay: false,
    muscleGroups: [
      {
        name: 'CHEST',
        iconName: 'Shield',
        countLabel: '3 EXERCISES',
        exercises: [
          GYM_EXERCISES_DATABASE.inclineBenchPress,
          GYM_EXERCISES_DATABASE.declineBenchPress,
          GYM_EXERCISES_DATABASE.butterflyFly,
        ],
      },
      {
        name: 'SHOULDERS',
        iconName: 'Sparkles',
        countLabel: '3 EXERCISES',
        exercises: [
          GYM_EXERCISES_DATABASE.overheadPress,
          GYM_EXERCISES_DATABASE.lateralRaise,
          GYM_EXERCISES_DATABASE.rearDeltFly,
        ],
      },
    ],
  },
  {
    dayId: 'wednesday',
    dayName: 'Wednesday',
    dayShort: 'WED',
    title: 'BICEPS + TRICEPS',
    subtitle: 'Arm Hypertrophy & Isolation (Repeat Sunday Protocol)',
    isRestDay: false,
    muscleGroups: [
      {
        name: 'BICEPS',
        iconName: 'Zap',
        countLabel: '3 EXERCISES',
        exercises: [
          GYM_EXERCISES_DATABASE.barbellCurl,
          GYM_EXERCISES_DATABASE.hammerCurl,
          GYM_EXERCISES_DATABASE.inclineDumbbellCurl,
        ],
      },
      {
        name: 'TRICEPS',
        iconName: 'Flame',
        countLabel: '3 EXERCISES',
        exercises: [
          GYM_EXERCISES_DATABASE.cablePulldown,
          GYM_EXERCISES_DATABASE.overheadDumbbellTricep,
          GYM_EXERCISES_DATABASE.reverseBarbellExtension,
        ],
      },
    ],
  },
  {
    dayId: 'thursday',
    dayName: 'Thursday',
    dayShort: 'THU',
    title: 'BACK',
    subtitle: 'Back Volume & Thickness (Repeat Monday Protocol)',
    isRestDay: false,
    muscleGroups: [
      {
        name: 'BACK',
        iconName: 'Layers',
        countLabel: '4 EXERCISES',
        exercises: [
          GYM_EXERCISES_DATABASE.latPulldown,
          GYM_EXERCISES_DATABASE.barbellRow,
          GYM_EXERCISES_DATABASE.seatedCableRow,
          GYM_EXERCISES_DATABASE.straightArmPulldown,
        ],
      },
    ],
  },
  {
    dayId: 'friday',
    dayName: 'Friday',
    dayShort: 'FRI',
    title: 'RECOVERY & REST DAY',
    subtitle: 'Cellular Restoration, Neurological Recovery & Hydration',
    isRestDay: true,
    muscleGroups: [],
  },
]

// Helper to determine today's dayId
export function getTodayGymDayId() {
  const dayIndex = new Date().getDay() // 0 = Sun, 1 = Mon, ..., 6 = Sat
  const mapping = {
    6: 'saturday',
    0: 'sunday',
    1: 'monday',
    2: 'tuesday',
    3: 'wednesday',
    4: 'thursday',
    5: 'friday',
  }
  return mapping[dayIndex] || 'saturday'
}
