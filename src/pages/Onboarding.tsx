import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { Smartphone, Target, Trophy, Zap } from 'lucide-react';
import { useTimer } from '@/contexts/TimerContext';

const Onboarding = () => {
  const navigate = useNavigate();
  const { completeOnboarding } = useTimer();
  const [step, setStep] = useState(1);
  const [goalMinutes, setGoalMinutes] = useState(60);

  const handleGetStarted = () => {
    setStep(2);
  };

  const handleSetGoal = () => {
    completeOnboarding(goalMinutes);
    navigate('/');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-600 via-blue-600 to-green-500 p-6">
      {step === 1 ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-2xl w-full"
        >
          <Card className="p-12 text-center bg-white/95 backdrop-blur-sm shadow-2xl">
            <motion.div
              initial={{ y: -20 }}
              animate={{ y: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-8"
            >
              <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full mb-6 shadow-xl">
                <Smartphone className="text-white" size={48} />
              </div>
              <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                PhoneFree
              </h1>
              <p className="text-2xl text-gray-700 font-semibold mb-2">
                Put Your Phone in Its Place
              </p>
              <p className="text-lg text-gray-600">
                Take control of your time and live more intentionally
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10"
            >
              <div className="p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl">
                <Target className="text-purple-600 mx-auto mb-3" size={32} />
                <h3 className="font-semibold text-gray-800 mb-2">Set Goals</h3>
                <p className="text-sm text-gray-600">
                  Define daily focus time targets
                </p>
              </div>
              <div className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl">
                <Zap className="text-blue-600 mx-auto mb-3" size={32} />
                <h3 className="font-semibold text-gray-800 mb-2">Earn XP</h3>
                <p className="text-sm text-gray-600">
                  Level up as you stay focused
                </p>
              </div>
              <div className="p-6 bg-gradient-to-br from-green-50 to-green-100 rounded-xl">
                <Trophy className="text-green-600 mx-auto mb-3" size={32} />
                <h3 className="font-semibold text-gray-800 mb-2">Compete</h3>
                <p className="text-sm text-gray-600">
                  Challenge friends and climb leaderboards
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <Button
                onClick={handleGetStarted}
                size="lg"
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-12 py-6 text-xl rounded-full shadow-xl"
              >
                Get Started
              </Button>
            </motion.div>
          </Card>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="max-w-2xl w-full"
        >
          <Card className="p-12 bg-white/95 backdrop-blur-sm shadow-2xl">
            <div className="text-center mb-8">
              <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Set Your Daily Goal
              </h2>
              <p className="text-lg text-gray-600">
                How much phone-free time do you want to achieve each day?
              </p>
            </div>

            <div className="mb-12">
              <div className="text-center mb-8">
                <div className="text-7xl font-bold text-purple-600 mb-2">
                  {goalMinutes}
                </div>
                <div className="text-2xl text-gray-600">minutes per day</div>
              </div>

              <Slider
                value={[goalMinutes]}
                onValueChange={(value) => setGoalMinutes(value[0])}
                min={15}
                max={180}
                step={15}
                className="mb-6"
              />

              <div className="flex justify-between text-sm text-gray-500">
                <span>15 min</span>
                <span>180 min</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 mb-8">
              {[30, 60, 90].map((minutes) => (
                <Button
                  key={minutes}
                  variant={goalMinutes === minutes ? "default" : "outline"}
                  onClick={() => setGoalMinutes(minutes)}
                  className={goalMinutes === minutes ? "bg-purple-600 hover:bg-purple-700" : ""}
                >
                  {minutes} min
                </Button>
              ))}
            </div>

            <div className="flex gap-4">
              <Button
                variant="outline"
                onClick={() => setStep(1)}
                className="flex-1"
              >
                Back
              </Button>
              <Button
                onClick={handleSetGoal}
                className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white"
              >
                Start My Journey
              </Button>
            </div>
          </Card>
        </motion.div>
      )}
    </div>
  );
};

export default Onboarding;