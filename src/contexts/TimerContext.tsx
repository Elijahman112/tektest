import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { useToast } from '@/hooks/use-toast';
import { getUserData, updateUserData, unlockAchievement as unlockAch } from '@/services/userService';
import { achievements } from '@/data/achievements';
import { scheduleReminder, checkDailyReminder } from '@/services/notificationService';

interface TimerSession {
  id: string;
  startTime: Date;
  endTime: Date;
  duration: number;
}

interface TimerContextType {
  isRunning: boolean;
  currentSeconds: number;
  todayTotalSeconds: number;
  dailyGoalSeconds: number;
  streak: number;
  level: number;
  xp: number;
  hasCompletedOnboarding: boolean;
  longestSession: number;
  startTimer: () => void;
  pauseTimer: () => void;
  resetTimer: () => void;
  setDailyGoal: (minutes: number) => void;
  completeOnboarding: (goalMinutes: number) => void;
  todaySessions: TimerSession[];
  checkAchievements: () => void;
}

const TimerContext = createContext<TimerContextType | null>(null);

export const TimerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { toast } = useToast();
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(() => {
    return localStorage.getItem('hasCompletedOnboarding') === 'true';
  });
  const [isRunning, setIsRunning] = useState(false);
  const [currentSeconds, setCurrentSeconds] = useState(0);
  const [todayTotalSeconds, setTodayTotalSeconds] = useState(() => {
    const stored = localStorage.getItem('todayTotalSeconds');
    const date = localStorage.getItem('lastActiveDate');
    const today = new Date().toDateString();
    
    if (date === today && stored) {
      return parseInt(stored);
    }
    return 0;
  });
  const [dailyGoalSeconds, setDailyGoalSeconds] = useState(() => {
    const stored = localStorage.getItem('dailyGoalSeconds');
    return stored ? parseInt(stored) : 60 * 60;
  });
  const [streak, setStreak] = useState(() => {
    const stored = localStorage.getItem('streak');
    return stored ? parseInt(stored) : 0;
  });
  const [level, setLevel] = useState(() => {
    const stored = localStorage.getItem('level');
    return stored ? parseInt(stored) : 1;
  });
  const [xp, setXp] = useState(() => {
    const stored = localStorage.getItem('xp');
    return stored ? parseInt(stored) : 0;
  });
  const [longestSession, setLongestSession] = useState(() => {
    const stored = localStorage.getItem('longestSession');
    return stored ? parseInt(stored) : 0;
  });
  const [todaySessions, setTodaySessions] = useState<TimerSession[]>([]);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const sessionStartRef = useRef<Date | null>(null);

  // Save today's total to localStorage
  useEffect(() => {
    localStorage.setItem('todayTotalSeconds', todayTotalSeconds.toString());
    localStorage.setItem('lastActiveDate', new Date().toDateString());
  }, [todayTotalSeconds]);

  // Save other stats
  useEffect(() => {
    localStorage.setItem('streak', streak.toString());
    localStorage.setItem('level', level.toString());
    localStorage.setItem('xp', xp.toString());
    localStorage.setItem('longestSession', longestSession.toString());
  }, [streak, level, xp, longestSession]);

  // Check for daily reminders
  useEffect(() => {
    const userData = getUserData();
    const hasMetGoal = todayTotalSeconds >= dailyGoalSeconds;
    const newDate = checkDailyReminder(userData.lastNotificationDate, hasMetGoal);
    
    if (newDate !== userData.lastNotificationDate) {
      updateUserData({ lastNotificationDate: newDate });
    }
  }, [todayTotalSeconds, dailyGoalSeconds]);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setCurrentSeconds(prev => prev + 1);
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning]);

  const checkAchievements = () => {
    const userData = getUserData();
    const totalMinutes = Math.floor((userData.totalFocusSeconds + todayTotalSeconds) / 60);
    
    achievements.forEach(achievement => {
      if (userData.achievements.includes(achievement.id)) return;
      
      let shouldUnlock = false;
      
      switch (achievement.requirement.type) {
        case 'streak':
          shouldUnlock = streak >= achievement.requirement.value;
          break;
        case 'totalTime':
          shouldUnlock = totalMinutes >= achievement.requirement.value;
          break;
        case 'singleSession':
          shouldUnlock = longestSession >= achievement.requirement.value;
          break;
        case 'level':
          shouldUnlock = level >= achievement.requirement.value;
          break;
        case 'friends':
          shouldUnlock = userData.friends.length >= achievement.requirement.value;
          break;
        case 'challenges':
          shouldUnlock = userData.completedChallenges.length >= achievement.requirement.value;
          break;
      }
      
      if (shouldUnlock) {
        const unlocked = unlockAch(achievement.id);
        if (unlocked) {
          toast({
            title: `🏆 Achievement Unlocked!`,
            description: `${achievement.icon} ${achievement.name}`,
          });
        }
      }
    });
  };

  const startTimer = () => {
    console.log('Starting timer');
    setIsRunning(true);
    sessionStartRef.current = new Date();
    toast({
      title: "Timer Started! 🎯",
      description: "Stay away from your phone to earn XP!",
    });
  };

  const pauseTimer = () => {
    console.log('Pausing timer, current seconds:', currentSeconds);
    setIsRunning(false);
    
    if (sessionStartRef.current && currentSeconds > 0) {
      const session: TimerSession = {
        id: Date.now().toString(),
        startTime: sessionStartRef.current,
        endTime: new Date(),
        duration: currentSeconds
      };
      
      setTodaySessions(prev => [...prev, session]);
      const newTotal = todayTotalSeconds + currentSeconds;
      setTodayTotalSeconds(newTotal);
      
      // Update longest session
      if (currentSeconds > longestSession) {
        setLongestSession(currentSeconds);
      }
      
      // Update user data
      const userData = getUserData();
      updateUserData({
        totalFocusSeconds: userData.totalFocusSeconds + currentSeconds
      });
      
      // Award XP based on time
      const xpEarned = Math.floor(currentSeconds / 60) * 10;
      setXp(prev => {
        const newXp = prev + xpEarned;
        const newLevel = Math.floor(newXp / 500) + 1;
        if (newLevel > level) {
          setLevel(newLevel);
          toast({
            title: `🎉 Level Up! You're now Level ${newLevel}!`,
            description: "Keep up the great work!",
          });
        }
        return newXp;
      });
      
      // Check if daily goal reached
      if (newTotal >= dailyGoalSeconds && todayTotalSeconds < dailyGoalSeconds) {
        const newStreak = streak + 1;
        setStreak(newStreak);
        toast({
          title: "🎉 Daily Goal Achieved!",
          description: `Streak: ${newStreak} days! Keep it up!`,
        });
      }
      
      toast({
        title: `Session Complete! +${xpEarned} XP 🌟`,
        description: `You stayed focused for ${Math.floor(currentSeconds / 60)} minutes!`,
      });
      
      // Check achievements
      setTimeout(() => checkAchievements(), 500);
      
      // Schedule reminder if close to goal
      scheduleReminder(Math.floor(dailyGoalSeconds / 60), Math.floor(newTotal / 60));
      
      setCurrentSeconds(0);
      sessionStartRef.current = null;
    }
  };

  const resetTimer = () => {
    console.log('Resetting timer');
    setIsRunning(false);
    setCurrentSeconds(0);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
  };

  const setDailyGoal = (minutes: number) => {
    setDailyGoalSeconds(minutes * 60);
    localStorage.setItem('dailyGoalSeconds', (minutes * 60).toString());
    toast({
      title: "Goal Updated! 🎯",
      description: `New daily goal: ${minutes} minutes`,
    });
  };

  const completeOnboarding = (goalMinutes: number) => {
    setDailyGoalSeconds(goalMinutes * 60);
    localStorage.setItem('dailyGoalSeconds', (goalMinutes * 60).toString());
    localStorage.setItem('hasCompletedOnboarding', 'true');
    setHasCompletedOnboarding(true);
  };

  return (
    <TimerContext.Provider value={{
      isRunning,
      currentSeconds,
      todayTotalSeconds,
      dailyGoalSeconds,
      streak,
      level,
      xp,
      hasCompletedOnboarding,
      longestSession,
      startTimer,
      pauseTimer,
      resetTimer,
      setDailyGoal,
      completeOnboarding,
      todaySessions,
      checkAchievements
    }}>
      {children}
    </TimerContext.Provider>
  );
};

export const useTimer = () => {
  const context = useContext(TimerContext);
  if (!context) throw new Error('useTimer must be used within TimerProvider');
  return context;
};