import type { ReactNode } from 'react';

export interface BellToggleProps {
  offLabel?: string;
  onLabel?: string;
  icon?: ReactNode;
  label?: string;
  compact?: boolean;
  id?: string;
  testId?: string;
  ariaExpanded?: boolean;
  color?: string;
  background?: string;
  onColor?: string;
  onBackground?: string;
  size?: 'sm' | 'md' | 'lg';
  radius?: number;
  ringAmplitude?: number;
  ringPasses?: number;
  ringDecay?: number;
  ringDuration?: number;
  ringPivot?: number;
  crossfadeMs?: number;
  revealBounce?: number;
  count?: number;
  badge?: boolean;
  showBadgeWhenOff?: boolean;
  badgeColor?: string;
  badgeTextColor?: string;
  waves?: boolean;
  clapper?: boolean;
  pressed?: boolean;
  defaultPressed?: boolean;
  onChange?: (pressed: boolean, event?: React.MouseEvent<HTMLButtonElement>) => void;
  disabled?: boolean;
  className?: string;
}

export default function BellToggle(props: BellToggleProps): JSX.Element;
