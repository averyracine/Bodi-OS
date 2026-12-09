import React, {useMemo} from 'react';
import * as THREE from 'three';

/**
 * Engineering visualization of the amplitude principle described in the company's origin account:
 * a back-and-forth motion that produces a whipping effect at the tip of the cannula.
 * Abstract, clinical, no anatomy beyond stylized adipose lobules.
 *
 * t        seconds (drives motion)
 * energy   0..1 motion amplitude (0 = still; the "Iterations" scenes use low/erratic values)
 * whip     0..1 how much of the motion travels to the tip (the discovery)
 * erratic  0..1 adds irregular jitter (failed prototypes)
 */
export const HZ = 1.25;
export const cannulaShape = (s: number, t: number, energy: number, whip: number, erratic: number) => {
  const w = 2 * Math.PI * HZ;
  const base = Math.sin(w * t) * 0.09 * energy;
  const wave = Math.pow(s, 2.4) * Math.sin(w * t - 2.4 * s) * 0.16 * energy * whip;
  const jit = erratic * energy * (Math.sin(t * 23.1 + s * 9) * 0.012 + Math.sin(t * 7.3) * 0.02 * s);
  return {dx: base, dy: wave + jit, dz: wave * 0.25};
};

export const Amplitude: React.FC<{t: number; energy?: number; whip?: number; erratic?: number; tissue?: boolean; warm?: number}> =
  ({t, energy = 1, whip = 1, erratic = 0, tissue = true, warm = 1}) => {
    const L = 3.2, x0 = -2.2;
    const geo = useMemo(() => new THREE.BufferGeometry(), []);
    // rebuild the tube each frame (cheap: 180 x 16)
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 40; i++) {
      const s = i / 40;
      const {dx, dy, dz} = cannulaShape(s, t, energy, whip, erratic);
      pts.push(new THREE.Vector3(x0 + s * L + dx, dy, dz));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    const tube = useMemo(() => ({g: null as THREE.TubeGeometry | null}), []);
    tube.g?.dispose();
    tube.g = new THREE.TubeGeometry(curve, 180, 0.028, 18, false);
    const tip = pts[pts.length - 1];

    // stylized adipose lobules (instanced), deterministic packing around the tip region
    const lobules = useMemo(() => {
      const out: {p: THREE.Vector3; r: number; ph: number}[] = [];
      let seed = 11; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
      let tries = 0;
      while (out.length < 520 && tries < 20000) {
        tries++;
        const p = new THREE.Vector3(-0.9 + rnd() * 2.9, -0.55 + rnd() * 1.1, -1.1 + rnd() * 1.2);
        const r = 0.035 + Math.pow(rnd(), 1.8) * 0.06;
        if (Math.hypot(p.y, p.z) < r + 0.07 && p.x < 1.05) continue; // channel around the cannula
        if (out.some((o) => o.p.distanceTo(p) < (o.r + r) * 0.92)) continue;
        out.push({p, r, ph: rnd() * 6.28});
      }
      return out;
    }, []);
    const inst = useMemo(() => {
      const m = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 28, 20),
        new THREE.ShaderMaterial({
          // microscopy-style cell: dark translucent body, light lives on the membrane (fresnel rim)
          uniforms: {warm: {value: 1}},
          vertexShader: `varying vec3 vN; varying vec3 vV; varying float vD;
            void main(){ vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0);
              vN = normalize(mat3(modelMatrix * instanceMatrix) * normal); vV = normalize(cameraPosition - wp.xyz);
              vec4 mv = viewMatrix * wp; vD = -mv.z; gl_Position = projectionMatrix * mv; }`,
          fragmentShader: `uniform float warm; varying vec3 vN; varying vec3 vV; varying float vD;
            void main(){ float f = 1.0 - abs(dot(vN, vV));
              float key = max(dot(vN, normalize(vec3(0.6, 0.7, 0.45))), 0.0);
              // translucent membrane: almost no body, a thin lit rim, a faint warm interior glow
              vec3 rim = mix(vec3(0.85, 0.62, 0.40), vec3(1.0, 0.58, 0.22), warm);
              float membrane = pow(f, 6.0) * 0.55 + pow(f, 2.0) * 0.05;
              vec3 c = rim * (membrane + key * 0.018) + vec3(0.02, 0.008, 0.002) + rim * pow(key, 40.0) * 0.12;
              c *= mix(1.0, 0.18, smoothstep(1.0, 3.0, vD));
              gl_FragColor = vec4(c, 1.0); }`,
          transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
        }),
        lobules.length);
      m.castShadow = false; m.receiveShadow = false; return m;
    }, [lobules]);
    const d = new THREE.Object3D();
    const w = 2 * Math.PI * HZ;
    lobules.forEach((o, i) => {
      const dist = o.p.distanceTo(tip);
      const push = Math.exp(-dist * 3.2) * 0.05 * energy * whip;
      const dir = o.p.clone().sub(tip).normalize();
      const wob = Math.sin(w * t + o.ph) * push;
      d.position.copy(o.p).addScaledVector(dir, wob + push * 0.6);
      d.scale.setScalar(o.r * (1 + Math.sin(t * 0.7 + o.ph) * 0.015));
      d.updateMatrix(); inst.setMatrixAt(i, d.matrix);
    });
    inst.instanceMatrix.needsUpdate = true;
    (inst.material as THREE.ShaderMaterial).uniforms.warm.value = warm;

    // connective fibers: a few fine translucent strands
    const fibers = useMemo(() => {
      let seed = 5; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
      return Array.from({length: 14}).map(() => {
        const a = new THREE.Vector3(-0.8 + rnd() * 2.6, -0.5 + rnd(), -0.8 + rnd() * 1.1);
        const b = a.clone().add(new THREE.Vector3(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).multiplyScalar(0.9));
        const m = a.clone().lerp(b, 0.5).add(new THREE.Vector3(0, 0.12, 0));
        return new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(a, m, b), 40, 0.0035, 6, false);
      });
    }, []);

    return (
      <group>
        <ambientLight intensity={0.02} />
        <spotLight position={[2.5, 3, 2.5]} target-position={[0.8, 0, 0]} angle={0.5} penumbra={1} intensity={26 * (0.4 + 0.6 * warm)} color={new THREE.Color('#fff1de').lerp(new THREE.Color('#ffc27a'), warm * 0.6)} decay={2} />
        <spotLight position={[-1.5, 1.5, -3]} target-position={[0.8, 0, 0]} angle={0.6} penumbra={1} intensity={22} color={'#8fb0ff'} decay={2} />
        <pointLight position={[tip.x + 0.1, tip.y + 0.15, tip.z + 0.35]} intensity={0.5 + warm * 1.5} color={'#ffb35c'} distance={1.6} decay={2} />
        <mesh geometry={tube.g}><meshPhysicalMaterial color={'#d9dde2'} metalness={1} roughness={0.16} clearcoat={0.5} /></mesh>
        <mesh position={tip}><sphereGeometry args={[0.028, 24, 16]} /><meshPhysicalMaterial color={'#d9dde2'} metalness={1} roughness={0.16} /></mesh>
        {/* aperture near the tip */}
        <mesh position={[tip.x - 0.09, tip.y + 0.022, tip.z]} rotation={[0, 0, 0]}><boxGeometry args={[0.05, 0.012, 0.03]} /><meshStandardMaterial color={'#111'} /></mesh>
        {tissue && <primitive object={inst} />}
        {tissue && fibers.map((g, i) => (
          <mesh key={i} geometry={g}><meshStandardMaterial color={'#f3e6d6'} roughness={0.6} transparent opacity={0.22} /></mesh>
        ))}
      </group>
    );
  };
