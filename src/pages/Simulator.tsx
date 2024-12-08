import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut } from 'lucide-react';
import ExperimentSimulator from '@/components/ExperimentSimulator';
import TemperatureGraph from '@/components/TemperatureGraph';
import ExplanationSection from '@/components/ExplanationSection';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';

interface DataPoint {
  time: number;
  temperature: number;
}

const Simulator = () => {
  const navigate = useNavigate();
  const [data, setData] = useState<DataPoint[]>([]);

  const handleTemperatureUpdate = (temp: number, time: number) => {
    setData(prev => [...prev, { time, temperature: temp }]);
  };

  const handleLogout = () => {
    toast({
      title: "Logged out successfully",
      description: "Thank you for using our simulator!",
    });
    navigate('/');
  };

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">
          Newton's Law of Cooling Simulator
        </h1>
        <Button 
          variant="outline"
          onClick={handleLogout}
          className="text-lg px-8"
        >
          <LogOut className="mr-2" />
          Logout
        </Button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <ExperimentSimulator onTemperatureUpdate={handleTemperatureUpdate} />
        <TemperatureGraph data={data} />
      </div>
      
      <ExplanationSection />
    </div>
  );
};

export default Simulator;