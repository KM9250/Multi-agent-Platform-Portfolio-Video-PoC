import type {ReactNode} from 'react';
import {tokens} from '../design/tokens';

export const BoundaryPanel: React.FC<{title: string; subtitle?: string; children: ReactNode}> = ({title, subtitle, children}) => <div style={{border: `2px dashed ${tokens.privatePlaneAccent}`, background: `${tokens.privatePlaneAccent}08`, borderRadius: tokens.radius.lg, padding: '34px 42px 40px'}}>
  <div style={{fontSize: 20, letterSpacing: 3, fontWeight: 750, color: tokens.privatePlaneAccent}}>{title}</div>
  {subtitle ? <div style={{fontSize: 18, color: tokens.textSecondary, marginTop: 7}}>{subtitle}</div> : null}
  <div style={{marginTop: 28}}>{children}</div>
</div>;
