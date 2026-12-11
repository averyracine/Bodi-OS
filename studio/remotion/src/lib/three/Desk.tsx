import React, {useMemo} from 'react';
import {RoundedBox} from '@react-three/drei';
import * as THREE from 'three';
import {floorRoughness} from './Look';

/** Laptop screen content: a cost/revenue chart drawn to a canvas (the same story as the Overhead scene). */
const screenTex = (progress: number) => {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 640;
  const g = c.getContext('2d')!;
  g.fillStyle = '#0d1522'; g.fillRect(0, 0, 1024, 640);
  g.fillStyle = '#1a2638'; g.fillRect(0, 0, 1024, 54);
  g.fillStyle = '#7d8a9c'; g.font = '22px monospace'; g.fillText('PRACTICE P&L  ·  TRAILING 12 MO', 28, 35);
  g.strokeStyle = 'rgba(125,138,156,0.18)'; g.lineWidth = 1;
  for (let i = 0; i < 7; i++) { g.beginPath(); g.moveTo(40, 120 + i * 70); g.lineTo(990, 120 + i * 70); g.stroke(); }
  const pts = 12; const X = (i: number) => 60 + (i / (pts - 1)) * 900;
  g.lineWidth = 5; g.strokeStyle = '#d7e3f4'; g.beginPath();
  for (let i = 0; i < pts * progress; i++) { const y = 520 - i * 26 - Math.sin(i) * 8; i ? g.lineTo(X(i), y) : g.moveTo(X(i), y); } g.stroke();
  g.strokeStyle = '#8a8580'; g.beginPath();
  for (let i = 0; i < pts * progress; i++) { const y = 430 - Math.sin(i * 1.3) * 10; i ? g.lineTo(X(i), y) : g.moveTo(X(i), y); } g.stroke();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
};

/** Practice owner's desk at night: lamp pool, laptop glow, reading glasses, cold coffee. Presence without a person. */
export const Desk: React.FC<{lamp: number; screen: number}> = ({lamp, screen}) => {
  const tex = useMemo(() => screenTex(1), []);
  const wood = useMemo(() => floorRoughness(), []);
  return (
    <group>
      <ambientLight intensity={0.004} />
      {/* desk lamp: warm, tight pool */}
      <spotLight position={[-0.62, 0.72, -0.35]} target-position={[-0.25, 0, 0.05]} angle={0.62} penumbra={0.85} intensity={lamp * 7} color={'#ffe2c2'}
        castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} shadow-bias={-0.0005} decay={2} distance={4} />
      {/* screen light spill: cold */}
      <rectAreaLight position={[0.12, 0.2, -0.06]} rotation={[0, 0, 0]} width={0.34} height={0.22} intensity={screen * 8} color={'#9fc0ff'} />
      <pointLight position={[0.12, 0.25, 0.1]} intensity={screen * 0.25} color={'#9fc0ff'} distance={1.5} decay={2} />

      {/* desk top (dark walnut) */}
      <RoundedBox args={[2.4, 0.04, 1.1]} radius={0.01} position={[0, -0.02, 0]} receiveShadow>
        <meshStandardMaterial color={'#2a221d'} roughnessMap={wood} roughness={0.5} />
      </RoundedBox>
      {/* laptop */}
      <group position={[0.12, 0, -0.08]} rotation={[0, -0.25, 0]}>
        <RoundedBox args={[0.34, 0.012, 0.23]} radius={0.004} position={[0, 0.006, 0]} castShadow receiveShadow>
          <meshStandardMaterial color={'#9ea3a8'} metalness={0.85} roughness={0.32} />
        </RoundedBox>
        <group position={[0, 0.012, -0.112]} rotation={[-0.32, 0, 0]}>
          <RoundedBox args={[0.34, 0.225, 0.008]} radius={0.004} position={[0, 0.112, 0]} castShadow>
            <meshStandardMaterial color={'#9ea3a8'} metalness={0.85} roughness={0.32} />
          </RoundedBox>
          <mesh position={[0, 0.114, 0.0045]}>
            <planeGeometry args={[0.318, 0.2]} />
            <meshBasicMaterial map={tex} color={new THREE.Color(1, 1, 1).multiplyScalar(0.15 + screen * 1.1)} toneMapped={false} />
          </mesh>
        </group>
      </group>
      {/* desk lamp body */}
      <group position={[-0.62, 0, -0.38]}>
        <mesh position={[0, 0.012, 0]} castShadow><cylinderGeometry args={[0.08, 0.09, 0.024, 40]} /><meshStandardMaterial color={'#1d1d1f'} metalness={0.6} roughness={0.35} /></mesh>
        <mesh position={[0.0, 0.36, 0]} rotation={[0, 0, -0.08]} castShadow><cylinderGeometry args={[0.009, 0.009, 0.7, 16]} /><meshStandardMaterial color={'#1d1d1f'} metalness={0.7} roughness={0.3} /></mesh>
        <mesh position={[0.06, 0.7, 0.03]} rotation={[0.2, 0, -0.9]} castShadow><coneGeometry args={[0.075, 0.13, 40, 1, true]} /><meshStandardMaterial color={'#1d1d1f'} metalness={0.6} roughness={0.35} side={THREE.DoubleSide} /></mesh>
        <mesh position={[0.07, 0.68, 0.035]}><sphereGeometry args={[0.025, 16, 16]} /><meshBasicMaterial color={new THREE.Color('#ffd7a8').multiplyScalar(lamp * 3)} toneMapped={false} /></mesh>
      </group>
      {/* reading glasses, folded */}
      <group position={[-0.24, 0.008, 0.16]} rotation={[0, 0.5, 0]}>
        {[-0.034, 0.034].map((x) => (
          <mesh key={x} position={[x, 0.006, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
            <torusGeometry args={[0.026, 0.0025, 12, 48]} /><meshStandardMaterial color={'#151515'} roughness={0.3} metalness={0.3} />
          </mesh>
        ))}
        {[-0.034, 0.034].map((x) => (
          <mesh key={'l' + x} position={[x, 0.006, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[0.025, 32]} /><meshPhysicalMaterial color={'#ffffff'} roughness={0.02} transmission={0.9} thickness={0.002} transparent opacity={0.25} />
          </mesh>
        ))}
        <mesh position={[0, 0.006, -0.02]} rotation={[0, 0.05, 0]} castShadow><boxGeometry args={[0.13, 0.003, 0.003]} /><meshStandardMaterial color={'#151515'} /></mesh>
      </group>
      {/* coffee mug */}
      <group position={[-0.42, 0, 0.02]}>
        <mesh position={[0, 0.048, 0]} castShadow receiveShadow><cylinderGeometry args={[0.038, 0.034, 0.095, 40, 1, true]} /><meshStandardMaterial color={'#eceae6'} roughness={0.35} side={THREE.DoubleSide} /></mesh>
        <mesh position={[0, 0.07, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.035, 32]} /><meshStandardMaterial color={'#2b1b12'} roughness={0.2} /></mesh>
        <mesh position={[0.045, 0.05, 0]} rotation={[0, 0, Math.PI / 2]} castShadow><torusGeometry args={[0.022, 0.006, 12, 24, Math.PI]} /><meshStandardMaterial color={'#eceae6'} roughness={0.35} /></mesh>
      </group>
      {/* paper stack */}
      <RoundedBox args={[0.21, 0.02, 0.29]} radius={0.002} position={[0.52, 0.01, 0.12]} rotation={[0, 0.3, 0]} castShadow receiveShadow>
        <meshStandardMaterial color={'#e9e6df'} roughness={0.95} />
      </RoundedBox>
    </group>
  );
};
