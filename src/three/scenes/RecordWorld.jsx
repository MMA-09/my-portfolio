import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import WorldEnvironment from '../WorldEnvironment';
import { kfOf } from '../../config/scenes';

// One quiet, dim backdrop per Record chapter. The ledger text sits on top,
// so these stay low-contrast: a ring of medals, a stack of pages, a ring of people.
function Medals({ z, color }) {
  const ref = useRef();
  const items = useMemo(
    () => Array.from({ length: 12 }, (_, i) => [Math.cos((i / 12) * Math.PI * 2) * 3.2, Math.sin((i / 12) * Math.PI * 2) * 1.6, z - 1]),
    [z]
  );
  useFrame((s) => ref.current && (ref.current.rotation.z = s.clock.elapsedTime * 0.05));
  return (
    <group ref={ref} position={[0, 0.2, 0]}>
      {items.map((p, i) => (
        <mesh key={i} position={p} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.16, 0.16, 0.04, 24]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.2} metalness={0.7} roughness={0.35} />
        </mesh>
      ))}
    </group>
  );
}

function Pages({ z, color }) {
  const ref = useRef();
  useFrame((s) => ref.current && (ref.current.rotation.y = Math.sin(s.clock.elapsedTime * 0.15) * 0.25));
  return (
    <group ref={ref} position={[0, 0.2, z - 1]}>
      {Array.from({ length: 7 }, (_, i) => (
        <mesh key={i} position={[(i - 3) * 0.9, 0, -i * 0.5]}>
          <planeGeometry args={[1.5, 2.2]} />
          <meshBasicMaterial color={color} wireframe transparent opacity={0.22} />
        </mesh>
      ))}
    </group>
  );
}

function People({ z, color }) {
  const ref = useRef();
  const pts = useMemo(
    () => Array.from({ length: 9 }, (_, i) => [Math.cos((i / 9) * Math.PI * 2) * 2.6, Math.sin((i / 9) * Math.PI * 2) * 1.3, z - 1]),
    [z]
  );
  useFrame((s) => ref.current && (ref.current.rotation.z = -s.clock.elapsedTime * 0.06));
  return (
    <group ref={ref} position={[0, 0.2, 0]}>
      {pts.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.16, 16, 16]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} />
        </mesh>
      ))}
    </group>
  );
}

const KINDS = { medals: Medals, pages: Pages, people: People };

export default function RecordWorld({ keyName, kind }) {
  const { worldZ, accent } = kfOf(keyName);
  const Kind = KINDS[kind];
  return (
    <group>
      <WorldEnvironment worldZ={worldZ} color={accent} particleCount={60} spread={[12, 5, 10]} floorY={-1.8} />
      <Kind z={worldZ} color={accent} />
    </group>
  );
}
