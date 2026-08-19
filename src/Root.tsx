import {Composition} from 'remotion';
import {MultiAgentPlatformOverview} from './compositions/MultiAgentPlatformOverview';

export const Root: React.FC = () => (
  <Composition
    id="MultiAgentPlatformOverview"
    component={MultiAgentPlatformOverview}
    durationInFrames={1080}
    fps={30}
    width={1920}
    height={1080}
  />
);
