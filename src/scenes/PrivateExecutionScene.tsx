import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion'; import {BoundaryPanel} from '../components/BoundaryPanel'; import {FlowArrow} from '../components/FlowArrow'; import {NodeCard} from '../components/NodeCard'; import {SceneTitle} from '../components/SceneTitle'; import {StatusBadge} from '../components/StatusBadge'; import {baseScene, tokens} from '../design/tokens';

export const PrivateExecutionScene: React.FC = () => {const f=useCurrentFrame();const p=(a:number,b:number)=>interpolate(f,[a,b],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});return <AbsoluteFill style={baseScene}>
 <SceneTitle eyebrow="Private task execution" title="Specialized work stays behind a private boundary"/>
 <div style={{display:'grid',gridTemplateColumns:'340px 180px 1fr 180px 340px',alignItems:'center',flex:1,marginTop:25}}>
  <NodeCard title="Persona Agent" subtitle="Conversation plane · RESPOND" active/>
  <FlowArrow progress={p(25,70)} label="private task"/>
  <BoundaryPanel title="PRIVATE TASK EXECUTION" subtitle="Isolated from Room participation"><div style={{display:'flex',flexDirection:'column',alignItems:'center',gap:17}}>
   <div style={{opacity:p(55,80)}}><NodeCard title="Task Analyst" subtitle="Produces a scoped analysis result" privateWorker active={f>70&&f<155}/></div>
   <FlowArrow direction="down" length={62} progress={p(115,155)} label="previous result" color={tokens.privatePlaneAccent}/>
   <div style={{opacity:p(145,170)}}><NodeCard title="Checker" subtitle="Checks omissions, contradictions, unsupported assumptions, and unresolved issues" privateWorker active={f>=155}/></div>
   <StatusBadge status="VERIFIED" opacity={p(210,235)}/>
  </div></BoundaryPanel>
  <FlowArrow direction="left" progress={p(245,300)} label="validated advisory result" color={tokens.privatePlaneAccent}/>
  <NodeCard title="Persona Agent" subtitle="Receives private advisory context" active={f>290}/>
 </div>
</AbsoluteFill>;};
