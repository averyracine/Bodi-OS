import React, {useMemo} from 'react';
import * as THREE from 'three';
import {floorRoughness} from './Look';

/**
 * A surgeon's instrument tray, close and low: dark drape, a stainless cannula with a knurled handle,
 * forceps and folded gauze. Generic instruments only (this is not the FunSculpting device).
 * Units are metres; the tray sits at the origin.
 */
const Steel: React.FC<{rough?: number}> = ({rough = 0.18}) => <meshPhysicalMaterial color={'#c9ced4'} metalness={1} roughness={rough} clearcoat={0.3} />;

const Cannula: React.FC<{position: [number, number, number]; rotY: number}> = ({position, rotY}) => {
  const knurl = useMemo(() => {
    const g = new THREE.CylinderGeometry(0.0105, 0.0105, 0.11, 48, 40);
    const p = g.attributes.position as THREE.BufferAttribute; const v = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i);
      const a = Math.atan2(v.z, v.x);
      const k = 1 + 0.06 * Math.max(Math.sin(a * 24 + v.y * 260), Math.sin(a * 24 - v.y * 260)) * (Math.abs(v.y) < 0.045 ? 1 : 0);
      p.setXYZ(i, v.x * k, v.y, v.z * k);
    }
    g.computeVertexNormals(); return g;
  }, []);
  return (
    <group position={position} rotation={[0, rotY, Math.PI / 2]}>
      <mesh geometry={knurl} castShadow receiveShadow position={[0, -0.055, 0]}><Steel rough={0.32} /></mesh>
      <mesh castShadow position={[0, 0.006, 0]}><cylinderGeometry args={[0.0075, 0.0105, 0.012, 40]} /><Steel /></mesh>
      <mesh castShadow position={[0, 0.16, 0]}><cylinderGeometry args={[0.0022, 0.0022, 0.3, 24]} /><Steel rough={0.1} /></mesh>
      <mesh castShadow position={[0, 0.31, 0]}><sphereGeometry args={[0.0022, 16, 12]} /><Steel rough={0.1} /></mesh>
      <mesh castShadow position={[0, -0.114, 0]}><cylinderGeometry args={[0.004, 0.006, 0.012, 24]} /><Steel /></mesh>
    </group>
  );
};

const Forceps: React.FC<{position: [number, number, number]; rotY: number}> = ({position, rotY}) => (
  <group position={position} rotation={[0, rotY, 0]}>
    {[-1, 1].map((s) => (
      <mesh key={s} castShadow position={[0.07, 0.003, s * 0.006]} rotation={[0, s * 0.045, 0]}>
        <boxGeometry args={[0.15, 0.0025, 0.006]} /><Steel rough={0.25} />
      </mesh>
    ))}
  </group>
);

export const Tray: React.FC<{lamp: number}> = ({lamp}) => {
  const rough = floorRoughness();
  const drape = useMemo(() => {
    const g = new THREE.PlaneGeometry(1.6, 1.0, 160, 100);
    const p = g.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i);
      p.setZ(i, 0.004 * Math.sin(x * 9 + Math.sin(y * 7) * 1.5) + 0.0025 * Math.sin(y * 23 + x * 3));
    }
    g.computeVertexNormals(); return g;
  }, []);
  return (
    <group>
      <ambientLight intensity={0.015} />
      {/* overhead lamp: tight, slightly warm, raking from top-left so steel catches a line of light */}
      <spotLight position={[-0.45, 0.85, 0.25]} target-position={[0.05, 0, 0]} angle={0.42} penumbra={0.9} intensity={5.5 * lamp}
        color={'#fff2e2'} castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} shadow-bias={-0.0003} decay={2} />
      <rectAreaLight position={[0.6, 0.35, -0.4]} rotation={[-0.5, 2.3, 0]} width={0.6} height={0.25} intensity={1.2 * lamp} color={'#bcd2ff'} />
      <mesh geometry={drape} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <meshStandardMaterial color={'#1a2430'} roughness={0.95} roughnessMap={rough} />
      </mesh>
      <Cannula position={[-0.08, 0.0105, 0.03]} rotY={-0.12} />
      <Forceps position={[-0.12, 0.002, -0.11]} rotY={0.08} />
      <mesh castShadow receiveShadow position={[0.28, 0.008, -0.08]} rotation={[0, 0.25, 0]}>
        <boxGeometry args={[0.11, 0.016, 0.09, 8, 2, 8]} /><meshStandardMaterial color={'#e9e6e0'} roughness={0.95} />
      </mesh>
    </group>
  );
};
