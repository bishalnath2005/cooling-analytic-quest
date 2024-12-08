import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';

const Welcome = () => {
  const navigate = useNavigate();

  const handleStart = () => {
    navigate('/simulator');
    toast({
      title: "Welcome to Newton's Law of Cooling Simulator",
      description: "Let's start exploring temperature changes!",
    });
  };

  const handleLogout = () => {
    // In a real app, you would handle logout logic here
    toast({
      title: "Logged out successfully",
      description: "Thank you for using our simulator!",
    });
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-blue-50 to-white p-4">
      <div className="text-center space-y-8 max-w-2xl">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Welcome to Newton's Law of Cooling Simulator
        </h1>
        
        <p className="text-lg text-gray-600 mb-8">
          Explore the fascinating world of thermal physics through interactive experiments and real-time data visualization.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg"
            onClick={handleStart}
            className="text-lg px-8"
          >
            Start Simulation
          </Button>
          
          <Button 
            variant="outline"
            size="lg"
            onClick={handleLogout}
            className="text-lg px-8"
          >
            Logout
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Welcome;