import { Composition } from 'remotion';
import { KudaPromo } from './KudaPromo';

export const RemotionRoot: React.FC = () => {
  return (
    <>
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
