import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {baseScene, tokens} from '../design/tokens';

export const TitleScene: React.FC = () => {const frame = useCurrentFrame(); const {fps} = useVideoConfig(); const enter = spring({frame, fps, config: {damping: 18}}); const opacity = interpolate(frame, [0, 18, 104, 119], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}); return <AbsoluteFill style={{...baseScene, justifyContent: 'center', opacity}}>
  <div style={{width: 100, height: 4, background: tokens.accent, marginBottom: 34, transform: `scaleX(${enter})`, transformOrigin: 'left'}} />
  <div style={{fontSize: tokens.fontSize.display, fontWeight: 700, letterSpacing: -3, transform: `translateY(${(1-enter)*24}px)`}}>Multi-agent-Platform</div>
  <div style={{fontSize: 36, lineHeight: 1.45, color: tokens.textSecondary, marginTop: 28}}>Structured cooperation between<br/><span style={{color: tokens.textPrimary}}>Persona Agents</span> and <span style={{color: tokens.privatePlaneAccent}}>private task workers</span></div>
</AbsoluteFill>;};
