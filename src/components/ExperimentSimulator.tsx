import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Thermometer, Play, Pause, RefreshCw } from "lucide-react";

interface SimulatorProps {
  onTemperatureUpdate: (temp: number, time: number) => void;
}

const ExperimentSimulator = ({ onTemperatureUpdate }: SimulatorProps) => {
  const [isRunning, setIsRunning] = useState(false);
  const [initialTemp, setInitialTemp] = useState(90);
  const [roomTemp, setRoomTemp] = useState(20);
  const [currentTemp, setCurrentTemp] = useState(initialTemp);
  const [time, setTime] = useState(0);
  const coolingConstant = -0.1;

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isRunning) {
      interval = setInterval(() => {
        const deltaT = currentTemp - roomTemp;
        const newTemp = roomTemp + deltaT * Math.exp(coolingConstant * time);
        
        setCurrentTemp(newTemp);
        setTime(prev => prev + 1);
        onTemperatureUpdate(newTemp, time);
        
        console.log('Temperature updated:', newTemp);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isRunning, time, currentTemp, roomTemp, onTemperatureUpdate]);

  const handleStart = () => {
    setIsRunning(true);
    console.log('Experiment started');
  };

  const handlePause = () => {
    setIsRunning(false);
    console.log('Experiment paused');
  };

  const handleReset = () => {
    setIsRunning(false);
    setCurrentTemp(initialTemp);
    setTime(0);
    console.log('Experiment reset');
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Thermometer className="h-6 w-6 text-primary" />
          Experiment Controls
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="initialTemp">Initial Temperature (°C)</Label>
            <Input
              id="initialTemp"
              type="number"
              value={initialTemp}
              onChange={(e) => setInitialTemp(Number(e.target.value))}
              disabled={isRunning}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="roomTemp">Room Temperature (°C)</Label>
            <Input
              id="roomTemp"
              type="number"
              value={roomTemp}
              onChange={(e) => setRoomTemp(Number(e.target.value))}
              disabled={isRunning}
            />
          </div>
        </div>
        
        <div className="flex justify-between items-center">
          <div className="text-2xl font-bold">
            {currentTemp.toFixed(1)}°C
          </div>
          <div className="space-x-2">
            {!isRunning ? (
              <Button onClick={handleStart} className="gap-2">
                <Play className="h-4 w-4" />
                Start
              </Button>
            ) : (
              <Button onClick={handlePause} variant="secondary" className="gap-2">
                <Pause className="h-4 w-4" />
                Pause
              </Button>
            )}
            <Button onClick={handleReset} variant="outline" className="gap-2">
              <RefreshCw className="h-4 w-4" />
              Reset
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ExperimentSimulator;