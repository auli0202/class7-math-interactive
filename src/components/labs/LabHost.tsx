import React from 'react';
import { SqrtLab } from './SqrtLab';
import { ProfitRatioLab } from './ProfitRatioLab';
import { MeasurementLab } from './MeasurementLab';
import { AlgebraTilesLab } from './AlgebraTilesLab';
import { FormulaVisualLab } from './FormulaVisualLab';
import { FractionLab } from './FractionLab';
import { EquationBalanceLab } from './EquationBalanceLab';
import { ParallelLinesLab } from './ParallelLinesLab';
import { TriangleLab } from './TriangleLab';
import { CongruenceLab } from './CongruenceLab';
import { StatsLab } from './StatsLab';

export const LabHost: React.FC<{ labId: string }> = ({ labId }) => {
  switch (labId) {
    case 'sqrt-lab':
      return <SqrtLab />;
    case 'profit-ratio-lab':
      return <ProfitRatioLab />;
    case 'measurement-lab':
      return <MeasurementLab />;
    case 'algebra-tiles-lab':
      return <AlgebraTilesLab />;
    case 'formula-visual-lab':
      return <FormulaVisualLab />;
    case 'fraction-lab':
      return <FractionLab />;
    case 'equation-balance-lab':
      return <EquationBalanceLab />;
    case 'parallel-lines-lab':
      return <ParallelLinesLab />;
    case 'triangle-lab':
      return <TriangleLab />;
    case 'congruence-lab':
      return <CongruenceLab />;
    case 'stats-lab':
      return <StatsLab />;
    default:
      return <SqrtLab />;
  }
};
