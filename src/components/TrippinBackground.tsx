'use client';

import { useTrippin } from '@/context/TrippinContext';
import { Plane } from '@react-three/drei';
import { Canvas, useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';

const TrippinShaderMaterial = {
    uniforms: {
        uTime: { value: 0 },
        uResolution: { value: new THREE.Vector2() },
    },
    vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
    fragmentShader: `
    uniform float uTime;
    varying vec2 vUv;

    void main() {
      vec2 uv = vUv;
      float time = uTime * 0.5;

      // Waviness
      uv.x += sin(uv.y * 10.0 + time) * 0.1;
      uv.y += cos(uv.x * 10.0 + time) * 0.1;

      // Color cycling
      float r = sin(uv.x * 10.0 + time) * 0.5 + 0.5;
      float g = sin(uv.y * 8.0 + time + 2.0) * 0.5 + 0.5;
      float b = sin((uv.x + uv.y) * 5.0 + time + 4.0) * 0.5 + 0.5;

      // Psychedelic patterns using distance fields or noise
      float d = length(uv - 0.5);
      float circles = sin(d * 20.0 - time * 2.0);

      vec3 color = vec3(r, g, b);
      color += circles * 0.2;

      gl_FragColor = vec4(color, 1.0);
    }
  `,
};

const ShaderPlane = () => {
    const meshRef = useRef<THREE.Mesh>(null);
    const materialRef = useRef<THREE.ShaderMaterial>(null);

    useFrame((state) => {
        if (materialRef.current) {
            materialRef.current.uniforms.uTime.value = state.clock.getElapsedTime();
        }
    });

    return (
        <Plane args={[100, 100]}>
            <shaderMaterial
                ref={materialRef}
                args={[TrippinShaderMaterial]}
                side={THREE.DoubleSide}
            />
        </Plane>
    );
};

export default function TrippinBackground() {
    const { isTrippin } = useTrippin();

    if (!isTrippin) return null;

    return (
        <div
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100vw',
                height: '100vh',
                zIndex: -1,
                pointerEvents: 'none',
                opacity: 0.8,
            }}
        >
            <Canvas camera={{ position: [0, 0, 5] }}>
                <ShaderPlane />
            </Canvas>
        </div>
    );
}
