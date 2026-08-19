import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion'; import {baseScene, tokens} from '../design/tokens';
export const ClosingScene: React.FC=()=>{const f=useCurrentFrame();const p=(a:number,b:number)=>interpolate(f,[a,b],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});return <AbsoluteFill style={{...baseScene,justifyContent:'center',alignItems:'center',textAlign:'center',opacity:interpolate(f,[0,15,105,119],[0,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}}>
 <div style={{fontSize:tokens.fontSize.display,fontWeight:700,letterSpacing:-3}}>Multi-agent-Platform</div>
 <div style={{display:'flex',gap:24,marginTop:48}}>{['Structured cooperation','Private execution','Controlled interaction'].map((x,i)=><div key={x} style={{fontSize:25,color:i===1?tokens.privatePlaneAccent:tokens.textSecondary,borderTop:`2px solid ${i===1?tokens.privatePlaneAccent:tokens.border}`,padding:'20px 28px',opacity:p(25+i*12,48+i*12)}}>{x}</div>)}</div>
</AbsoluteFill>;};
