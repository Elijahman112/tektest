import { SidebarTrigger } from '@/components/ui/sidebar';
import { Card } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from '@/components/ui/dialog';
import { motion } from 'framer-motion';
import { Trophy, Medal, Crown, TrendingUp, Users, UserPlus, Copy, Trash2 } from 'lucide-react';
import { useTimer } from '@/contexts/TimerContext';
import { useState, useEffect } from 'react';
import { getUserData, addFriend, removeFriend } from '@/services/userService';
import { useToast } from '@/hooks/use-toast';

interface LeaderboardUser {
  id: string;
  name: string;
  avatar: string;
  focusTime: number;
  streak: number;
  level: number;
  xp: number;
  rank: number;
}

const Competition = () => {
  const { toast } = useToast();
  const { streak, level, xp, todayTotalSeconds } = useTimer();
  const [userData, setUserData] = useState(getUserData());
  const [friendCode, setFriendCode] = useState('');
  const [isAddFriendOpen, setIsAddFriendOpen] = useState(false);

  useEffect(() => {
    setUserData(getUserData());
  }, []);

  const totalFocusMinutes = Math.floor((userData.totalFocusSeconds + todayTotalSeconds) / 60);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(userData.friendCode);
    toast({
      title: "Friend Code Copied! 📋",
      description: "Share this code with your friends!",
    });
  };

  const handleAddFriend = () => {
    if (!friendCode.trim()) {
      toast({
        title: "Error",
        description: "Please enter a friend code",
        variant: "destructive"
      });
      return;
    }

    const success = addFriend(friendCode.toUpperCase());
    if (success) {
      toast({
        title: "Friend Added! 🎉",
        description: "You can now compete with your friend!",
      });
      setUserData(getUserData());
      setFriendCode('');
      setIsAddFriendOpen(false);
    } else {
      toast({
        title: "Error",
        description: "Invalid friend code or already friends",
        variant: "destructive"
      });
    }
  };

  const handleRemoveFriend = (friendId: string) => {
    removeFriend(friendId);
    setUserData(getUserData());
    toast({
      title: "Friend Removed",
      description: "Friend has been removed from your list",
    });
  };

  const globalLeaderboard: LeaderboardUser[] = [
    { id: '1', name: 'Sarah Chen', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah', focusTime: 2840, streak: 45, level: 12, xp: 5420, rank: 1 },
    { id: '2', name: 'Alex Kumar', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex', focusTime: 2650, streak: 38, level: 11, xp: 4890, rank: 2 },
    { id: '3', name: 'Emma Wilson', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma', focusTime: 2420, streak: 42, level: 10, xp: 4320, rank: 3 },
    { id: 'you', name: 'You', avatar: userData.avatar, focusTime: totalFocusMinutes, streak: streak, level: level, xp: xp, rank: 4 },
    { id: '5', name: 'James Park', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=James', focusTime: 1720, streak: 21, level: 8, xp: 3210, rank: 5 },
  ].sort((a, b) => b.focusTime - a.focusTime).map((user, index) => ({ ...user, rank: index + 1 }));

  const friendsLeaderboard: LeaderboardUser[] = [
    { id: 'you', name: 'You', avatar: userData.avatar, focusTime: totalFocusMinutes, streak: streak, level: level, xp: xp, rank: 1 },
    ...userData.friends.map((friend, index) => ({
      id: friend.id,
      name: friend.username,
      avatar: friend.avatar,
      focusTime: Math.floor(Math.random() * 1000) + 500,
      streak: Math.floor(Math.random() * 20) + 1,
      level: Math.floor(Math.random() * 10) + 1,
      xp: Math.floor(Math.random() * 3000) + 500,
      rank: index + 2
    }))
  ].sort((a, b) => b.focusTime - a.focusTime).map((user, index) => ({ ...user, rank: index + 1 }));

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1: return <Crown className="text-yellow-500" size={24} />;
      case 2: return <Medal className="text-gray-400" size={24} />;
      case 3: return <Medal className="text-amber-600" size={24} />;
      default: return <span className="text-gray-600 dark:text-gray-400 font-bold text-lg">#{rank}</span>;
    }
  };

  const getRankBg = (rank: number, isYou: boolean) => {
    if (isYou) return 'bg-gradient-to-r from-purple-100 to-blue-100 dark:from-purple-900/30 dark:to-blue-900/30 border-2 border-purple-400';
    switch (rank) {
      case 1: return 'bg-gradient-to-r from-yellow-50 to-amber-50 dark:from-yellow-900/20 dark:to-amber-900/20 border-2 border-yellow-400';
      case 2: return 'bg-gradient-to-r from-gray-50 to-slate-50 dark:from-gray-800 dark:to-slate-800 border-2 border-gray-400';
      case 3: return 'bg-gradient-to-r from-orange-50 to-amber-50 dark:from-orange-900/20 dark:to-amber-900/20 border-2 border-amber-600';
      default: return 'bg-card border border-border';
    }
  };

  const LeaderboardList = ({ users }: { users: LeaderboardUser[] }) => (
    <div className="space-y-3">
      {users.map((user, index) => (
        <motion.div
          key={user.id}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <Card className={`p-4 ${getRankBg(user.rank, user.name === 'You')} transition-all hover:shadow-md`}>
            <div className="flex items-center gap-3 md:gap-4">
              <div className="flex items-center justify-center w-10 md:w-12">
                {getRankIcon(user.rank)}
              </div>

              <Avatar className="h-10 w-10 md:h-12 md:w-12 border-2 border-white dark:border-gray-700 shadow-md">
                <AvatarImage src={user.avatar} />
                <AvatarFallback>{user.name[0]}</AvatarFallback>
              </Avatar>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-sm md:text-lg truncate">{user.name}</h3>
                  {user.name === 'You' && (
                    <Badge className="bg-purple-500 text-xs">You</Badge>
                  )}
                </div>
                <div className="flex items-center gap-2 md:gap-4 text-xs md:text-sm text-muted-foreground">
                  <span>Level {user.level}</span>
                  <span>•</span>
                  <span>{user.streak} day streak</span>
                </div>
              </div>

              <div className="text-right">
                <div className="text-lg md:text-2xl font-bold text-purple-600">
                  {Math.floor(user.focusTime / 60)}h {user.focusTime % 60}m
                </div>
                <div className="text-xs md:text-sm text-muted-foreground">
                  {user.xp} XP
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      ))}
    </div>
  );

  const yourRank = globalLeaderboard.find(u => u.name === 'You')?.rank || 0;

  return (
    <div className="flex flex-col h-screen w-full">
      <header className="flex items-center sticky top-0 z-10 gap-4 border-b bg-background/80 backdrop-blur-sm px-4 md:px-6 py-4 shadow-sm">
        <SidebarTrigger />
        <div className="flex-1">
          <h1 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            Competition
          </h1>
          <p className="text-xs md:text-sm text-muted-foreground">See how you rank against others</p>
        </div>
      </header>
      
      <main className="flex-1 overflow-auto p-4 md:p-6">
        <div className="max-w-4xl mx-auto">
          <Tabs defaultValue="global" className="space-y-4 md:space-y-6">
            <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto">
              <TabsTrigger value="global" className="flex items-center gap-2 text-xs md:text-sm">
                <Trophy size={16} className="md:w-5 md:h-5" />
                Global
              </TabsTrigger>
              <TabsTrigger value="friends" className="flex items-center gap-2 text-xs md:text-sm">
                <Users size={16} className="md:w-5 md:h-5" />
                Friends ({userData.friends.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="global" className="space-y-4">
              <Card className="p-4 md:p-6 bg-gradient-to-r from-purple-500 to-blue-500 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-base md:text-lg font-semibold mb-1">Your Global Rank</h3>
                    <p className="text-purple-100 text-xs md:text-sm">This week's leaderboard</p>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl md:text-4xl font-bold">#{yourRank}</div>
                  </div>
                </div>
              </Card>

              <LeaderboardList users={globalLeaderboard} />
            </TabsContent>

            <TabsContent value="friends" className="space-y-4">
              <Card className="p-4 md:p-6 bg-gradient-to-r from-green-500 to-emerald-500 text-white">
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-base md:text-lg font-semibold mb-1">Your Friend Code</h3>
                    <p className="text-green-100 text-xs md:text-sm mb-2">Share with friends to compete</p>
                    <div className="flex items-center gap-2">
                      <code className="bg-white/20 px-3 py-1.5 rounded text-lg font-mono">
                        {userData.friendCode}
                      </code>
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={handleCopyCode}
                        className="shrink-0"
                      >
                        <Copy size={16} />
                      </Button>
                    </div>
                  </div>
                  <Dialog open={isAddFriendOpen} onOpenChange={setIsAddFriendOpen}>
                    <DialogTrigger asChild>
                      <Button variant="secondary" size="sm" className="shrink-0">
                        <UserPlus className="mr-2" size={16} />
                        Add Friend
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Add a Friend</DialogTitle>
                        <DialogDescription>
                          Enter your friend's code to start competing together
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <Input
                          placeholder="Enter friend code"
                          value={friendCode}
                          onChange={(e) => setFriendCode(e.target.value.toUpperCase())}
                          className="uppercase"
                          maxLength={6}
                        />
                        <Button onClick={handleAddFriend} className="w-full">
                          Add Friend
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </Card>

              {userData.friends.length === 0 ? (
                <Card className="p-8 md:p-12 text-center">
                  <Users className="h-12 w-12 md:h-16 md:w-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg md:text-xl font-semibold mb-2">No Friends Yet</h3>
                  <p className="text-sm md:text-base text-muted-foreground mb-4">
                    Share your friend code or add friends to start competing!
                  </p>
                  <Button onClick={() => setIsAddFriendOpen(true)}>
                    <UserPlus className="mr-2" size={16} />
                    Add Your First Friend
                  </Button>
                </Card>
              ) : (
                <>
                  <LeaderboardList users={friendsLeaderboard} />
                  
                  <Card className="p-4 md:p-6">
                    <h3 className="font-semibold mb-4">Manage Friends</h3>
                    <div className="space-y-2">
                      {userData.friends.map(friend => (
                        <div key={friend.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                          <div className="flex items-center gap-3">
                            <Avatar className="h-10 w-10">
                              <AvatarImage src={friend.avatar} />
                              <AvatarFallback>{friend.username[0]}</AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="font-medium text-sm">{friend.username}</div>
                              <div className="text-xs text-muted-foreground">{friend.friendCode}</div>
                            </div>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleRemoveFriend(friend.id)}
                          >
                            <Trash2 size={16} className="text-red-500" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </Card>
                </>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
};

export default Competition;