import React from "react";
import { Composition } from "remotion";
import { SpotifyPromo } from "./SpotifyPromo";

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
    </>
  );
};
