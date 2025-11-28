import { SidebarTrigger } from '@/components/ui/sidebar';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { useTheme } from '@/contexts/ThemeContext';
import { useTimer } from '@/contexts/TimerContext';
import { Moon, Sun, Target, Bell, Trash2, Info } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useState, useEffect } from 'react';
import { requestNotificationPermission } from '@/services/notificationService';

const Settings = () => {
  const { theme, toggleTheme } = useTheme();
  const { dailyGoalSeconds, setDailyGoal } = useTimer();
  const { toast } = useToast();
  const [goalMinutes, setGoalMinutes] = useState(Math.floor(dailyGoalSeconds / 60));
  const [notifications, setNotifications] = useState(false);

  useEffect(() => {
    setNotifications(Notification.permission === 'granted');
  }, []);

  const handleSaveGoal = () => {
    setDailyGoal(goalMinutes);
  };

  const handleToggleNotifications = async (checked: boolean) => {
    if (checked) {
      const granted = await requestNotificationPermission();
      setNotifications(granted);
      if (granted) {
        toast({
          title: "Notifications Enabled! 🔔",
          description: "You'll receive reminders to help you reach your goals",
        });
      } else {
        toast({
          title: "Permission Denied",
          description: "Please enable notifications in your browser settings",
          variant: "destructive"
        });
      }
    } else {
      setNotifications(false);
    }
  };

  const handleResetData = () => {
    if (confirm('Are you sure you want to reset all your data? This cannot be undone.')) {
      localStorage.clear();
      toast({
        title: "Data Reset",
        description: "All your data has been cleared. Refreshing...",
        variant: "destructive"
      });
      setTimeout(() => window.location.href = '/', 1000);
    }
  };

  return (
    <div className="flex flex-col h-screen w-full">
      <header className="flex items-center sticky top-0 z-10 gap-4 border-b bg-background/80 backdrop-blur-sm px-4 md:px-6 py-4 shadow-sm">
        <SidebarTrigger />
        <div>
          <h1 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            Settings
          </h1>
          <p className="text-xs md:text-sm text-muted-foreground">Customize your experience</p>
        </div>
      </header>
      
      <main className="flex-1 overflow-auto p-4 md:p-6">
        <div className="max-w-2xl mx-auto space-y-4 md:space-y-6">
          {/* Appearance */}
          <Card className="p-4 md:p-6">
            <div className="flex items-center gap-3 mb-4 md:mb-6">
              {theme === 'dark' ? (
                <Moon className="text-purple-600 md:w-6 md:h-6" size={20} />
              ) : (
                <Sun className="text-purple-600 md:w-6 md:h-6" size={20} />
              )}
              <div>
                <h3 className="text-base md:text-lg font-semibold">Appearance</h3>
                <p className="text-xs md:text-sm text-muted-foreground">Customize how PhoneFree looks</p>
              </div>
            </div>

            <div className="flex items-center justify-between p-3 md:p-4 bg-muted/50 rounded-lg">
              <div className="flex items-center gap-3">
                {theme === 'dark' ? <Moon size={18} className="md:w-5 md:h-5" /> : <Sun size={18} className="md:w-5 md:h-5" />}
                <div>
                  <Label htmlFor="theme-toggle" className="font-medium text-sm md:text-base">
                    {theme === 'dark' ? 'Dark Mode' : 'Light Mode'}
                  </Label>
                  <p className="text-xs md:text-sm text-muted-foreground">
                    {theme === 'dark' ? 'Easy on the eyes' : 'Bright and clear'}
                  </p>
                </div>
              </div>
              <Switch
                id="theme-toggle"
                checked={theme === 'dark'}
                onCheckedChange={toggleTheme}
              />
            </div>
          </Card>

          {/* Daily Goal */}
          <Card className="p-4 md:p-6">
            <div className="flex items-center gap-3 mb-4 md:mb-6">
              <Target className="text-blue-600 md:w-6 md:h-6" size={20} />
              <div>
                <h3 className="text-base md:text-lg font-semibold">Daily Goal</h3>
                <p className="text-xs md:text-sm text-muted-foreground">Set your target focus time</p>
              </div>
            </div>

            <div className="space-y-4 md:space-y-6">
              <div>
                <div className="text-center mb-4">
                  <div className="text-4xl md:text-5xl font-bold text-purple-600 mb-1">
                    {goalMinutes}
                  </div>
                  <div className="text-base md:text-lg text-muted-foreground">minutes per day</div>
                </div>

                <Slider
                  value={[goalMinutes]}
                  onValueChange={(value) => setGoalMinutes(value[0])}
                  min={15}
                  max={180}
                  step={15}
                  className="mb-4"
                />

                <div className="flex justify-between text-xs md:text-sm text-muted-foreground mb-4">
                  <span>15 min</span>
                  <span>180 min</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 md:gap-3 mb-4">
                {[30, 60, 90].map((minutes) => (
                  <Button
                    key={minutes}
                    variant={goalMinutes === minutes ? "default" : "outline"}
                    onClick={() => setGoalMinutes(minutes)}
                    size="sm"
                    className="text-xs md:text-sm"
                  >
                    {minutes} min
                  </Button>
                ))}
              </div>

              <Button 
                onClick={handleSaveGoal}
                className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
              >
                Save Goal
              </Button>
            </div>
          </Card>

          {/* Notifications */}
          <Card className="p-4 md:p-6">
            <div className="flex items-center gap-3 mb-4 md:mb-6">
              <Bell className="text-green-600 md:w-6 md:h-6" size={20} />
              <div>
                <h3 className="text-base md:text-lg font-semibold">Notifications</h3>
                <p className="text-xs md:text-sm text-muted-foreground">Manage your alerts</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 md:p-4 bg-muted/50 rounded-lg">
                <div>
                  <Label htmlFor="notifications" className="font-medium text-sm md:text-base">
                    Enable Notifications
                  </Label>
                  <p className="text-xs md:text-sm text-muted-foreground">
                    Get reminders and achievements
                  </p>
                </div>
                <Switch
                  id="notifications"
                  checked={notifications}
                  onCheckedChange={handleToggleNotifications}
                />
              </div>
            </div>
          </Card>

          {/* About */}
          <Card className="p-4 md:p-6">
            <div className="flex items-center gap-3 mb-4">
              <Info className="text-gray-600 md:w-6 md:h-6" size={20} />
              <div>
                <h3 className="text-base md:text-lg font-semibold">About</h3>
                <p className="text-xs md:text-sm text-muted-foreground">App information</p>
              </div>
            </div>

            <div className="space-y-2 text-xs md:text-sm text-muted-foreground">
              <p>PhoneFree v1.0.0</p>
              <p>Built to help you live more intentionally</p>
            </div>
          </Card>

          {/* Danger Zone */}
          <Card className="p-4 md:p-6 border-red-200 dark:border-red-900">
            <div className="flex items-center gap-3 mb-4">
              <Trash2 className="text-red-600 md:w-6 md:h-6" size={20} />
              <div>
                <h3 className="text-base md:text-lg font-semibold text-red-600">Danger Zone</h3>
                <p className="text-xs md:text-sm text-muted-foreground">Irreversible actions</p>
              </div>
            </div>

            <Button 
              variant="destructive"
              onClick={handleResetData}
              className="w-full"
            >
              <Trash2 className="mr-2" size={16} />
              Reset All Data
            </Button>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Settings;