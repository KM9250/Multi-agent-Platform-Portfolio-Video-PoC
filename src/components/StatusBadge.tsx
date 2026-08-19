import {tokens} from '../design/tokens';

export const StatusBadge: React.FC<{status: 'RESPOND' | 'IGNORE' | 'VERIFIED'; opacity?: number}> = ({status, opacity = 1}) => {
  const positive = status !== 'IGNORE';
  const color = status === 'VERIFIED' ? tokens.privatePlaneAccent : positive ? tokens.accent : tokens.textSecondary;
  return <div style={{display: 'inline-flex', padding: '7px 12px', borderRadius: 999, border: `1px solid ${color}`, color, fontSize: 16, letterSpacing: 1.5, fontWeight: 750, opacity}}>{status}</div>;
};
