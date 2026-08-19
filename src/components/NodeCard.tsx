import type {CSSProperties, ReactNode} from 'react';
import {tokens} from '../design/tokens';

type Props = {title: string; subtitle?: string; active?: boolean; privateWorker?: boolean; style?: CSSProperties; children?: ReactNode};

export const NodeCard: React.FC<Props> = ({title, subtitle, active = false, privateWorker = false, style, children}) => {
  const color = privateWorker ? tokens.privatePlaneAccent : tokens.accent;
  return <div style={{width: 300, minHeight: 116, padding: '24px 28px', boxSizing: 'border-box', borderRadius: tokens.radius.md, border: `2px solid ${active ? color : tokens.border}`, background: tokens.surface, boxShadow: active ? `0 0 0 5px ${color}18` : 'none', ...style}}>
    <div style={{fontSize: tokens.fontSize.body, fontWeight: 650, letterSpacing: -0.5}}>{title}</div>
    {subtitle ? <div style={{fontSize: tokens.fontSize.label, color: tokens.textSecondary, marginTop: 10, lineHeight: 1.35}}>{subtitle}</div> : null}
    {children}
  </div>;
};
