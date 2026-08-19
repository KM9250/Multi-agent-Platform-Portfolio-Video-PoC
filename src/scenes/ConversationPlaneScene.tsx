import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {FlowArrow} from '../components/FlowArrow'; import {NodeCard} from '../components/NodeCard'; import {SceneTitle} from '../components/SceneTitle'; import {StatusBadge} from '../components/StatusBadge'; import {baseScene, tokens} from '../design/tokens';

export const ConversationPlaneScene: React.FC = () => {const f=useCurrentFrame(); const p=(a:number,b:number)=>interpolate(f,[a,b],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}); return <AbsoluteFill style={baseScene}>
  <SceneTitle eyebrow="Conversation plane" title="A request reaches the Persona Agents" />
  <div style={{display:'flex',alignItems:'center',justifyContent:'center',gap:42,flex:1,marginTop:35}}>
    <div style={{opacity:p(8,25),transform:`translateX(${(1-p(8,25))*-25}px)`}}><NodeCard title="User Request" subtitle="Room conversation input" active /></div>
    <FlowArrow progress={p(28,58)} length={190}/>
    <div style={{display:'flex',flexDirection:'column',gap:22}}>
      {[['Persona Agent A','RESPOND'],['Persona Agent B','IGNORE'],['Persona Agent C','IGNORE']].map(([name,status],i)=><div key={name} style={{display:'flex',alignItems:'center',gap:18,opacity:p(48+i*13,65+i*13)}}><NodeCard title={name} subtitle="Room participant" active={i===0} style={{minHeight:100}}/><StatusBadge status={status as 'RESPOND'|'IGNORE'} opacity={p(93+i*5,108+i*5)}/></div>)}
    </div>
  </div><div style={{fontSize:20,color:tokens.textSecondary}}>One Persona Agent elects to respond. Private workers are not Room participants.</div>
</AbsoluteFill>;};
