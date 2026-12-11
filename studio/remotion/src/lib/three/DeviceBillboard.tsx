import React, {useMemo} from 'react';
import * as THREE from 'three';
import {softShadow} from './Look';

/**
 * The real device plate as a plane in a 3D scene. The shader only *multiplies* light onto the photo
 * (a directional ramp + tint + exposure) and adds a masked light blade, so the hardware is never repainted.
 */
export const DeviceBillboard: React.FC<{
  tex: THREE.Texture; height?: number; exposure?: number; tint?: string; keyFromRight?: number; sweep?: number; opacity?: number; neutralize?: number;
  position?: [number, number, number]; rotationY?: number;
}> = ({tex, height = 1.35, exposure = 1, tint = '#ffffff', keyFromRight = 0, sweep = -1, opacity = 1, position = [0, 0, 0], rotationY = 0, neutralize = 0}) => {
  const mat = useMemo(() => new THREE.ShaderMaterial({
    transparent: true, depthWrite: true, alphaTest: 0.35, toneMapped: false,
    uniforms: {map: {value: tex}, exposure: {value: 1}, tint: {value: new THREE.Color()}, key: {value: 0}, sweep: {value: -1}, opacity: {value: 1}, neutralize: {value: 0}},
    vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
    fragmentShader: `uniform sampler2D map; uniform float exposure; uniform vec3 tint; uniform float key; uniform float sweep; uniform float opacity; uniform float neutralize; varying vec2 vUv;
      void main(){
        vec4 c = texture2D(map, vUv);
        if (c.a < 0.35) discard;
        // c is sRGB-decoded by the texture colorSpace; light it
        float ramp = mix(1.0, 0.55 + 0.75 * smoothstep(0.0, 1.0, vUv.x), key);
        float blade = sweep < -0.5 ? 0.0 : exp(-pow((vUv.x + (1.0 - vUv.y) * 0.25 - (sweep * 1.5 - 0.25)) / 0.06, 2.0));
        float l = dot(c.rgb, vec3(0.2126,0.7152,0.0722)); vec3 base = mix(vec3(l), c.rgb, 0.82);
        // the source photo has an orange studio rim baked onto the white plastic; in a neutral room, pull
        // light, low-to-mid saturation warm pixels toward neutral. Strong orange print (the panels) is kept.
        float mx = max(c.r, max(c.g, c.b)), mn = min(c.r, min(c.g, c.b)); float sat = (mx - mn) / max(mx, 1e-3);
        float warmHue = step(c.b, c.g) * step(c.g, c.r);
        float warmCast = warmHue * smoothstep(0.25, 0.55, l) * (1.0 - smoothstep(0.55, 0.8, sat));
        base = mix(base, vec3(l * 1.04), neutralize * warmCast * 0.85);
        // lift the dark studio backdrop reflections slightly so the plastic reads as lit by a bright room
        base = mix(base, base + vec3(0.06) * (1.0 - smoothstep(0.0, 0.25, l)), neutralize * 0.6);
        vec3 col = base * tint * exposure * ramp + blade * vec3(1.0, 0.93, 0.85) * 0.55 * c.a;
        gl_FragColor = vec4(col, c.a * opacity);
        #include <colorspace_fragment>
      }`,
  }), [tex]);
  mat.uniforms.exposure.value = exposure; mat.uniforms.tint.value.set(tint); mat.uniforms.key.value = keyFromRight;
  mat.uniforms.sweep.value = sweep; mat.uniforms.opacity.value = opacity; mat.uniforms.neutralize.value = neutralize;
  const w = (height * 910) / 1165;
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 0.02]}>
        <planeGeometry args={[w * 0.95, w * 0.55]} />
        <meshBasicMaterial map={softShadow()} transparent opacity={0.95 * opacity} depthWrite={false} />
      </mesh>
      <mesh position={[0, height / 2 - height * 0.045, 0]} material={mat}>
        <planeGeometry args={[w, height]} />
      </mesh>
    </group>
  );
};
