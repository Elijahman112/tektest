interface UserData {
  avatar: string;
  username: string;
  friendCode: string;
  friends: Friend[];
  totalFocusSeconds: number;
  achievements: string[];
  completedChallenges: string[];
  lastNotificationDate: string;
}

interface Friend {
  id: string;
  username: string;
  avatar: string;
  friendCode: string;
}

const AVATARS = [
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Luna',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Max',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Bella',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Charlie',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Milo',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Zoe',
];

const generateFriendCode = (): string => {
  return Math.random().toString(36).substring(2, 8).toUpperCase();
};

export const getAvatars = () => AVATARS;

export const getUserData = (): UserData => {
  const stored = localStorage.getItem('userData');
  if (stored) {
    return JSON.parse(stored);
  }
  
  const defaultData: UserData = {
    avatar: AVATARS[0],
    username: 'Focus Champion',
    friendCode: generateFriendCode(),
    friends: [],
    totalFocusSeconds: 0,
    achievements: [],
    completedChallenges: [],
    lastNotificationDate: ''
  };
  
  localStorage.setItem('userData', JSON.stringify(defaultData));
  return defaultData;
};

export const updateUserData = (data: Partial<UserData>) => {
  const current = getUserData();
  const updated = { ...current, ...data };
  localStorage.setItem('userData', JSON.stringify(updated));
  return updated;
};

export const addFriend = (friendCode: string): boolean => {
  // In a real app, this would call an API
  // For now, we'll simulate adding a friend
  const userData = getUserData();
  
  if (friendCode === userData.friendCode) {
    return false; // Can't add yourself
  }
  
  if (userData.friends.some(f => f.friendCode === friendCode)) {
    return false; // Already friends
  }
  
  // Simulate friend data
  const newFriend: Friend = {
    id: Date.now().toString(),
    username: `User_${friendCode}`,
    avatar: AVATARS[Math.floor(Math.random() * AVATARS.length)],
    friendCode: friendCode
  };
  
  updateUserData({
    friends: [...userData.friends, newFriend]
  });
  
  return true;
};

export const removeFriend = (friendId: string) => {
  const userData = getUserData();
  updateUserData({
    friends: userData.friends.filter(f => f.id !== friendId)
  });
};

export const unlockAchievement = (achievementId: string) => {
  const userData = getUserData();
  if (!userData.achievements.includes(achievementId)) {
    updateUserData({
      achievements: [...userData.achievements, achievementId]
    });
    return true;
  }
  return false;
};

export const completeChallenge = (challengeId: string) => {
  const userData = getUserData();
  if (!userData.completedChallenges.includes(challengeId)) {
    updateUserData({
      completedChallenges: [...userData.completedChallenges, challengeId]
    });
    return true;
  }
  return false;
};