import React from 'react';
import {AbsoluteFill, Composition} from 'remotion';
import {Boneco} from './boneco';

const FUNDO = '#3b4252'; // fundo escuro (cinza-azulado, pra o preto do boneco ainda aparecer)

const CenaBoneco: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: FUNDO,
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <Boneco width={700} />
    </AbsoluteFill>
  );
};

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="boneco"
      component={CenaBoneco}
      durationInFrames={150}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
