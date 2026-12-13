"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, useProgress } from "@react-three/drei";
import { Suspense, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

// Loaded only when the stage is near the viewport (see RoverStage).
// Optimised derivative (~3 MB, meshopt + WebP textures) of public/irc/roverfinal.glb (22.9 MB).
// The original asset is kept untouched for archival use.
export const ROVER_MODEL_URL = "/irc/roverfinal-web.glb";

function Rover({ onReady, scrollProgressRef }) {
  const gltf = useGLTF(ROVER_MODEL_URL);
  const pivot = useRef(null);
  const spin = useRef(-0.35);

  // Normalise any model to a fixed visual size, centred on the origin.
  const { scale, offset } = useMemo(() => {
    const box = new THREE.Box3().setFromObject(gltf.scene);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    const s = 3.0 / maxDim;
    return { scale: s, offset: center.multiplyScalar(-s) };
  }, [gltf.scene]);

  useEffect(() => {
    onReady?.();
  }, [onReady]);

  const reducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useFrame((state, delta) => {
    const group = pivot.current;
    if (!group) return;

    const p = scrollProgressRef?.current ?? 0;
    // Scroll-driven hero motion: turn the rover as the user scrolls.
    const scrollYaw = p * Math.PI * 1.15;
    const scrollPitch = p * -0.22;
    const scrollLift = p * 0.28;
    const scrollDrift = p * 0.18;

    if (!reducedMotion) {
      spin.current += delta * 0.1;
    }
    const pointerX = reducedMotion ? 0 : state.pointer.x * 0.45;
    const pointerY = reducedMotion ? 0 : state.pointer.y * 0.08;
    const targetY = spin.current + scrollYaw + pointerX;
    const targetX = scrollPitch - pointerY;
    const targetYPos = scrollLift;
    const targetXPos = scrollDrift;

    group.rotation.y = THREE.MathUtils.damp(group.rotation.y, targetY, 3.5, delta);
    group.rotation.x = THREE.MathUtils.damp(group.rotation.x, targetX, 3.5, delta);
    group.position.y = THREE.MathUtils.damp(group.position.y, targetYPos, 3, delta);
    group.position.x = THREE.MathUtils.damp(group.position.x, targetXPos, 3, delta);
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

export default function RoverViewer({ onReady, onError, scrollProgressRef }) {
  return (
    <div className="absolute inset-0">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.35, 4.6], fov: 32 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener("webglcontextlost", (event) => {
            // Prevent the default crash; a transient context loss shouldn't
            // permanently replace the 3D model with the poster fallback.
            event.preventDefault();
          });
        }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[4, 6, 5]} intensity={2.8} color="#e6f5ff" />
        <directionalLight position={[-5, 2, -4]} intensity={1.4} color="#8fb8ff" />
        <pointLight position={[0, -1.6, 2.5]} intensity={1.0} color="#62e4ff" distance={8} />
        <Suspense fallback={null}>
          <Rover onReady={onReady} scrollProgressRef={scrollProgressRef} />
        </Suspense>
      </Canvas>
      <LoadingLabel />
    </div>
  );
}
