import { SidebarTrigger } from '@/components/ui/sidebar';
import { Card } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useTimer } from '@/contexts/TimerContext';
import { motion } from 'framer-motion';
import { Trophy, Flame, Zap, Clock, Calendar, Target, Award, Settings, Edit } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { getUserData, updateUserData, getAvatars } from '@/services/userService';
import { getAchievementsByCategory, getCategoryName } from '@/data/achievements';

const Profile = () => {
  const navigate = useNavigate();
  const { streak, level, xp, todayTotalSeconds, dailyGoalSeconds, longestSession, checkAchievements } = useTimer();
  const [userData, setUserData] = useState(getUserData());
  const [isAvatarDialogOpen, setIsAvatarDialogOpen] = useState(false);
  const avatars = getAvatars();
  const achievementsByCategory = getAchievementsByCategory();

  useEffect(() => {
    checkAchievements();
    setUserData(getUserData());
  }, [todayTotalSeconds, streak, level]);

  const totalFocusMinutes = Math.floor((userData.totalFocusSeconds + todayTotalSeconds) / 60);
  const totalFocusHours = Math.floor(totalFocusMinutes / 60);
  const remainingMinutes = totalFocusMinutes % 60;

  const handleAvatarSelect = (avatar: string) => {
    updateUserData({ avatar });
    setUserData(getUserData());
    setIsAvatarDialogOpen(false);
  };

  const stats = [
    { label: 'Total Focus Time', value: `${totalFocusHours}h ${remainingMinutes}m`, icon: Clock, color: 'blue' },
    { label: 'Longest Session', value: `${Math.floor(longestSession / 60)}m`, icon: Target, color: 'green' },
    { label: 'Current Streak', value: `${streak} days`, icon: Flame, color: 'orange' },
    { label: 'Achievements', value: `${userData.achievements.length}`, icon: Trophy, color: 'purple' },
  ];

  const getColorClasses = (color: string) => {
    const colors: Record<string, string> = {
      blue: 'bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-300',
      green: 'bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-300',
      orange: 'bg-orange-100 text-orange-600 dark:bg-orange-900 dark:text-orange-300',
      purple: 'bg-purple-100 text-purple-600 dark:bg-purple-900 dark:text-purple-300',
    };
    return colors[color] || 'bg-gray-100 text-gray-600';
  };

  return (
    <div className="flex flex-col h-screen w-full">
      <header className="flex items-center sticky top-0 z-10 gap-4 border-b bg-background/80 backdrop-blur-sm px-4 md:px-6 py-4 shadow-sm">
        <SidebarTrigger />
        <div className="flex-1">
          <h1 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            Profile
          </h1>
          <p className="text-xs md:text-sm text-muted-foreground">Your focus journey</p>
        </div>
        <Button variant="outline" size="sm" onClick={() => navigate('/settings')}>
          <Settings className="mr-0 md:mr-2" size={16} />
          <span className="hidden md:inline">Settings</span>
        </Button>
      </header>
      
      <main className="flex-1 overflow-auto p-4 md:p-6">
        <div className="max-w-4xl mx-auto space-y-4 md:space-y-6">
          {/* Profile Header */}
          <Card className="p-6 md:p-8 bg-gradient-to-r from-purple-500 to-blue-500 text-white">
            <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6">
              <div className="relative">
                <Avatar className="h-20 w-20 md:h-24 md:w-24 border-4 border-white shadow-xl">
                  <AvatarImage src={userData.avatar} />
                  <AvatarFallback>FC</AvatarFallback>
                </Avatar>
                <Dialog open={isAvatarDialogOpen} onOpenChange={setIsAvatarDialogOpen}>
                  <DialogTrigger asChild>
                    <Button
                      size="sm"
                      className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full p-0 bg-white text-purple-600 hover:bg-gray-100"
                    >
                      <Edit size={14} />
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-md">
                    <DialogHeader>
                      <DialogTitle>Choose Your Avatar</DialogTitle>
                    </DialogHeader>
                    <div className="grid grid-cols-4 gap-4 py-4">
                      {avatars.map((avatar, index) => (
                        <button
                          key={index}
                          onClick={() => handleAvatarSelect(avatar)}
                          className={`relative rounded-full transition-all hover:scale-110 ${
                            userData.avatar === avatar ? 'ring-4 ring-purple-500' : ''
                          }`}
                        >
                          <Avatar className="h-16 w-16">
                            <AvatarImage src={avatar} />
                          </Avatar>
                        </button>
                      ))}
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
              
              <div className="flex-1 text-center md:text-left">
                <h2 className="text-2xl md:text-3xl font-bold mb-2">{userData.username}</h2>
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 md:gap-4 mb-3">
                  <Badge className="bg-white/20 text-white border-white/30">
                    <Zap className="mr-1" size={14} />
                    Level {level}
                  </Badge>
                  <Badge className="bg-white/20 text-white border-white/30">
                    <Flame className="mr-1" size={14} />
                    {streak} Day Streak
                  </Badge>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span>Level Progress</span>
                    <span>{xp % 500} / 500 XP</span>
                  </div>
                  <Progress value={(xp % 500) / 500 * 100} className="h-3 bg-white/30" />
                </div>
              </div>
            </div>
          </Card>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-4 md:p-6 hover:shadow-lg transition-shadow">
                  <div className={`inline-flex p-2 md:p-3 rounded-full mb-2 md:mb-3 ${getColorClasses(stat.color)}`}>
                    <stat.icon size={20} className="md:w-6 md:h-6" />
                  </div>
                  <div className="text-2xl md:text-3xl font-bold mb-1">{stat.value}</div>
                  <div className="text-xs md:text-sm text-muted-foreground">{stat.label}</div>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Achievements by Category */}
          {Object.entries(achievementsByCategory).map(([category, categoryAchievements]) => (
            <Card key={category} className="p-4 md:p-6">
              <div className="flex items-center gap-2 mb-4 md:mb-6">
                <Award className="text-purple-600 md:w-6 md:h-6" size={20} />
                <h3 className="text-lg md:text-xl font-bold">{getCategoryName(category)}</h3>
                <Badge variant="secondary" className="ml-auto text-xs">
                  {categoryAchievements.filter(a => userData.achievements.includes(a.id)).length} / {categoryAchievements.length}
                </Badge>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
                {categoryAchievements.map((achievement, index) => {
                  const isUnlocked = userData.achievements.includes(achievement.id);
                  return (
                    <motion.div
                      key={achievement.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.02 }}
                      className={`p-3 md:p-4 rounded-lg border-2 text-center transition-all ${
                        isUnlocked
                          ? 'bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 border-purple-300 dark:border-purple-700 hover:shadow-md'
                          : 'bg-muted/50 border-border opacity-50'
                      }`}
                    >
                      <div className="text-3xl md:text-4xl mb-2">{achievement.icon}</div>
                      <div className="font-semibold text-xs md:text-sm mb-1">{achievement.name}</div>
                      <div className="text-xs text-muted-foreground line-clamp-2">{achievement.description}</div>
                      {isUnlocked && (
                        <Badge className="mt-2 bg-green-500 text-xs">Unlocked</Badge>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </Card>
          ))}

          {/* Weekly Activity */}
          <Card className="p-4 md:p-6">
            <div className="flex items-center gap-2 mb-4 md:mb-6">
              <Calendar className="text-blue-600 md:w-6 md:h-6" size={20} />
              <h3 className="text-lg md:text-xl font-bold">This Week's Activity</h3>
            </div>
            
            <div className="grid grid-cols-7 gap-1 md:gap-2">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => {
                const minutes = index === 6 ? Math.floor(todayTotalSeconds / 60) : 0;
                const goalMet = minutes >= Math.floor(dailyGoalSeconds / 60);
                
                return (
                  <div key={day} className="text-center">
                    <div className="text-xs text-muted-foreground mb-1 md:mb-2">{day}</div>
                    <div className={`h-16 md:h-24 rounded-lg flex items-end justify-center p-1 md:p-2 ${
                      minutes === 0 ? 'bg-muted' : goalMet ? 'bg-green-500' : 'bg-blue-300'
                    }`}>
                      {minutes > 0 && (
                        <div className="text-white font-bold text-xs md:text-sm">{minutes}m</div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Profile;