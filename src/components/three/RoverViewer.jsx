"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, useProgress } from "@react-three/drei";
import { Suspense, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

// Loaded only when the stage is near the viewport (see RoverStage).
// Optimised derivative (~3 MB, meshopt + WebP textures) of public/irc/roverfinal.glb (22.9 MB).
// The original asset is kept untouched for archival use.
export const ROVER_MODEL_URL = "/irc/roverfinal-web.glb";

function Rover({ onReady }) {
  const gltf = useGLTF(ROVER_MODEL_URL);
  const pivot = useRef(null);
  const spin = useRef(0);

  // Normalise any model to a fixed visual size, centred on the origin.
  const { scale, offset } = useMemo(() => {
    const box = new THREE.Box3().setFromObject(gltf.scene);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    const s = 2.6 / maxDim;
    return { scale: s, offset: center.multiplyScalar(-s) };
  }, [gltf.scene]);

  useEffect(() => {
    onReady?.();
  }, [onReady]);

  useFrame((state, delta) => {
    const group = pivot.current;
    if (!group) return;
    spin.current += delta * 0.12;
    const targetY = spin.current + state.pointer.x * 0.5;
    const targetX = -state.pointer.y * 0.1;
    group.rotation.y = THREE.MathUtils.damp(group.rotation.y, targetY, 4, delta);
    group.rotation.x = THREE.MathUtils.damp(group.rotation.x, targetX, 4, delta);
  });

  return (
    <group ref={pivot}>
      <group scale={scale} position={offset}>
        <primitive object={gltf.scene} />
      </group>
    </group>
  );
}

function LoadingLabel() {
  const { progress, active } = useProgress();
  if (!active) return null;
  return (
    <div className="glass glass-pill pointer-events-none absolute bottom-4 left-4 px-3 py-1.5 font-mono text-[0.7rem] text-silver">
      Loading rover model · {Math.round(progress)}%
    </div>
  );
}

export default function RoverViewer({ onReady, onError }) {
  return (
    <div className="absolute inset-0">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.4, 4.4], fov: 32 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener("webglcontextlost", (event) => {
            event.preventDefault();
            onError?.();
          });
        }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.55} />
        <directionalLight position={[4, 6, 5]} intensity={2.4} color="#e6f5ff" />
        <directionalLight position={[-5, 2, -4]} intensity={1.3} color="#8fb8ff" />
        <pointLight position={[0, -1.6, 2.5]} intensity={0.9} color="#62e4ff" distance={8} />
        <Suspense fallback={null}>
          <Rover onReady={onReady} />
        </Suspense>
      </Canvas>
      <LoadingLabel />
    </div>
  );
}
