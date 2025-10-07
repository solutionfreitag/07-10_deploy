import React from 'react';
import { LucideIcon } from 'lucide-react';
import Button from './Button';

interface CardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  linkText?: string;
  linkTo?: string;
}

const Card: React.FC<CardProps> = ({
  title,
  description,
  icon: Icon,
  linkText = 'Mehr erfahren',
  linkTo = '/kontakt',
}) => {
  return (
    <div className="card group hover:border-l-4 hover:border-l-accent">
      <div className="bg-accent/10 p-3 rounded-full w-14 h-14 flex items-center justify-center mb-4">
        <Icon className="text-accent" size={28} />
      </div>
      
      <h3 className="text-xl font-bold mb-3 group-hover:text-accent transition-colors">{title}</h3>
      
      <p className="text-secondary mb-5">{description}</p>
      
      <Button to={linkTo} variant="secondary" className="text-sm px-4 py-2">
        {linkText}
      </Button>
    </div>
  );
};

export default Card;