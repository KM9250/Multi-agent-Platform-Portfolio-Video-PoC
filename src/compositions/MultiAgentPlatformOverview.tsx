import {AbsoluteFill, Sequence} from 'remotion'; import {ClosingScene} from '../scenes/ClosingScene'; import {ConversationPlaneScene} from '../scenes/ConversationPlaneScene'; import {PrivateExecutionScene} from '../scenes/PrivateExecutionScene'; import {PublicResponseScene} from '../scenes/PublicResponseScene'; import {TitleScene} from '../scenes/TitleScene';

export const MultiAgentPlatformOverview: React.FC=()=> <AbsoluteFill>
 <Sequence from={0} durationInFrames={120}><TitleScene/></Sequence>
 <Sequence from={120} durationInFrames={240}><ConversationPlaneScene/></Sequence>
 <Sequence from={360} durationInFrames={360}><PrivateExecutionScene/></Sequence>
 <Sequence from={720} durationInFrames={240}><PublicResponseScene/></Sequence>
 <Sequence from={960} durationInFrames={120}><ClosingScene/></Sequence>
</AbsoluteFill>;
