import { SidebarTrigger } from '@/components/ui/sidebar';
import { useTimer } from '@/contexts/TimerContext';
import { motion } from 'framer-motion';
import { Play, Pause, Flame, Target, Trophy, Zap } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

const Index = () => {
  const { 
    isRunning, 
    currentSeconds, 
    todayTotalSeconds, 
    dailyGoalSeconds,
    streak,
    level,
    xp,
    startTimer, 
    pauseTimer 
  } = useTimer();

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const totalSeconds = todayTotalSeconds + currentSeconds;
  const progressPercentage = Math.min((totalSeconds / dailyGoalSeconds) * 100, 100);
  const xpToNextLevel = 500;
  const xpProgress = (xp % xpToNextLevel) / xpToNextLevel * 100;

  return (
    <div className="flex flex-col h-screen w-full">
      <header className="flex items-center sticky top-0 z-10 gap-2 md:gap-4 border-b bg-background/80 backdrop-blur-sm px-4 md:px-6 py-3 md:py-4 shadow-sm">
        <SidebarTrigger />
        <div className="flex-1 min-w-0">
          <h1 className="text-lg md:text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent truncate">
            Focus Timer
          </h1>
          <p className="text-xs md:text-sm text-muted-foreground hidden sm:block">Stay present, earn rewards</p>
        </div>
        <div className="flex items-center gap-2 md:gap-4">
          <div className="flex items-center gap-1.5 md:gap-2 bg-orange-100 dark:bg-orange-900/30 px-2 md:px-3 py-1 md:py-1.5 rounded-full">
            <Flame className="text-orange-500 md:w-5 md:h-5" size={16} />
            <span className="font-bold text-orange-700 dark:text-orange-400 text-xs md:text-sm">{streak}</span>
          </div>
          <div className="flex items-center gap-1.5 md:gap-2 bg-purple-100 dark:bg-purple-900/30 px-2 md:px-3 py-1 md:py-1.5 rounded-full">
            <Zap className="text-purple-500 md:w-5 md:h-5" size={16} />
            <span className="font-bold text-purple-700 dark:text-purple-400 text-xs md:text-sm">Lv {level}</span>
          </div>
        </div>
      </header>
      
      <main className="flex-1 overflow-auto p-4 md:p-6">
        <div className="max-w-4xl mx-auto space-y-4 md:space-y-6">
          {/* XP Progress Bar */}
          <Card className="p-3 md:p-4 bg-gradient-to-r from-purple-500 to-blue-500 text-white">
            <div className="flex items-center justify-between mb-2">
              <span className="font-semibold text-sm md:text-base">Level {level}</span>
              <span className="text-xs md:text-sm">{xp % xpToNextLevel} / {xpToNextLevel} XP</span>
            </div>
            <Progress value={xpProgress} className="h-2 md:h-3 bg-white/30" />
          </Card>

          {/* Main Timer Display */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="relative"
          >
            <Card className="p-6 md:p-12 bg-card shadow-2xl">
              <div className="text-center space-y-6 md:space-y-8">
                <motion.div
                  animate={isRunning ? { scale: [1, 1.02, 1] } : {}}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="relative inline-block"
                >
                  <div className={`text-4xl md:text-7xl font-bold font-mono ${
                    isRunning ? 'text-green-600' : 'text-foreground'
                  }`}>
                    {formatTime(currentSeconds)}
                  </div>
                  {isRunning && (
                    <motion.div
                      className="absolute -inset-4 bg-green-400 rounded-full opacity-20 blur-xl"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  )}
                </motion.div>

                <div className="flex justify-center gap-3 md:gap-4">
                  {!isRunning ? (
                    <Button
                      onClick={startTimer}
                      size="lg"
                      className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-6 md:px-8 py-4 md:py-6 text-base md:text-lg rounded-full shadow-lg"
                    >
                      <Play className="mr-2 md:w-6 md:h-6" size={20} />
                      <span className="hidden sm:inline">Start Focus Session</span>
                      <span className="sm:hidden">Start</span>
                    </Button>
                  ) : (
                    <Button
                      onClick={pauseTimer}
                      size="lg"
                      variant="destructive"
                      className="px-6 md:px-8 py-4 md:py-6 text-base md:text-lg rounded-full shadow-lg"
                    >
                      <Pause className="mr-2 md:w-6 md:h-6" size={20} />
                      <span className="hidden sm:inline">End Session</span>
                      <span className="sm:hidden">End</span>
                    </Button>
                  )}
                </div>

                {isRunning && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-muted-foreground text-xs md:text-sm px-4"
                  >
                    💡 Leaving the app will pause your timer. Come back anytime to continue!
                  </motion.p>
                )}
              </div>
            </Card>
          </motion.div>

          {/* Daily Goal Progress */}
          <Card className="p-4 md:p-6 bg-card shadow-lg">
            <div className="flex items-center gap-3 mb-4">
              <Target className="text-blue-600 md:w-6 md:h-6" size={20} />
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-base md:text-lg">Daily Goal Progress</h3>
                <p className="text-xs md:text-sm text-muted-foreground truncate">
                  {formatTime(totalSeconds)} / {formatTime(dailyGoalSeconds)}
                </p>
              </div>
              <div className="text-right">
                <div className="text-xl md:text-2xl font-bold text-blue-600">
                  {Math.floor(progressPercentage)}%
                </div>
              </div>
            </div>
            <Progress value={progressPercentage} className="h-3 md:h-4" />
            {progressPercentage >= 100 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 p-3 bg-green-100 dark:bg-green-900/30 rounded-lg text-center"
              >
                <Trophy className="inline mr-2 text-green-600 md:w-5 md:h-5" size={18} />
                <span className="text-green-800 dark:text-green-400 font-semibold text-sm md:text-base">
                  Goal Achieved! 🎉
                </span>
              </motion.div>
            )}
          </Card>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
            <Card className="p-4 md:p-6 bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border-orange-200 dark:border-orange-800">
              <div className="flex items-center gap-2 md:gap-3">
                <div className="bg-orange-500 p-2 md:p-3 rounded-full">
                  <Flame className="text-white md:w-6 md:h-6" size={18} />
                </div>
                <div>
                  <div className="text-xl md:text-2xl font-bold text-orange-700 dark:text-orange-400">{streak}</div>
                  <div className="text-xs md:text-sm text-orange-600 dark:text-orange-500">Day Streak</div>
                </div>
              </div>
            </Card>

            <Card className="p-4 md:p-6 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border-purple-200 dark:border-purple-800">
              <div className="flex items-center gap-2 md:gap-3">
                <div className="bg-purple-500 p-2 md:p-3 rounded-full">
                  <Zap className="text-white md:w-6 md:h-6" size={18} />
                </div>
                <div>
                  <div className="text-xl md:text-2xl font-bold text-purple-700 dark:text-purple-400">{xp}</div>
                  <div className="text-xs md:text-sm text-purple-600 dark:text-purple-500">Total XP</div>
                </div>
              </div>
            </Card>

            <Card className="p-4 md:p-6 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-blue-200 dark:border-blue-800 col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 md:gap-3">
                <div className="bg-blue-500 p-2 md:p-3 rounded-full">
                  <Trophy className="text-white md:w-6 md:h-6" size={18} />
                </div>
                <div>
                  <div className="text-xl md:text-2xl font-bold text-blue-700 dark:text-blue-400">Level {level}</div>
                  <div className="text-xs md:text-sm text-blue-600 dark:text-blue-500">Current Level</div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;