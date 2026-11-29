import { Composition } from "remotion";
import { MyComposition } from "./Composition";
import { MonsterShort } from "./MonsterShort";
import { CeritaShort, durasiEpisode } from "./cerita/CeritaShort";
import { guaMonster } from "./cerita/episode/GuaMonster";
import { pakDarmo } from "./cerita/episode/PakDarmo";

// Template CeritaShort: satu komponen per episode
const CeritaGuaMonster: React.FC = () => <CeritaShort episode={guaMonster} />;
const GayaPakDarmo: React.FC = () => <CeritaShort episode={pakDarmo} />;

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
        id="GayaPakDarmo"
        component={GayaPakDarmo}
        durationInFrames={durasiEpisode(pakDarmo, 30)}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
