import { Suspense, useEffect, useMemo, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { ScrollControls } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import CameraRig from './three/CameraRig';
import Lights from './three/Lights';
import ChapterGate from './three/ChapterGate';
import BoardWorld from './three/scenes/BoardWorld';
import OriginWorld from './three/scenes/OriginWorld';
import LearningWorld from './three/scenes/LearningWorld';
import BuildWorld from './three/scenes/BuildWorld';
import ProjectsWorld from './three/scenes/ProjectsWorld';
import ToolkitWorld from './three/scenes/ToolkitWorld';
import JourneyWorld from './three/scenes/JourneyWorld';
import RecordWorld from './three/scenes/RecordWorld';
import CurrentWorld from './three/scenes/CurrentWorld';
import FinalWorld from './three/scenes/FinalWorld';
import HUD from './hud/HUD';
import ChapterOverlays from './content/ChapterOverlays';
import { ASPHALT, PAGES, chapterOf } from './config/scenes';

export default function App() {
  const [ready, setReady] = useState(false);
  const reducedMotion = useMemo(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    []
  );

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 500);
    return () => clearTimeout(t);
  }, []);

  return (
    <div style={{ position: 'fixed', inset: 0, background: ASPHALT }}>
      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 999,
          background: '#08090c',
          opacity: ready ? 0 : 1,
          visibility: ready ? 'hidden' : 'visible',
          transition: 'opacity .7s ease, visibility .7s ease',
          pointerEvents: 'none',
        }}
      />

      <Canvas
        camera={{ position: [0, 0.6, 5.6], fov: 42, near: 0.1, far: 220 }}
        dpr={[1, 1.75]}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
        style={{ position: 'fixed', inset: 0 }}
      >
        <color attach="background" args={[ASPHALT]} />
        <fogExp2 attach="fog" args={[ASPHALT, 0.035]} />
        <ScrollControls pages={PAGES} damping={0.2}>
          <CameraRig reducedMotion={reducedMotion} />
          <Lights />
          <Suspense fallback={null}>
            <ChapterGate span={chapterOf('board').span}>
              <BoardWorld />
            </ChapterGate>
            <ChapterGate span={chapterOf('origin').span}>
              <OriginWorld />
            </ChapterGate>
            <ChapterGate span={chapterOf('learning').span}>
              <LearningWorld />
            </ChapterGate>
            <ChapterGate span={chapterOf('build').span}>
              <BuildWorld />
            </ChapterGate>
            <ChapterGate span={chapterOf('projects').span}>
              <ProjectsWorld />
            </ChapterGate>
            <ChapterGate span={chapterOf('toolkit').span}>
              <ToolkitWorld />
            </ChapterGate>
            <ChapterGate span={chapterOf('journey').span}>
              <JourneyWorld />
            </ChapterGate>
            <ChapterGate span={chapterOf('rec-honors').span}>
              <RecordWorld keyName="rec-honors" kind="medals" />
            </ChapterGate>
            <ChapterGate span={chapterOf('rec-academics').span}>
              <RecordWorld keyName="rec-academics" kind="pages" />
            </ChapterGate>
            <ChapterGate span={chapterOf('rec-service').span}>
              <RecordWorld keyName="rec-service" kind="people" />
            </ChapterGate>
            <ChapterGate span={chapterOf('current').span}>
              <CurrentWorld />
            </ChapterGate>
            <ChapterGate span={chapterOf('final').span}>
              <FinalWorld />
            </ChapterGate>
          </Suspense>
        </ScrollControls>
        {!reducedMotion && (
          <EffectComposer multisampling={0}>
            <Bloom intensity={0.55} luminanceThreshold={0.35} luminanceSmoothing={0.25} mipmapBlur radius={0.6} />
          </EffectComposer>
        )}
      </Canvas>

      <ChapterOverlays />
      <HUD ready={ready} />
    </div>
  );
}
