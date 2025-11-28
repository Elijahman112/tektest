import { SidebarTrigger } from '@/components/ui/sidebar';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { motion } from 'framer-motion';
import { Trophy, Target, Zap, Clock, Award, Lock, Flame, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTimer } from '@/contexts/TimerContext';
import { getUserData, completeChallenge, updateUserData } from '@/services/userService';
import { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

interface Challenge {
  id: string;
  title: string;
  description: string;
  xpReward: number;
  progress: number;
  total: number;
  icon: any;
  difficulty: 'easy' | 'medium' | 'hard';
  locked: boolean;
}

const Challenges = () => {
  const { toast } = useToast();
  const { streak, todayTotalSeconds, longestSession, level, xp, setDailyGoal } = useTimer();
  const [userData, setUserData] = useState(getUserData());

  useEffect(() => {
    setUserData(getUserData());
  }, [todayTotalSeconds, streak, level]);

  const totalMinutes = Math.floor((userData.totalFocusSeconds + todayTotalSeconds) / 60);
  const longestSessionMinutes = Math.floor(longestSession / 60);

  const handleClaimReward = (challenge: Challenge) => {
    const success = completeChallenge(challenge.id);
    if (success) {
      // Award XP
      const currentXp = parseInt(localStorage.getItem('xp') || '0');
      const newXp = currentXp + challenge.xpReward;
      localStorage.setItem('xp', newXp.toString());
      
      toast({
        title: `🎉 Challenge Complete!`,
        description: `You earned ${challenge.xpReward} XP!`,
      });
      
      setUserData(getUserData());
      window.location.reload(); // Refresh to update XP display
    }
  };

  const challenges: Challenge[] = [
    {
      id: 'first_session',
      title: 'First Steps',
      description: 'Complete your first 10-minute focus session',
      xpReward: 50,
      progress: Math.min(totalMinutes, 10),
      total: 10,
      icon: Target,
      difficulty: 'easy',
      locked: false
    },
    {
      id: 'half_hour',
      title: 'Half Hour Hero',
      description: 'Complete a 30-minute focus session',
      xpReward: 100,
      progress: Math.min(longestSessionMinutes, 30),
      total: 30,
      icon: Clock,
      difficulty: 'easy',
      locked: false
    },
    {
      id: 'one_hour',
      title: 'Hour of Power',
      description: 'Complete a 1-hour continuous session',
      xpReward: 200,
      progress: Math.min(longestSessionMinutes, 60),
      total: 60,
      icon: Zap,
      difficulty: 'medium',
      locked: false
    },
    {
      id: 'streak_3',
      title: 'Three Day Streak',
      description: 'Maintain a 3-day streak',
      xpReward: 150,
      progress: Math.min(streak, 3),
      total: 3,
      icon: Flame,
      difficulty: 'easy',
      locked: false
    },
    {
      id: 'streak_7',
      title: 'Week Warrior',
      description: 'Maintain a 7-day streak',
      xpReward: 500,
      progress: Math.min(streak, 7),
      total: 7,
      icon: Trophy,
      difficulty: 'medium',
      locked: false
    },
    {
      id: 'ten_hours',
      title: 'Ten Hour Titan',
      description: 'Accumulate 10 hours of total focus time',
      xpReward: 1000,
      progress: Math.min(Math.floor(totalMinutes / 60), 10),
      total: 10,
      icon: Award,
      difficulty: 'hard',
      locked: level < 3
    },
    {
      id: 'two_hour_session',
      title: 'Deep Work',
      description: 'Complete a 2-hour continuous session',
      xpReward: 500,
      progress: Math.min(longestSessionMinutes, 120),
      total: 120,
      icon: Zap,
      difficulty: 'hard',
      locked: level < 5
    },
    {
      id: 'streak_30',
      title: 'Monthly Master',
      description: 'Maintain a 30-day streak',
      xpReward: 2000,
      progress: Math.min(streak, 30),
      total: 30,
      icon: Calendar,
      difficulty: 'hard',
      locked: level < 10
    },
    {
      id: 'marathon',
      title: 'Marathon Runner',
      description: 'Complete a 3-hour continuous focus session',
      xpReward: 3000,
      progress: Math.min(longestSessionMinutes, 180),
      total: 180,
      icon: Trophy,
      difficulty: 'hard',
      locked: level < 15
    },
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-100 text-green-700 border-green-300 dark:bg-green-900/30 dark:text-green-400';
      case 'medium': return 'bg-yellow-100 text-yellow-700 border-yellow-300 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'hard': return 'bg-red-100 text-red-700 border-red-300 dark:bg-red-900/30 dark:text-red-400';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="flex flex-col h-screen w-full">
      <header className="flex items-center sticky top-0 z-10 gap-4 border-b bg-background/80 backdrop-blur-sm px-4 md:px-6 py-4 shadow-sm">
        <SidebarTrigger />
        <div>
          <h1 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            Challenges
          </h1>
          <p className="text-xs md:text-sm text-muted-foreground">Complete challenges to earn bonus XP</p>
        </div>
      </header>
      
      <main className="flex-1 overflow-auto p-4 md:p-6">
        <div className="max-w-4xl mx-auto space-y-3 md:space-y-4">
          {challenges.map((challenge, index) => {
            const isCompleted = userData.completedChallenges.includes(challenge.id);
            const canClaim = challenge.progress >= challenge.total && !isCompleted && !challenge.locked;
            
            return (
              <motion.div
                key={challenge.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className={`p-4 md:p-6 ${challenge.locked || isCompleted ? 'opacity-60' : 'hover:shadow-lg'} transition-all`}>
                  <div className="flex flex-col md:flex-row items-start gap-4">
                    <div className={`p-3 rounded-full shrink-0 ${
                      challenge.locked ? 'bg-muted' : isCompleted ? 'bg-green-500' : 'bg-gradient-to-br from-purple-500 to-blue-500'
                    }`}>
                      {challenge.locked ? (
                        <Lock className="text-muted-foreground" size={24} />
                      ) : isCompleted ? (
                        <Trophy className="text-white" size={24} />
                      ) : (
                        <challenge.icon className="text-white" size={24} />
                      )}
                    </div>
                    
                    <div className="flex-1 w-full">
                      <div className="flex flex-col md:flex-row md:items-start justify-between gap-2 mb-2">
                        <div>
                          <h3 className="font-semibold text-base md:text-lg flex items-center gap-2">
                            {challenge.title}
                            {challenge.locked && (
                              <span className="text-xs text-muted-foreground">(Level {challenge.locked ? 3 : 0}+)</span>
                            )}
                            {isCompleted && (
                              <Badge className="bg-green-500 text-xs">Completed</Badge>
                            )}
                          </h3>
                          <p className="text-xs md:text-sm text-muted-foreground">{challenge.description}</p>
                        </div>
                        <Badge className={`${getDifficultyColor(challenge.difficulty)} shrink-0 text-xs`}>
                          {challenge.difficulty}
                        </Badge>
                      </div>

                      <div className="space-y-2 mt-4">
                        <div className="flex items-center justify-between text-xs md:text-sm">
                          <span className="text-muted-foreground">
                            Progress: {challenge.progress} / {challenge.total}
                          </span>
                          <span className="font-semibold text-purple-600">
                            +{challenge.xpReward} XP
                          </span>
                        </div>
                        <Progress 
                          value={(challenge.progress / challenge.total) * 100} 
                          className="h-2"
                        />
                      </div>

                      {canClaim && (
                        <Button 
                          onClick={() => handleClaimReward(challenge)}
                          className="mt-4 w-full md:w-auto bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700"
                        >
                          <Trophy className="mr-2" size={16} />
                          Claim Reward
                        </Button>
                      )}
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </main>
    </div>
  );
};

export default Challenges;