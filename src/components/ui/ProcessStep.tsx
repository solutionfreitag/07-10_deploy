import React from 'react';
import { LucideIcon } from 'lucide-react';

interface ProcessStepProps {
  number: number;
  title: string;
  description: string;
  icon: LucideIcon;
}

const ProcessStep: React.FC<ProcessStepProps> = ({
  number,
  title,
  description,
  icon: Icon,
}) => {
  return (
    <div className="relative flex flex-col items-center text-center">
      <div className="bg-accent text-white w-10 h-10 rounded-full flex items-center justify-center mb-4 z-10">
        {number}
      </div>
      
      <div className="bg-white border-2 border-transparent hover:border-accent/20 rounded-lg p-6 w-full shadow-md hover:shadow-xl transition-all duration-300 group hover:bg-accent/5">
        <div className="flex justify-center mb-4">
          <Icon className="text-accent" size={32} />
        </div>
        
        <h3 className="text-xl font-bold mb-2 group-hover:text-accent transition-colors">{title}</h3>
        
        <p className="text-secondary">{description}</p>
      </div>
    </div>
  );
};

export default ProcessStep;