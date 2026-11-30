import { Composition } from "remotion";
import { MyComposition } from "./Composition";
import { MonsterShort } from "./MonsterShort";
import { CeritaShort, durasiEpisode } from "./cerita/CeritaShort";
import { guaMonster } from "./cerita/episode/GuaMonster";
import { muVsPrabowo } from "./cerita/episode/MuVsPrabowo";
import { muVsSempak } from "./cerita/episode/MuVsSempak";

// Template CeritaShort: satu komponen per episode
const CeritaGuaMonster: React.FC = () => <CeritaShort episode={guaMonster} />;
const WhatIfMuPrabowo: React.FC = () => <CeritaShort episode={muVsPrabowo} />;
const MuVsSempakBasah: React.FC = () => <CeritaShort episode={muVsSempak} />;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <MyComposition />
      <Composition
        id="MonsterShort"
        component={MonsterShort}
        durationInFrames={720}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CeritaGuaMonster"
        component={CeritaGuaMonster}
        durationInFrames={durasiEpisode(guaMonster, 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="WhatIfMuPrabowo"
        component={WhatIfMuPrabowo}
        durationInFrames={durasiEpisode(muVsPrabowo, 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MuVsSempakBasah"
        component={MuVsSempakBasah}
        durationInFrames={durasiEpisode(muVsSempak, 30)}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
