import {tokens} from '../design/tokens';

export const SceneTitle: React.FC<{eyebrow: string; title: string}> = ({eyebrow, title}) => <div>
  <div style={{fontSize: 19, letterSpacing: 3.2, color: tokens.accent, fontWeight: 700}}>{eyebrow.toUpperCase()}</div>
  <div style={{fontSize: tokens.fontSize.heading, fontWeight: 650, marginTop: 12, letterSpacing: -1.5}}>{title}</div>
</div>;
