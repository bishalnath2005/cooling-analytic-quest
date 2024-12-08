import React, { useState } from 'react';
import ExperimentSimulator from '@/components/ExperimentSimulator';
import TemperatureGraph from '@/components/TemperatureGraph';
import ExplanationSection from '@/components/ExplanationSection';

interface DataPoint {
  time: number;
  temperature: number;
}

const Index = () => {
  const [data, setData] = useState<DataPoint[]>([]);

  const handleTemperatureUpdate = (temp: number, time: number) => {
    setData(prev => [...prev, { time, temperature: temp }]);
  };

  return (
    <div className="container mx-auto py-8 px-4">
      <h1 className="text-4xl font-bold mb-8 text-center">
        Newton's Law of Cooling Simulator
      </h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <ExperimentSimulator onTemperatureUpdate={handleTemperatureUpdate} />
        <TemperatureGraph data={data} />
      </div>
      
      <ExplanationSection />
    </div>
  );
};

export default Index;