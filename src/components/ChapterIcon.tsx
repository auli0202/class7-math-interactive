import React from 'react';
import {
  Binary,
  Scale,
  Ruler,
  Variable,
  Sigma,
  Divide,
  GitCommitHorizontal,
  Triangle,
  Shapes,
  BarChart3,
  BookOpen,
} from 'lucide-react';

export const ChapterIcon: React.FC<{ name: string; className?: string }> = ({ name, className = 'h-5 w-5' }) => {
  switch (name) {
    case 'Binary':
      return <Binary className={className} />;
    case 'Scale':
      return <Scale className={className} />;
    case 'Ruler':
      return <Ruler className={className} />;
    case 'Variable':
      return <Variable className={className} />;
    case 'Sigma':
      return <Sigma className={className} />;
    case 'Divide':
      return <Divide className={className} />;
    case 'GitCommitHorizontal':
      return <GitCommitHorizontal className={className} />;
    case 'Triangle':
      return <Triangle className={className} />;
    case 'Shapes':
      return <Shapes className={className} />;
    case 'BarChart3':
      return <BarChart3 className={className} />;
    default:
      return <BookOpen className={className} />;
  }
};
