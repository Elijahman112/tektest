export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: 'streak' | 'time' | 'special' | 'social' | 'challenge';
  requirement: {
    type: 'streak' | 'totalTime' | 'singleSession' | 'dailyGoal' | 'level' | 'friends' | 'challenges';
    value: number;
  };
}

export const achievements: Achievement[] = [
  // Streak Achievements (10)
  {
    id: 'streak_1',
    name: 'Getting Started',
    description: 'Complete 1 day streak',
    icon: '🔥',
    category: 'streak',
    requirement: { type: 'streak', value: 1 }
  },
  {
    id: 'streak_3',
    name: 'Three Days Strong',
    description: 'Maintain a 3-day streak',
    icon: '🔥',
    category: 'streak',
    requirement: { type: 'streak', value: 3 }
  },
  {
    id: 'streak_7',
    name: 'Week Warrior',
    description: 'Achieve a 7-day streak',
    icon: '🔥',
    category: 'streak',
    requirement: { type: 'streak', value: 7 }
  },
  {
    id: 'streak_14',
    name: 'Two Week Champion',
    description: 'Maintain a 14-day streak',
    icon: '🔥',
    category: 'streak',
    requirement: { type: 'streak', value: 14 }
  },
  {
    id: 'streak_30',
    name: 'Monthly Master',
    description: 'Complete a 30-day streak',
    icon: '🔥',
    category: 'streak',
    requirement: { type: 'streak', value: 30 }
  },
  {
    id: 'streak_50',
    name: 'Unstoppable',
    description: 'Reach a 50-day streak',
    icon: '🔥',
    category: 'streak',
    requirement: { type: 'streak', value: 50 }
  },
  {
    id: 'streak_100',
    name: 'Century Club',
    description: 'Achieve a 100-day streak',
    icon: '💯',
    category: 'streak',
    requirement: { type: 'streak', value: 100 }
  },
  {
    id: 'streak_365',
    name: 'Year of Focus',
    description: 'Complete a full year streak',
    icon: '👑',
    category: 'streak',
    requirement: { type: 'streak', value: 365 }
  },
  {
    id: 'goal_streak_7',
    name: 'Goal Getter',
    description: 'Hit daily goal 7 days in a row',
    icon: '🎯',
    category: 'streak',
    requirement: { type: 'dailyGoal', value: 7 }
  },
  {
    id: 'goal_streak_30',
    name: 'Consistency King',
    description: 'Hit daily goal 30 days in a row',
    icon: '👑',
    category: 'streak',
    requirement: { type: 'dailyGoal', value: 30 }
  },

  // Time Achievements (15)
  {
    id: 'time_30min',
    name: 'First Steps',
    description: 'Complete 30 minutes total',
    icon: '⏱️',
    category: 'time',
    requirement: { type: 'totalTime', value: 30 }
  },
  {
    id: 'time_1hr',
    name: 'One Hour Hero',
    description: 'Accumulate 1 hour of focus time',
    icon: '⏱️',
    category: 'time',
    requirement: { type: 'totalTime', value: 60 }
  },
  {
    id: 'time_5hr',
    name: 'Five Hour Focus',
    description: 'Reach 5 hours total',
    icon: '⏱️',
    category: 'time',
    requirement: { type: 'totalTime', value: 300 }
  },
  {
    id: 'time_10hr',
    name: 'Ten Hour Titan',
    description: 'Complete 10 hours of focus',
    icon: '⚡',
    category: 'time',
    requirement: { type: 'totalTime', value: 600 }
  },
  {
    id: 'time_25hr',
    name: 'Quarter Century',
    description: 'Achieve 25 hours total',
    icon: '⚡',
    category: 'time',
    requirement: { type: 'totalTime', value: 1500 }
  },
  {
    id: 'time_50hr',
    name: 'Half Century',
    description: 'Reach 50 hours of focus',
    icon: '⚡',
    category: 'time',
    requirement: { type: 'totalTime', value: 3000 }
  },
  {
    id: 'time_100hr',
    name: 'Centurion',
    description: 'Complete 100 hours total',
    icon: '💯',
    category: 'time',
    requirement: { type: 'totalTime', value: 6000 }
  },
  {
    id: 'time_250hr',
    name: 'Focus Master',
    description: 'Accumulate 250 hours',
    icon: '🏆',
    category: 'time',
    requirement: { type: 'totalTime', value: 15000 }
  },
  {
    id: 'time_500hr',
    name: 'Legendary',
    description: 'Reach 500 hours of focus',
    icon: '🌟',
    category: 'time',
    requirement: { type: 'totalTime', value: 30000 }
  },
  {
    id: 'time_1000hr',
    name: 'Grandmaster',
    description: 'Complete 1000 hours total',
    icon: '👑',
    category: 'time',
    requirement: { type: 'totalTime', value: 60000 }
  },
  {
    id: 'session_30min',
    name: 'Half Hour Hero',
    description: 'Complete a 30-minute session',
    icon: '🎯',
    category: 'time',
    requirement: { type: 'singleSession', value: 30 }
  },
  {
    id: 'session_1hr',
    name: 'Hour of Power',
    description: 'Complete a 1-hour session',
    icon: '💪',
    category: 'time',
    requirement: { type: 'singleSession', value: 60 }
  },
  {
    id: 'session_2hr',
    name: 'Deep Work',
    description: 'Complete a 2-hour session',
    icon: '🧠',
    category: 'time',
    requirement: { type: 'singleSession', value: 120 }
  },
  {
    id: 'session_3hr',
    name: 'Marathon Runner',
    description: 'Complete a 3-hour session',
    icon: '🏃',
    category: 'time',
    requirement: { type: 'singleSession', value: 180 }
  },
  {
    id: 'session_5hr',
    name: 'Ultra Focus',
    description: 'Complete a 5-hour session',
    icon: '🚀',
    category: 'time',
    requirement: { type: 'singleSession', value: 300 }
  },

  // Special Achievements (10)
  {
    id: 'level_5',
    name: 'Rising Star',
    description: 'Reach Level 5',
    icon: '⭐',
    category: 'special',
    requirement: { type: 'level', value: 5 }
  },
  {
    id: 'level_10',
    name: 'Expert',
    description: 'Reach Level 10',
    icon: '⭐',
    category: 'special',
    requirement: { type: 'level', value: 10 }
  },
  {
    id: 'level_25',
    name: 'Master',
    description: 'Reach Level 25',
    icon: '🌟',
    category: 'special',
    requirement: { type: 'level', value: 25 }
  },
  {
    id: 'level_50',
    name: 'Grandmaster',
    description: 'Reach Level 50',
    icon: '💫',
    category: 'special',
    requirement: { type: 'level', value: 50 }
  },
  {
    id: 'level_100',
    name: 'Legend',
    description: 'Reach Level 100',
    icon: '👑',
    category: 'special',
    requirement: { type: 'level', value: 100 }
  },
  {
    id: 'early_bird',
    name: 'Early Bird',
    description: 'Start a session before 8 AM',
    icon: '🌅',
    category: 'special',
    requirement: { type: 'totalTime', value: 0 }
  },
  {
    id: 'night_owl',
    name: 'Night Owl',
    description: 'Start a session after 10 PM',
    icon: '🦉',
    category: 'special',
    requirement: { type: 'totalTime', value: 0 }
  },
  {
    id: 'weekend_warrior',
    name: 'Weekend Warrior',
    description: 'Complete sessions on Saturday and Sunday',
    icon: '🎉',
    category: 'special',
    requirement: { type: 'totalTime', value: 0 }
  },
  {
    id: 'perfect_week',
    name: 'Perfect Week',
    description: 'Hit your goal every day for a week',
    icon: '✨',
    category: 'special',
    requirement: { type: 'dailyGoal', value: 7 }
  },
  {
    id: 'overachiever',
    name: 'Overachiever',
    description: 'Double your daily goal in one day',
    icon: '🚀',
    category: 'special',
    requirement: { type: 'totalTime', value: 0 }
  },

  // Social Achievements (5)
  {
    id: 'friend_1',
    name: 'Making Friends',
    description: 'Add your first friend',
    icon: '👋',
    category: 'social',
    requirement: { type: 'friends', value: 1 }
  },
  {
    id: 'friend_5',
    name: 'Social Butterfly',
    description: 'Add 5 friends',
    icon: '🦋',
    category: 'social',
    requirement: { type: 'friends', value: 5 }
  },
  {
    id: 'friend_10',
    name: 'Popular',
    description: 'Add 10 friends',
    icon: '🌟',
    category: 'social',
    requirement: { type: 'friends', value: 10 }
  },
  {
    id: 'friend_25',
    name: 'Community Leader',
    description: 'Add 25 friends',
    icon: '👑',
    category: 'social',
    requirement: { type: 'friends', value: 25 }
  },
  {
    id: 'share_code',
    name: 'Sharing is Caring',
    description: 'Share your friend code',
    icon: '💌',
    category: 'social',
    requirement: { type: 'friends', value: 0 }
  },

  // Challenge Achievements (5)
  {
    id: 'challenge_1',
    name: 'Challenge Accepted',
    description: 'Complete your first challenge',
    icon: '🎯',
    category: 'challenge',
    requirement: { type: 'challenges', value: 1 }
  },
  {
    id: 'challenge_5',
    name: 'Challenge Seeker',
    description: 'Complete 5 challenges',
    icon: '🎯',
    category: 'challenge',
    requirement: { type: 'challenges', value: 5 }
  },
  {
    id: 'challenge_10',
    name: 'Challenge Master',
    description: 'Complete 10 challenges',
    icon: '🏆',
    category: 'challenge',
    requirement: { type: 'challenges', value: 10 }
  },
  {
    id: 'challenge_25',
    name: 'Challenge Champion',
    description: 'Complete 25 challenges',
    icon: '👑',
    category: 'challenge',
    requirement: { type: 'challenges', value: 25 }
  },
  {
    id: 'all_challenges',
    name: 'Completionist',
    description: 'Complete all available challenges',
    icon: '💯',
    category: 'challenge',
    requirement: { type: 'challenges', value: 50 }
  }
];

export const getCategoryName = (category: string): string => {
  const names: Record<string, string> = {
    streak: 'Streak Achievements',
    time: 'Time Achievements',
    special: 'Special Achievements',
    social: 'Social Achievements',
    challenge: 'Challenge Achievements'
  };
  return names[category] || category;
};

export const getAchievementsByCategory = () => {
  const categories: Record<string, Achievement[]> = {};
  achievements.forEach(achievement => {
    if (!categories[achievement.category]) {
      categories[achievement.category] = [];
    }
    categories[achievement.category].push(achievement);
  });
  return categories;
};