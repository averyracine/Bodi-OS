import React, {useMemo} from 'react';
import {RoundedBox} from '@react-three/drei';
import * as THREE from 'three';
import {useDrapeGeometry} from './common';
import {DeviceBillboard} from './DeviceBillboard';
import {floorColor, floorRoughness, plaster} from './Look';

/**
 * Minimal architectural treatment room ("Treatment Room 2").
 * cold 0..1  fluorescent ceiling light (cold, flat): the unused state
 * warm 0..1  afternoon window light (warm, directional + shafts): the owned state
 * covered    the generic machine under a dust sheet (never a real device)
 * deviceTex  when given, the real FunSculpting plate stands where the sheet was
 */
export const TreatmentRoom: React.FC<{cold: number; warm: number; covered?: boolean; deviceTex?: THREE.Texture | null; deviceLight?: number;
  clinical?: number; empty?: boolean}> =
  ({cold, warm, covered = true, deviceTex = null, deviceLight = 1, clinical = 0, empty = false}) => {
    const drape = useDrapeGeometry();
    const W = 6.4, D = 6, H = 2.9;
    const wallCol = useMemo(() => new THREE.Color('#d8d3cb'), []);
    const coldCol = new THREE.Color('#dce8ff');
    const warmCol = new THREE.Color('#ffc58f');
    // V2 clinical look: bright neutral daylight, pale cabinetry, charcoal accents
    const cab = new THREE.Color('#5b4031').lerp(new THREE.Color('#e2dfda'), clinical);
    const floorTint = new THREE.Color('#5a5856').lerp(new THREE.Color('#bdb9b2'), clinical);
    const dayCol = new THREE.Color('#fff7ef');
    return (
      <group>
        {/* lights */}
        <ambientLight intensity={0.005 + cold * 0.02 + warm * 0.05} color={warm > cold ? '#ffe4c8' : '#c8d6f0'} />
        {/* fluorescent panel: soft area light + shadow-casting spot */}
        <rectAreaLight position={[0.2, H - 0.02, -1.4]} rotation={[-Math.PI / 2, 0, 0]} width={1.8} height={0.5} intensity={cold * 3.5} color={coldCol} />
        <spotLight position={[0.2, H - 0.05, -1.2]} target-position={[0.2, 0, -1.6]} angle={0.95} penumbra={1} intensity={cold * 40} color={coldCol} castShadow
          shadow-mapSize-width={1024} shadow-mapSize-height={1024} shadow-bias={-0.0004} decay={2} distance={9} />
        {/* window key (warm) from camera-right */}
        <spotLight position={[3.6, 2.4, -0.6]} target-position={[-0.4, 0.2, -1.9]} angle={0.55} penumbra={0.7} intensity={warm * 160} color={warmCol} castShadow
          shadow-mapSize-width={1024} shadow-mapSize-height={1024} shadow-bias={-0.0004} decay={2} distance={14} />
        <pointLight position={[-0.6, 2.2, -1.2]} intensity={warm * 0.6} color={'#ffd9b0'} distance={8} decay={2} />
        {clinical > 0 && <>
          <ambientLight intensity={clinical * 0.22} color={dayCol} />
          <rectAreaLight position={[-0.6, H - 0.02, -1.6]} rotation={[-Math.PI / 2, 0, 0]} width={2.4} height={1.2} intensity={clinical * 5} color={dayCol} />
          <rectAreaLight position={[1.2, H - 0.02, -1.0]} rotation={[-Math.PI / 2, 0, 0]} width={1.6} height={1.2} intensity={clinical * 3.5} color={dayCol} />
          <spotLight position={[3.4, 2.3, -0.2]} target-position={[-0.2, 0.4, -1.9]} angle={0.7} penumbra={1} intensity={clinical * 90} color={'#fffaf3'} castShadow
            shadow-mapSize-width={1024} shadow-mapSize-height={1024} shadow-bias={-0.0004} decay={2} distance={14} />
          <pointLight position={[0.0, 1.6, 1.2]} intensity={clinical * 1.2} color={dayCol} distance={9} decay={2} />
        </>}

        {/* floor */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -D / 2 + 1.5]} receiveShadow>
          <planeGeometry args={[W, D]} />
          <meshStandardMaterial color={floorTint} map={clinical > 0.5 ? null : floorColor()} roughnessMap={floorRoughness()} roughness={clinical > 0.5 ? 0.38 : 0.55} metalness={0.0} envMapIntensity={1.2} />
        </mesh>
        {/* ceiling */}
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, H, -D / 2 + 1.5]}>
          <planeGeometry args={[W, D]} />
          <meshStandardMaterial color={'#cfcac2'} roughness={0.95} />
        </mesh>
        {/* fluorescent fixture (emissive when on) */}
        <mesh position={[0.2, H - 0.02, -1.4]}>
          <boxGeometry args={[1.8, 0.03, 0.5]} />
          <meshStandardMaterial color={clinical > 0 ? '#eeeeec' : '#222'} emissive={clinical > 0 ? '#fffdf8' : coldCol} emissiveIntensity={clinical > 0 ? clinical * 1.1 : cold * 2.4} />
        </mesh>
        {/* back wall */}
        <mesh position={[0, H / 2, -3.2]} receiveShadow>
          <planeGeometry args={[W, H]} />
          <meshStandardMaterial color={wallCol} map={plaster()} roughness={0.92} />
        </mesh>
        {/* left wall */}
        <mesh position={[-W / 2, H / 2, -0.4]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
          <planeGeometry args={[D, H]} />
          <meshStandardMaterial color={wallCol} map={plaster()} roughness={0.92} />
        </mesh>
        {/* right wall with window opening (built from 4 panels) */}
        <group position={[W / 2, 0, -0.4]} rotation={[0, -Math.PI / 2, 0]}>
          <mesh position={[-2.05, H / 2, 0]}><planeGeometry args={[1.9, H]} /><meshStandardMaterial color={wallCol} map={plaster()} roughness={0.92} /></mesh>
          <mesh position={[2.05, H / 2, 0]}><planeGeometry args={[1.9, H]} /><meshStandardMaterial color={wallCol} map={plaster()} roughness={0.92} /></mesh>
          <mesh position={[0, 0.45, 0]}><planeGeometry args={[2.2, 0.9]} /><meshStandardMaterial color={wallCol} map={plaster()} roughness={0.92} /></mesh>
          <mesh position={[0, H - 0.2, 0]}><planeGeometry args={[2.2, 0.4]} /><meshStandardMaterial color={wallCol} map={plaster()} roughness={0.92} /></mesh>
          {/* frosted glass: night blue or day glow */}
          <mesh position={[0, 1.7, -0.02]}>
            <planeGeometry args={[2.2, 1.6]} />
            <meshBasicMaterial color={new THREE.Color('#1b2a44').lerp(new THREE.Color('#ffe6c4'), warm).lerp(new THREE.Color('#f4f6f8'), clinical).multiplyScalar(0.35 + warm * 1.6 + clinical * 1.5)} toneMapped={false} />
          </mesh>
          {/* vertical blinds */}
          {Array.from({length: 11}).map((_, i) => (
            <mesh key={i} position={[-1.0 + i * 0.2, 1.7, 0.03]} rotation={[0, 0.9, 0]}>
              <boxGeometry args={[0.13, 1.6, 0.004]} />
              <meshStandardMaterial color={'#e8e4dc'} roughness={0.8} />
            </mesh>
          ))}
        </group>

        {/* counter + cabinets along back wall */}
        <group position={[-1.2, 0, -2.95]}>
          <mesh position={[0, 0.45, 0]} castShadow receiveShadow><boxGeometry args={[2.6, 0.9, 0.55]} /><meshStandardMaterial color={cab} roughness={0.5} /></mesh>
          <mesh position={[0, 0.915, 0.01]} castShadow receiveShadow><boxGeometry args={[2.66, 0.03, 0.6]} /><meshPhysicalMaterial color={'#ece8e1'} roughness={0.18} clearcoat={0.6} /></mesh>
          {[-0.85, 0, 0.85].map((x) => (
            <mesh key={x} position={[x, 0.55, 0.279]}><boxGeometry args={[0.36, 0.008, 0.008]} /><meshStandardMaterial color={'#8d8880'} metalness={0.6} roughness={0.3} /></mesh>
          ))}
          <mesh position={[0, 1.95, 0.1]} castShadow><boxGeometry args={[2.6, 0.7, 0.35]} /><meshStandardMaterial color={cab} roughness={0.5} /></mesh>
          {/* under-cabinet LED strip (off in cold state, warm in owned state) */}
          <mesh position={[0, 1.595, 0.2]}><boxGeometry args={[2.5, 0.01, 0.02]} /><meshBasicMaterial color={new THREE.Color('#ffcf9a').multiplyScalar(0.05 + warm * 0.9)} toneMapped={false} /></mesh>
          {/* small jar + towel stack on counter */}
          <mesh position={[0.7, 1.0, 0.05]} castShadow><cylinderGeometry args={[0.05, 0.05, 0.14, 24]} /><meshPhysicalMaterial color={'#c9d4d6'} roughness={0.1} transmission={0.3} /></mesh>
          <RoundedBox args={[0.34, 0.12, 0.26]} radius={0.04} position={[-0.6, 0.99, 0.05]} castShadow><meshStandardMaterial color={'#f2efe9'} roughness={1} /></RoundedBox>
        </group>

        {/* wall clock (2:40) */}
        <group position={[1.45, 2.15, -3.18]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.17, 0.17, 0.03, 48]} /><meshStandardMaterial color={'#f4f2ee'} roughness={0.5} /></mesh>
          <mesh position={[0, 0, 0.016]}><ringGeometry args={[0.158, 0.172, 48]} /><meshStandardMaterial color={'#333'} /></mesh>
          <mesh position={[0.045, -0.03, 0.02]} rotation={[0, 0, -2.2]}><boxGeometry args={[0.012, 0.1, 0.004]} /><meshStandardMaterial color={'#222'} /></mesh>
          <mesh position={[-0.05, -0.06, 0.022]} rotation={[0, 0, 2.5]}><boxGeometry args={[0.008, 0.14, 0.004]} /><meshStandardMaterial color={'#222'} /></mesh>
        </group>
        <group rotation={[Math.PI / 2, 0, 0]} />

        {/* treatment bed */}
        <group position={[-0.95, 0, -1.55]} rotation={[0, 0.12, 0]}>
          <RoundedBox args={[0.72, 0.16, 1.95]} radius={0.06} smoothness={4} position={[0, 0.74, 0]} castShadow receiveShadow>
            <meshPhysicalMaterial color={'#f1eee8'} roughness={0.45} clearcoat={0.4} clearcoatRoughness={0.4} />
          </RoundedBox>
          <RoundedBox args={[0.6, 0.12, 0.42]} radius={0.05} smoothness={4} position={[0, 0.86, -0.72]} rotation={[0.18, 0, 0]} castShadow>
            <meshPhysicalMaterial color={'#f1eee8'} roughness={0.45} clearcoat={0.4} />
          </RoundedBox>
          <RoundedBox args={[0.5, 0.5, 1.2]} radius={0.04} position={[0, 0.38, 0.05]} castShadow receiveShadow>
            <meshStandardMaterial color={'#bfb9b0'} roughness={0.5} metalness={0.1} />
          </RoundedBox>
          <mesh position={[0, 0.02, 0.05]} receiveShadow><boxGeometry args={[0.66, 0.04, 1.5]} /><meshStandardMaterial color={'#8e8a84'} roughness={0.4} metalness={0.3} /></mesh>
          {/* paper roll at head end */}
          <mesh position={[0, 0.83, -1.0]} rotation={[0, 0, Math.PI / 2]} castShadow><cylinderGeometry args={[0.07, 0.07, 0.6, 32]} /><meshStandardMaterial color={'#fbfaf7'} roughness={0.9} /></mesh>
        </group>

        {/* rolling stool */}
        <group position={[0.05, 0, -0.55]}>
          <mesh position={[0, 0.55, 0]} castShadow><cylinderGeometry args={[0.2, 0.19, 0.08, 32]} /><meshStandardMaterial color={'#2f3033'} roughness={0.6} /></mesh>
          <mesh position={[0, 0.3, 0]} castShadow><cylinderGeometry args={[0.025, 0.025, 0.45, 12]} /><meshStandardMaterial color={'#9a9a9a'} metalness={0.8} roughness={0.25} /></mesh>
          {Array.from({length: 5}).map((_, i) => (
            <mesh key={i} position={[Math.cos(i * 1.2566) * 0.15, 0.06, Math.sin(i * 1.2566) * 0.15]} rotation={[0, -i * 1.2566, 0]} castShadow>
              <boxGeometry args={[0.3, 0.025, 0.035]} /><meshStandardMaterial color={'#555'} metalness={0.6} roughness={0.4} />
            </mesh>
          ))}
        </group>

        {/* covered machine OR the real device plate */}
        {covered && !empty && (
          <mesh geometry={drape} position={[0.95, 0, -1.95]} rotation={[0, -0.35, 0]} castShadow receiveShadow>
            <meshPhysicalMaterial color={'#ebe8e2'} roughness={0.92} sheen={1} sheenRoughness={0.7} sheenColor={'#ffffff'} />
          </mesh>
        )}
        {!covered && !empty && deviceTex && (
          <DeviceBillboard tex={deviceTex} position={[0.95, 0, -1.95]} height={1.38} exposure={clinical > 0 ? 0.82 + 0.12 * deviceLight : 0.3 + 0.55 * deviceLight}
            tint={clinical > 0 ? '#f6f3ee' : warm > 0.5 ? '#ffe9d4' : '#dfe6f2'} keyFromRight={clinical > 0 ? 0.35 : 0.8} neutralize={clinical} />
        )}
      </group>
    );
  };
