export const requestNotificationPermission = async (): Promise<boolean> => {
  if (!('Notification' in window)) {
    console.log('This browser does not support notifications');
    return false;
  }

  if (Notification.permission === 'granted') {
    return true;
  }

  if (Notification.permission !== 'denied') {
    const permission = await Notification.requestPermission();
    return permission === 'granted';
  }

  return false;
};

export const sendNotification = (title: string, body: string, icon?: string) => {
  if (Notification.permission === 'granted') {
    new Notification(title, {
      body,
      icon: icon || '/favicon.ico',
      badge: '/favicon.ico',
      tag: 'phonefree-reminder'
    });
  }
};

export const scheduleReminder = (goalMinutes: number, completedMinutes: number) => {
  const remaining = goalMinutes - completedMinutes;
  
  if (remaining > 0 && remaining <= 30) {
    sendNotification(
      '⏰ PhoneFree Reminder',
      `You're ${remaining} minutes away from your daily goal! Keep going! 💪`
    );
  }
};

export const sendDailyReminder = () => {
  const now = new Date();
  const hour = now.getHours();
  
  // Send reminder in the evening if goal not met
  if (hour >= 18 && hour <= 21) {
    sendNotification(
      '🎯 Daily Goal Reminder',
      "Don't forget to work on your focus goal today! Every minute counts."
    );
  }
};

// Check if we should send a daily reminder
export const checkDailyReminder = (lastNotificationDate: string, hasMetGoal: boolean) => {
  const today = new Date().toDateString();
  
  if (lastNotificationDate !== today && !hasMetGoal) {
    sendDailyReminder();
    return today;
  }
  
  return lastNotificationDate;
};