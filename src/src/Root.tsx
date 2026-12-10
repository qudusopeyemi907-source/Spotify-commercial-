import { Composition } from 'remotion';
import { SpotifyPromo } from './SpotifyPromo';
import { KudaPromo } from './KudaPromo';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="SpotifyPromo"
        component={SpotifyPromo}
        durationInFrames={660}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="KudaPromo"
        component={KudaPromo}
        durationInFrames={660}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
