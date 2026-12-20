export type SignalOrbState = 'idle' | 'listening' | 'thinking' | 'speaking';

export interface SignalOrbProps {
  state?: SignalOrbState | string;
  level?: number;
  size?: number;
  color?: string;
  highlight?: string;
  speed?: number;
  intensity?: number;
  sensitivity?: number;
  followPointer?: boolean;
  paused?: boolean;
  onClick?: () => void;
  ariaLabel?: string;
  className?: string;
}

export default function SignalOrb(props: SignalOrbProps): JSX.Element;
