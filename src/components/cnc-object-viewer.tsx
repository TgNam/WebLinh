"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

export type ObjectVariant = "housing" | "fixture" | "shaft" | "flange" | "inspect";

type ViewerProps = { variant: ObjectVariant; code?: string; className?: string };

function Metal({ color, metalness = 0.84, roughness = 0.2 }: { color: string; metalness?: number; roughness?: number }) {
  return <meshStandardMaterial color={color} metalness={metalness} roughness={roughness} />;
}

function HousingModel() {
  return <group rotation={[0, -0.25, 0]}>
    <mesh position={[0, 0.38, 0]} castShadow><boxGeometry args={[2.8, 0.82, 1.95]} /><Metal color="#aeb9b8" /></mesh>
    <mesh position={[0, 0.87, 0]} castShadow><boxGeometry args={[2.25, 0.18, 1.45]} /><Metal color="#dce3e0" roughness={0.14} /></mesh>
    <mesh position={[0, 0.62, 0.92]}><boxGeometry args={[2.1, 0.25, 0.12]} /><Metal color="#738085" roughness={0.24} /></mesh>
    <mesh position={[0, 0.62, -0.92]}><boxGeometry args={[2.1, 0.25, 0.12]} /><Metal color="#738085" roughness={0.24} /></mesh>
    {[-0.88, 0.88].map((x) => [-0.54, 0.54].map((z) => <mesh key={`${x}-${z}`} position={[x, 0.98, z]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.14, 0.14, 0.08, 24]} /><Metal color="#151b1f" roughness={0.25} /></mesh>))}
    <mesh position={[0, 0.99, 0]}><boxGeometry args={[1.15, 0.08, 0.7]} /><Metal color="#e17038" roughness={0.2} /></mesh>
  </group>;
}

function FixtureModel() {
  return <group rotation={[0, -0.2, 0]}>
    <mesh position={[0, 0.08, 0]}><boxGeometry args={[3.8, 0.18, 2.4]} /><Metal color="#3d4a50" /></mesh>
    <mesh position={[0, 0.4, 0]} castShadow><boxGeometry args={[2.1, 0.48, 1.3]} /><Metal color="#b9c2c0" /></mesh>
    {[-1.35, 1.35].map((x) => <group key={x} position={[x, 0.5, 0]}>
      <mesh><boxGeometry args={[0.2, 0.82, 1.65]} /><Metal color="#c4501c" roughness={0.24} /></mesh>
      <mesh position={[x < 0 ? 0.26 : -0.26, 0.42, 0]} rotation={[0, 0, x < 0 ? -0.2 : 0.2]}><boxGeometry args={[0.58, 0.1, 0.12]} /><Metal color="#dfe5e2" roughness={0.15} /></mesh>
    </group>)}
    {[-0.7, 0.7].map((x) => <mesh key={x} position={[x, 0.7, 0]}><cylinderGeometry args={[0.13, 0.13, 0.18, 20]} /><Metal color="#e17038" roughness={0.22} /> </mesh>)}
  </group>;
}

function ShaftModel() {
  return <group rotation={[Math.PI / 2, 0.15, 0]}>
    <mesh castShadow><cylinderGeometry args={[0.58, 0.58, 3.15, 32]} /><Metal color="#b5c0be" /></mesh>
    <mesh position={[0, 1.05, 0]}><cylinderGeometry args={[0.74, 0.74, 0.34, 32]} /><Metal color="#dce3e0" roughness={0.15} /></mesh>
    <mesh position={[0, -1.05, 0]}><cylinderGeometry args={[0.43, 0.43, 0.34, 32]} /><Metal color="#7a878a" roughness={0.24} /></mesh>
    <mesh position={[0, 0.55, 0]}><cylinderGeometry args={[0.64, 0.64, 0.08, 32]} /><Metal color="#e17038" roughness={0.2} /></mesh>
    <mesh position={[0, -0.55, 0]}><cylinderGeometry args={[0.64, 0.64, 0.08, 32]} /><Metal color="#e17038" roughness={0.2} /></mesh>
  </group>;
}

function FlangeModel() {
  return <group rotation={[0.2, -0.35, 0]}>
    <mesh castShadow><cylinderGeometry args={[1.45, 1.45, 0.3, 32]} /><Metal color="#b9c3c0" /></mesh>
    <mesh position={[0, 0.28, 0]}><cylinderGeometry args={[0.68, 0.68, 0.42, 32]} /><Metal color="#dce3e0" roughness={0.14} /></mesh>
    <mesh position={[0, -0.24, 0]}><cylinderGeometry args={[0.78, 0.78, 0.18, 32]} /><Metal color="#7c898c" roughness={0.22} /></mesh>
    {Array.from({ length: 6 }, (_, index) => { const angle = index * Math.PI / 3; return <mesh key={index} position={[Math.cos(angle) * 0.92, 0.19, Math.sin(angle) * 0.92]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.12, 0.12, 0.08, 20]} /><Metal color="#151b1f" roughness={0.25} /></mesh>; })}
  </group>;
}

function InspectModel() {
  return <group>
    <mesh position={[0, -0.08, 0]}><boxGeometry args={[4.5, 0.18, 2.8]} /><Metal color="#3d4a50" /></mesh>
    <mesh position={[-1.5, 1.05, -0.55]}><boxGeometry args={[0.1, 2.2, 0.1]} /><Metal color="#e17038" roughness={0.2} /></mesh>
    <mesh position={[1.5, 1.05, -0.55]}><boxGeometry args={[0.1, 2.2, 0.1]} /><Metal color="#e17038" roughness={0.2} /></mesh>
    <mesh position={[0, 2.1, -0.55]}><boxGeometry args={[3.1, 0.1, 0.1]} /><Metal color="#e17038" roughness={0.2} /></mesh>
    <mesh position={[0, 0.38, 0]} castShadow><boxGeometry args={[1.8, 0.55, 1.2]} /><Metal color="#d5ddda" roughness={0.16} /></mesh>
    <mesh position={[0.55, 1.0, -0.55]} rotation={[0, 0, -0.2]}><boxGeometry args={[1.15, 0.07, 0.07]} /><Metal color="#edf2ef" roughness={0.12} /></mesh>
    <mesh position={[0.82, 0.82, 0]}><sphereGeometry args={[0.12, 18, 18]} /><Metal color="#c4501c" roughness={0.2} /></mesh>
  </group>;
}

function ObjectScene({ variant }: { variant: ObjectVariant }) {
  return <>
    <ambientLight intensity={1.2} />
    <directionalLight position={[4, 7, 5]} intensity={3.3} castShadow />
    <pointLight position={[-3, 2, 2]} color="#c4501c" intensity={7} distance={8} />
    <pointLight position={[3, 1, -2]} color="#9eb0b5" intensity={3} distance={7} />
    {variant === "housing" ? <HousingModel /> : variant === "fixture" ? <FixtureModel /> : variant === "shaft" ? <ShaftModel /> : variant === "flange" ? <FlangeModel /> : <InspectModel />}
    <OrbitControls enablePan={false} minDistance={3.2} maxDistance={8} target={[0, 0.45, 0]} enableDamping dampingFactor={0.08} />
  </>;
}

export function CncObjectViewer({ variant, code = "3D VIEW", className = "" }: ViewerProps) {
  return <div className={`cnc-object-viewer ${className}`}>
    <Canvas shadows camera={{ position: [4.8, 3.4, 5.5], fov: 38 }} dpr={[1, 1.5]} fallback={<div className="cnc-fallback"><span>{code}</span></div>}><ObjectScene variant={variant} /></Canvas>
    <div className="object-viewer-label"><span>{code}</span><b>3D / INTERACTIVE</b></div>
    <div className="object-viewer-hint">Kéo để xoay · cuộn để zoom</div>
  </div>;
}
