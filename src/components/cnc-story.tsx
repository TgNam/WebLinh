"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera } from "@react-three/drei";
import { useEffect, useRef, useState } from "react";
import type { Mesh, PerspectiveCamera as ThreePerspectiveCamera } from "three";

 type StageId = "billet" | "setup" | "rough" | "finish" | "drill" | "inspect" | "complete";

type Stage = {
  id: StageId;
  index: string;
  title: string;
  description: string;
  output: string;
  machine: string;
};

const stages: Stage[] = [
  { id: "billet", index: "01", title: "Phôi theo bản vẽ", description: "Vật liệu được xác nhận theo bản vẽ trước khi đưa lên máy.", output: "Phôi / xác nhận", machine: "Chuẩn bị" },
  { id: "setup", index: "02", title: "Gá đặt", description: "Điểm chuẩn được xác lập để mọi kích thước có cùng gốc đo.", output: "Mặt chuẩn A", machine: "Phay CNC 3 trục" },
  { id: "rough", index: "03", title: "Phay thô", description: "Dao lấy phần vật liệu lớn theo biên dạng đã thống nhất.", output: "Lấy vật liệu", machine: "Phay CNC" },
  { id: "finish", index: "04", title: "Phay tinh", description: "Mặt lắp ghép và hốc chức năng được hoàn thiện theo bản vẽ.", output: "Dung sai / ±0.01 mm", machine: "Phay CNC" },
  { id: "drill", index: "05", title: "Gia công chi tiết", description: "Các vị trí lỗ, ren hoặc công đoạn đặc thù được hoàn thiện theo yêu cầu.", output: "Theo bản vẽ", machine: "Phay / EDM" },
  { id: "inspect", index: "06", title: "Đo kiểm", description: "Kích thước quan trọng được đối chiếu trước khi chi tiết rời xưởng.", output: "Báo cáo theo yêu cầu", machine: "QC / CMM / VMM" },
  { id: "complete", index: "07", title: "Sẵn sàng bàn giao", description: "Chi tiết hoàn thiện, sạch ba via và có kết luận kiểm tra để bàn giao.", output: "Pass / PROTECH", machine: "Bàn giao" },
];

const stageNumber = (id: StageId) => stages.findIndex((stage) => stage.id === id);

function Metal({ color, roughness = 0.28, metalness = 0.8 }: { color: string; roughness?: number; metalness?: number }) {
  return <meshStandardMaterial color={color} metalness={metalness} roughness={roughness} />;
}

function MachineFrame() {
  return <group>
    <mesh position={[0, -0.18, 0]} receiveShadow><boxGeometry args={[7.5, 0.3, 4.8]} /><Metal color="#171d21" roughness={0.42} metalness={0.65} /></mesh>
    <mesh position={[0, 0.04, 0]}><boxGeometry args={[7.1, 0.08, 4.35]} /><Metal color="#3b464c" roughness={0.35} metalness={0.65} /></mesh>
    <mesh position={[0, 3.25, -1.85]}><boxGeometry args={[6.5, 0.14, 0.18]} /><Metal color="#263138" roughness={0.35} metalness={0.7} /></mesh>
    <mesh position={[-3.05, 1.55, -1.85]}><boxGeometry args={[0.16, 3.15, 0.18]} /><Metal color="#263138" roughness={0.35} metalness={0.7} /></mesh>
    <mesh position={[3.05, 1.55, -1.85]}><boxGeometry args={[0.16, 3.15, 0.18]} /><Metal color="#263138" roughness={0.35} metalness={0.7} /></mesh>
    <mesh position={[-3.05, 1.55, 1.85]}><boxGeometry args={[0.16, 3.15, 0.18]} /><Metal color="#263138" roughness={0.35} metalness={0.7} /></mesh>
    <mesh position={[3.05, 1.55, 1.85]}><boxGeometry args={[0.16, 3.15, 0.18]} /><Metal color="#263138" roughness={0.35} metalness={0.7} /></mesh>
    <mesh position={[0, 1.58, -1.94]}><boxGeometry args={[5.9, 2.85, 0.05]} /><meshStandardMaterial color="#11171b" metalness={0.25} roughness={0.2} transparent opacity={0.64} /></mesh>
    <mesh position={[0, 2.92, -1.95]}><boxGeometry args={[5.95, 0.06, 0.08]} /><meshStandardMaterial color="#c4501c" metalness={0.65} roughness={0.24} /></mesh>
    <mesh position={[0, 0.25, 1.05]}><boxGeometry args={[5.9, 0.07, 1.1]} /><Metal color="#20292f" roughness={0.4} metalness={0.6} /></mesh>
  </group>;
}

function Vise({ visible }: { visible: boolean }) {
  return <group visible={visible} position={[0, 0.27, 0.1]}>
    <mesh position={[0, 0.11, 0]}><boxGeometry args={[2.65, 0.18, 1.9]} /><Metal color="#4d5a61" /></mesh>
    <mesh position={[-1.02, 0.48, 0]}><boxGeometry args={[0.25, 0.7, 1.7]} /><Metal color="#c4501c" roughness={0.25} /></mesh>
    <mesh position={[1.02, 0.48, 0]}><boxGeometry args={[0.25, 0.7, 1.7]} /><Metal color="#c4501c" roughness={0.25} /></mesh>
    <mesh position={[0, 0.37, 0]}><boxGeometry args={[1.75, 0.14, 1.5]} /><Metal color="#68757c" roughness={0.25} /></mesh>
    <mesh position={[0, 0.2, 1.03]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.1, 0.1, 1.8, 16]} /><Metal color="#c1c8c9" roughness={0.18} /></mesh>
  </group>;
}

function Workpiece({ progress }: { progress: number }) {
  const raw = progress === 0;
  const machined = progress >= 2;
  const drilled = progress >= 4;
  const complete = progress >= 6;
  const bodyColor = raw ? "#aab6b7" : complete ? "#e0e5e2" : "#a9b4b5";
  return <group position={[0, 0.9, 0]}>
    <mesh position={[0, raw ? 0.58 : 0.48, 0]} castShadow scale={raw ? [1, 1, 1] : [0.92, 1, 0.92]}>
      <boxGeometry args={raw ? [2.35, 0.9, 1.55] : [2.35, 0.72, 1.55]} /><Metal color={bodyColor} roughness={0.2} metalness={0.9} />
    </mesh>
    {machined && <>
      <mesh position={[0, 0.88, -0.02]} castShadow><boxGeometry args={[1.72, 0.18, 1.1]} /><Metal color={bodyColor} roughness={0.18} metalness={0.92} /></mesh>
      <mesh position={[0, 0.69, 0.72]}><boxGeometry args={[1.7, 0.24, 0.12]} /><Metal color="#7f8c8f" roughness={0.23} /></mesh>
      <mesh position={[0, 0.69, -0.72]}><boxGeometry args={[1.7, 0.24, 0.12]} /><Metal color="#7f8c8f" roughness={0.23} /></mesh>
    </>}
    {drilled && [-0.68, 0.68].map((x) => [-0.42, 0.42].map((z) => <mesh key={`${x}-${z}`} position={[x, 0.94, z]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.13, 0.13, 0.06, 24]} /><meshStandardMaterial color="#151b1f" metalness={0.85} roughness={0.22} /></mesh>))}
    {complete && <mesh position={[0, 1.02, 0]}><boxGeometry args={[1.15, 0.08, 0.62]} /><Metal color="#d9dfdc" roughness={0.14} metalness={0.95} /></mesh>}
  </group>;
}

function MillingHead({ active }: { active: boolean }) {
  const spindle = useRef<Mesh>(null);
  useFrame((_, delta) => {
    if (active && spindle.current) spindle.current.rotation.y += delta * 9;
  });
  return <group position={[0, 2.62, 0.15]}>
    <mesh position={[0, 0.2, -1.52]}><boxGeometry args={[1.65, 0.5, 0.35]} /><Metal color="#404c53" roughness={0.32} /></mesh>
    <mesh position={[0, -0.12, -0.9]}><boxGeometry args={[0.82, 0.75, 0.7]} /><Metal color="#56646a" roughness={0.25} /></mesh>
    <mesh ref={spindle} position={[0, -0.75, 0]}><cylinderGeometry args={[0.13, 0.13, 0.72, 16]} /><Metal color="#d5dcda" roughness={0.13} metalness={0.95} /></mesh>
    <mesh position={[0, -1.2, 0]}><cylinderGeometry args={[0.2, 0.1, 0.28, 12]} /><Metal color="#e17038" roughness={0.2} /></mesh>
  </group>;
}

function DrillHead({ active }: { active: boolean }) {
  const drill = useRef<Mesh>(null);
  useFrame((_, delta) => {
    if (active && drill.current) drill.current.rotation.y += delta * 12;
  });
  return <group position={[0.7, 2.66, 0.1]} visible={active}>
    <mesh position={[0, 0, -1.5]}><boxGeometry args={[1.1, 0.42, 0.3]} /><Metal color="#4a575e" /></mesh>
    <mesh position={[0, -0.55, 0]}><cylinderGeometry args={[0.17, 0.17, 0.55, 16]} /><Metal color="#c3cbca" metalness={0.95} roughness={0.13} /></mesh>
    <mesh ref={drill} position={[0, -0.98, 0]}><coneGeometry args={[0.14, 0.35, 16]} /><Metal color="#e17038" roughness={0.18} /></mesh>
  </group>;
}

function InspectionArm({ visible }: { visible: boolean }) {
  return <group visible={visible} position={[2.1, 0.25, 0.05]}>
    <mesh position={[0, 0.18, 0]}><boxGeometry args={[1.25, 0.15, 1.2]} /><Metal color="#3b474d" /></mesh>
    <mesh position={[0, 1.0, 0]}><boxGeometry args={[0.08, 1.5, 0.08]} /><Metal color="#e17038" roughness={0.18} /></mesh>
    <mesh position={[0.35, 1.72, 0]} rotation={[0, 0, -0.22]}><boxGeometry args={[0.82, 0.09, 0.09]} /><Metal color="#e17038" roughness={0.18} /></mesh>
    <mesh position={[0.62, 1.48, 0]}><sphereGeometry args={[0.12, 16, 16]} /><Metal color="#e9efec" roughness={0.12} metalness={0.95} /></mesh>
  </group>;
}

function Chips({ visible }: { visible: boolean }) {
  return <group visible={visible} position={[0, 0.25, 0]}>
    {[-1.4, -0.9, -0.35, 0.55, 1.1, 1.48].map((x, index) => <mesh key={x} position={[x, 0.04 + (index % 2) * 0.04, 1.45]} rotation={[0, index * 0.7, 0]}><boxGeometry args={[0.16, 0.03, 0.36]} /><meshStandardMaterial color="#c4501c" metalness={0.7} roughness={0.24} /></mesh>)}
  </group>;
}

function CameraZoom({ zoomLevel }: { zoomLevel: number }) {
  const camera = useRef<ThreePerspectiveCamera>(null);
  useFrame((_, delta) => {
    if (!camera.current) return;
    const targetZoom = 1 + zoomLevel * 0.22;
    camera.current.zoom += (targetZoom - camera.current.zoom) * Math.min(delta * 5, 1);
    camera.current.updateProjectionMatrix();
  });
  return <PerspectiveCamera ref={camera} makeDefault position={[6.8, 4.6, 7.5]} fov={35} />;
}

function CncScene({ activeStage, autoPlay, zoomLevel }: { activeStage: StageId; autoPlay: boolean; zoomLevel: number }) {
  const progress = stageNumber(activeStage);
  const cutting = progress === 2 || progress === 3;
  return <>
    <ambientLight intensity={1.15} />
    <directionalLight position={[4, 8, 5]} intensity={3.4} castShadow />
    <pointLight position={[-4, 3, 2]} color="#c4501c" intensity={9} distance={10} />
    <pointLight position={[4, 2, -3]} color="#9eb0b5" intensity={4} distance={8} />
    <MachineFrame />
    <Vise visible={progress >= 1} />
    <Workpiece progress={progress} />
    <MillingHead active={cutting && autoPlay} />
    <DrillHead active={progress === 4 && autoPlay} />
    <InspectionArm visible={progress >= 5} />
    <Chips visible={progress >= 2 && progress <= 3} />
    <CameraZoom zoomLevel={zoomLevel} />
    <OrbitControls enablePan={false} minDistance={4.5} maxDistance={10} target={[0, 1.05, 0]} enableDamping dampingFactor={0.08} autoRotate={autoPlay} autoRotateSpeed={0.35} />
  </>;
}

export function CncStory() {
  const [activeStage, setActiveStage] = useState<StageId>("billet");
  const [autoPlay, setAutoPlay] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [inView, setInView] = useState(true);
  const [zoomLevel, setZoomLevel] = useState(0);
  const storyRef = useRef<HTMLDivElement>(null);
  const active = stages.find((stage) => stage.id === activeStage) ?? stages[0];

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => { setReducedMotion(media.matches); if (media.matches) setAutoPlay(false); };
    updateMotion();
    media.addEventListener("change", updateMotion);
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.05 });
    if (storyRef.current) observer.observe(storyRef.current);
    return () => { media.removeEventListener("change", updateMotion); observer.disconnect(); };
  }, []);

  useEffect(() => {
    if (!autoPlay || reducedMotion) return;
    const timer = window.setInterval(() => setActiveStage((current) => stages[(stageNumber(current) + 1) % stages.length].id), 4500);
    return () => window.clearInterval(timer);
  }, [autoPlay, reducedMotion]);

  const selectStage = (id: StageId) => { setActiveStage(id); setAutoPlay(false); };
  const fallback = <div className="cnc-fallback" aria-label="Mô phỏng quy trình CNC, đã tắt chuyển động"><span>{active.index} / {active.title.toLowerCase()}</span></div>;

  return <div ref={storyRef} className="cnc-interactive" aria-label="Mô phỏng tương tác biến đổi từ phôi nhôm thành chi tiết hoàn thiện">
    <div className="cnc-canvas">
      {reducedMotion ? fallback : <Canvas shadows dpr={[1, 1.5]} frameloop={inView ? "always" : "never"} fallback={fallback}><CncScene activeStage={activeStage} autoPlay={autoPlay} zoomLevel={zoomLevel} /></Canvas>}
    </div>
    <div className="cnc-scene-label">KIM CNC / MANUFACTURING JOURNEY</div>
    <div className="scene-machine-status"><span>MÁY</span><strong>{active.machine}</strong><i className={autoPlay ? "is-running" : ""} aria-hidden="true" /></div>
    <div className="scene-zoom-controls" aria-label="Điều khiển góc nhìn">
      <button type="button" onClick={() => setZoomLevel((value) => Math.max(0, value - 1))} aria-label="Thu nhỏ">−</button>
      <span>ZOOM {zoomLevel + 1}/3</span>
      <button type="button" onClick={() => setZoomLevel((value) => Math.min(2, value + 1))} aria-label="Phóng to">＋</button>
    </div>
    <div className="scene-stage-controls" aria-label="Chọn công đoạn">
      {stages.map((stage) => <button className={stage.id === activeStage ? "is-active" : ""} type="button" key={stage.id} onClick={() => selectStage(stage.id)}><span>{stage.index}</span>{stage.title}</button>)}
    </div>
    <div className="scene-readout"><span className="scene-readout-kicker">CÔNG ĐOẠN {active.index}</span><strong>{active.title}</strong><span>{active.description}</span><b>{active.output}</b></div>
    <div className="scene-instructions">Kéo để xoay · Cuộn để zoom · Chọn công đoạn để xem biến đổi</div>
    <button className="scene-auto-toggle" type="button" aria-pressed={autoPlay} onClick={() => setAutoPlay((value) => !value)}>{autoPlay ? "Đang chạy · Tạm dừng" : "Chạy toàn bộ quy trình"}</button>
  </div>;
}
