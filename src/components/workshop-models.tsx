"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useState } from "react";

 type ModelId = "mill" | "fixture" | "inspect";

const models: Record<ModelId, { label: string; title: string; detail: string }> = {
  mill: { label: "01 / VMC", title: "Trung tâm phay", detail: "Trục chính, bàn máy và phôi được bố trí cho chi tiết dạng khối." },
  fixture: { label: "02 / SETUP", title: "Bàn gá", detail: "Mặt chuẩn và cơ cấu kẹp giữ hình học ổn định trong suốt chu trình." },
  inspect: { label: "03 / CMM", title: "Trạm đo kiểm", detail: "Đầu đo đi qua các điểm quan trọng để đối chiếu với bản vẽ." },
};

function Material({ color, metalness = 0.7, roughness = 0.3 }: { color: string; metalness?: number; roughness?: number }) {
  return <meshStandardMaterial color={color} metalness={metalness} roughness={roughness} />;
}

function MillModel() {
  return <group>
    <mesh position={[0, -0.15, 0]}><boxGeometry args={[5.8, 0.28, 3.6]} /><Material color="#20282d" /></mesh>
    <mesh position={[0, 2.25, -1.35]}><boxGeometry args={[4.8, 0.16, 0.18]} /><Material color="#56646a" /></mesh>
    <mesh position={[-2.25, 1.1, -1.35]}><boxGeometry args={[0.16, 2.4, 0.18]} /><Material color="#56646a" /></mesh>
    <mesh position={[2.25, 1.1, -1.35]}><boxGeometry args={[0.16, 2.4, 0.18]} /><Material color="#56646a" /></mesh>
    <mesh position={[0, 0.08, 0]}><boxGeometry args={[3.4, 0.18, 2.1]} /><Material color="#778488" roughness={0.24} /></mesh>
    <mesh position={[0, 0.42, 0]}><boxGeometry args={[1.65, 0.28, 1.1]} /><Material color="#d3dbd8" metalness={0.9} roughness={0.18} /></mesh>
    <mesh position={[-0.8, 0.7, 0]}><boxGeometry args={[0.14, 0.58, 1.25]} /><Material color="#c4501c" roughness={0.24} /></mesh>
    <mesh position={[0.8, 0.7, 0]}><boxGeometry args={[0.14, 0.58, 1.25]} /><Material color="#c4501c" roughness={0.24} /></mesh>
    <mesh position={[0, 1.5, 0]}><cylinderGeometry args={[0.18, 0.18, 0.95, 18]} /><Material color="#dce3e0" metalness={0.94} roughness={0.13} /></mesh>
    <mesh position={[0, 1.98, 0]}><boxGeometry args={[1.2, 0.3, 0.9]} /><Material color="#e17038" roughness={0.23} /></mesh>
  </group>;
}

function FixtureModel() {
  return <group rotation={[0, -0.18, 0]}>
    <mesh position={[0, 0, 0]}><boxGeometry args={[4.8, 0.22, 2.9]} /><Material color="#3d4a50" /></mesh>
    <mesh position={[0, 0.32, 0]}><boxGeometry args={[2.5, 0.42, 1.55]} /><Material color="#aeb9b8" metalness={0.9} roughness={0.18} /></mesh>
    {[-1.65, 1.65].map((x) => <group key={x} position={[x, 0.48, 0]}>
      <mesh><boxGeometry args={[0.22, 0.82, 2.05]} /><Material color="#c4501c" roughness={0.22} /></mesh>
      <mesh position={[x < 0 ? 0.28 : -0.28, 0.55, 0]} rotation={[0, 0, x < 0 ? -0.28 : 0.28]}><boxGeometry args={[0.72, 0.12, 0.16]} /><Material color="#d9e0dd" metalness={0.9} roughness={0.16} /></mesh>
    </group>)}
    {[-0.8, 0.8].map((x) => <mesh key={x} position={[x, 0.62, 0]}><cylinderGeometry args={[0.16, 0.16, 0.18, 20]} /><Material color="#e17038" roughness={0.2} /></mesh>)}
    <mesh position={[0, 0.78, 0]}><boxGeometry args={[1.65, 0.15, 0.98]} /><Material color="#dce3e0" metalness={0.9} roughness={0.16} /></mesh>
  </group>;
}

function InspectModel() {
  return <group position={[0, -0.05, 0]}>
    <mesh position={[0, 0, 0]}><boxGeometry args={[5.3, 0.2, 3.2]} /><Material color="#3d4a50" /></mesh>
    <mesh position={[-1.8, 1.25, -0.7]}><boxGeometry args={[0.12, 2.5, 0.12]} /><Material color="#e17038" roughness={0.2} /></mesh>
    <mesh position={[1.8, 1.25, -0.7]}><boxGeometry args={[0.12, 2.5, 0.12]} /><Material color="#e17038" roughness={0.2} /></mesh>
    <mesh position={[0, 2.45, -0.7]}><boxGeometry args={[3.72, 0.12, 0.12]} /><Material color="#e17038" roughness={0.2} /></mesh>
    <mesh position={[0, 0.46, 0]}><boxGeometry args={[1.8, 0.58, 1.2]} /><Material color="#d7dfdc" metalness={0.92} roughness={0.16} /></mesh>
    <mesh position={[0.65, 1.1, -0.7]} rotation={[0, 0, -0.2]}><boxGeometry args={[1.4, 0.08, 0.08]} /><Material color="#d9e0dd" metalness={0.94} roughness={0.12} /></mesh>
    <mesh position={[0.98, 0.92, 0]}><sphereGeometry args={[0.13, 18, 18]} /><Material color="#c4501c" roughness={0.2} /></mesh>
  </group>;
}

export function WorkshopModels({ initialView = "mill" }: { initialView?: ModelId }) {
  const [activeId, setActiveId] = useState<ModelId>(initialView);
  const active = models[activeId];
  return <div className="workshop-models">
    <div className="workshop-model-viewport">
      <Canvas shadows camera={{ position: [5.7, 4, 6.2], fov: 37 }} dpr={[1, 1.5]} fallback={<div className="cnc-fallback"><span>{active.label}</span></div>}>
        <ambientLight intensity={1.2} />
        <directionalLight position={[4, 7, 5]} intensity={3.2} castShadow />
        <pointLight position={[-3, 2, 2]} color="#c4501c" intensity={6} distance={8} />
        {activeId === "mill" ? <MillModel /> : activeId === "fixture" ? <FixtureModel /> : <InspectModel />}
        <OrbitControls enablePan={false} minDistance={4.5} maxDistance={9} target={[0, 0.8, 0]} enableDamping dampingFactor={0.08} />
      </Canvas>
      <div className="workshop-model-hint">Kéo để xoay mô hình · Cuộn để phóng to</div>
    </div>
    <div className="workshop-model-info">
      <div className="workshop-model-tabs" role="list" aria-label="Chọn mô hình xưởng">
        {(Object.keys(models) as ModelId[]).map((id) => <button className={id === activeId ? "is-active" : ""} type="button" role="listitem" key={id} onClick={() => setActiveId(id)}><span>{models[id].label}</span>{models[id].title}</button>)}
      </div>
      <div className="workshop-model-readout" aria-live="polite"><span>{active.label}</span><strong>{active.title}</strong><p>{active.detail}</p></div>
    </div>
  </div>;
}
