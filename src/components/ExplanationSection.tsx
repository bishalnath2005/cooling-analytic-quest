import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, LogOut } from 'lucide-react';
import { Button } from "@/components/ui/button";

interface ExplanationSectionProps {
  onLogout: () => void;
}

const ExplanationSection = ({ onLogout }: ExplanationSectionProps) => {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BookOpen className="h-6 w-6 text-primary" />
          Newton's Law of Cooling
        </CardTitle>
      </CardHeader>
      <CardContent className="prose prose-sm max-w-none">
        <p className="text-muted-foreground">
          Newton's Law of Cooling states that the rate of heat loss of a body is directly proportional to the difference in temperatures between the body and its surroundings.
        </p>
        
        <div className="mt-4">
          <h4 className="font-semibold text-lg">The Formula:</h4>
          <p className="font-mono bg-secondary p-2 rounded-md">
            T(t) = Ts + (T0 - Ts)e^(-kt)
          </p>
          <ul className="list-disc list-inside mt-2 space-y-1">
            <li>T(t) = Temperature at time t</li>
            <li>Ts = Surrounding temperature</li>
            <li>T0 = Initial temperature</li>
            <li>k = Cooling constant</li>
            <li>t = Time</li>
          </ul>
        </div>

        <div className="mt-4">
          <h4 className="font-semibold text-lg">Practical Applications:</h4>
          <ul className="list-disc list-inside space-y-1">
            <li>Cooling of hot beverages</li>
            <li>Industrial cooling processes</li>
            <li>Food safety and storage</li>
            <li>HVAC systems</li>
          </ul>
          <div className="mt-4 flex justify-end">
            <Button 
              variant="outline"
              onClick={onLogout}
              className="text-lg px-8"
            >
              <LogOut className="mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ExplanationSection;