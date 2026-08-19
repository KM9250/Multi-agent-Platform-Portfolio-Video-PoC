import {tokens} from '../design/tokens';

type Props = {progress?: number; direction?: 'right' | 'down' | 'left'; label?: string; color?: string; length?: number};

export const FlowArrow: React.FC<Props> = ({progress = 1, direction = 'right', label, color = tokens.accent, length = 170}) => {
  const horizontal = direction !== 'down';
  const reverse = direction === 'left';
  return <div style={{display: 'flex', flexDirection: horizontal ? (reverse ? 'row-reverse' : 'row') : 'column', alignItems: 'center', justifyContent: 'center', gap: 10, opacity: progress}}>
    {label ? <div style={{fontSize: 19, color: tokens.textSecondary, whiteSpace: 'nowrap'}}>{label}</div> : null}
    <div style={{position: 'relative', width: horizontal ? length : 2, height: horizontal ? 2 : length, background: tokens.border, overflow: 'visible'}}>
      <div style={{position: 'absolute', inset: 0, width: horizontal ? `${progress * 100}%` : 2, height: horizontal ? 2 : `${progress * 100}%`, background: color}} />
      <div style={{position: 'absolute', right: horizontal && !reverse ? -2 : undefined, left: horizontal && reverse ? -2 : horizontal ? undefined : -7, bottom: horizontal ? -7 : -2, width: 14, height: 14, borderRight: `3px solid ${color}`, borderBottom: `3px solid ${color}`, transform: horizontal ? (reverse ? 'rotate(135deg)' : 'rotate(-45deg)') : 'rotate(45deg)', opacity: progress > .92 ? 1 : 0}} />
    </div>
  </div>;
};
