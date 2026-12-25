"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import type { Mesh } from "three";

function AluminumBlock() {
  const mesh = useRef<Mesh>(null);
  useFrame(({ clock }) => {
    if (mesh.current) {
      mesh.current.rotation.y = clock.getElapsedTime() * 0.18;
      mesh.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.3) * 0.08;
    }
  });
  return <mesh ref={mesh} castShadow><boxGeometry args={[2.7, 1.5, 1.8]} /><meshStandardMaterial color="#b8c0c2" metalness={0.82} roughness={0.24} /></mesh>;
}

export function CncStory() {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [inView, setInView] = useState(true);
  const storyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReducedMotion(media.matches);
    updateMotion();
    media.addEventListener("change", updateMotion);
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.05 });
    if (storyRef.current) observer.observe(storyRef.current);
    return () => { media.removeEventListener("change", updateMotion); observer.disconnect(); };
  }, []);

  if (reducedMotion) return <div className="cnc-fallback" aria-label="Minh họa khối nhôm, đã tắt chuyển động"><span>khối nhôm / 01</span></div>;
  return <div ref={storyRef} className="cnc-canvas" aria-label="Mô phỏng khối nhôm trong quy trình gia công CNC" role="img"><Canvas camera={{ position: [3.8, 2.6, 4.5], fov: 38 }} dpr={[1, 1.5]} frameloop={inView ? "always" : "never"}><ambientLight intensity={1.2} /><directionalLight position={[4, 5, 3]} intensity={3} /><pointLight position={[-4, 1, -3]} color="#c4501c" intensity={7} distance={8} /><AluminumBlock /></Canvas><div className="cnc-scene-label">01 / phôi nhôm · đang gá</div></div>;
}
