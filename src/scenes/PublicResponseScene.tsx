import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion'; import {BoundaryPanel} from '../components/BoundaryPanel'; import {FlowArrow} from '../components/FlowArrow'; import {NodeCard} from '../components/NodeCard'; import {SceneTitle} from '../components/SceneTitle'; import {baseScene, tokens} from '../design/tokens';

export const PublicResponseScene: React.FC=()=>{const f=useCurrentFrame();const p=(a:number,b:number)=>interpolate(f,[a,b],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});return <AbsoluteFill style={baseScene}>
 <SceneTitle eyebrow="Public response" title="The Persona Agent returns to the conversation"/>
 <div style={{display:'flex',alignItems:'center',justifyContent:'center',gap:45,flex:1}}>
  <div style={{width:390,opacity:p(10,32)}}><BoundaryPanel title="PRIVATE RESULT"><div style={{fontSize:28,fontWeight:650}}>Validated advisory result</div><div style={{fontSize:20,lineHeight:1.5,color:tokens.textSecondary,marginTop:15}}>Ephemeral private context<br/>Not written directly to Room history</div></BoundaryPanel></div>
  <FlowArrow progress={p(40,78)} label="advises" color={tokens.privatePlaneAccent}/>
  <NodeCard title="Persona Agent" subtitle="Controls the public response" active={f>70}/>
  <FlowArrow progress={p(105,150)} label="publishes"/>
  <div style={{opacity:p(140,175),transform:`scale(${.96+.04*p(140,175)})`}}><NodeCard title="Public Reply" subtitle="Room conversation" active style={{background:'#162131'}}/></div>
 </div>
 <div style={{fontSize:20,color:tokens.textSecondary,textAlign:'center'}}>Private worker output informs the Persona Agent; it is not posted directly.</div>
</AbsoluteFill>;};
