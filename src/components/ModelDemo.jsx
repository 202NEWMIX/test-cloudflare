import React from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stage, Gltf } from "@react-three/drei";

/*
  ModelDemo: 演示 GLB 模型加载
  - Gltf: Drei 提供的快速加载 GLB/GLTF 组件
  - Stage: 一个辅助组件，自动设置环境光、阴影和居中模型
*/

export default function ModelDemo() {
  return (
    <div style={{ width: "100%", height: "100vh" }}>
      <Canvas shadows camera={{ position: [0, 0, 10], fov: 50 }}>
        <color attach="background" args={["#f0f0f0"]} />

        {/* Stage 会自动处理光照、阴影并将模型居中 */}
        <Stage environment="city" intensity={0.6}>
          <Gltf src="./models/low_poly_mccree-transformed.glb" />
        </Stage>

        <OrbitControls makeDefault />
      </Canvas>
      <div
        style={{
          position: "absolute",
          top: 20,
          left: 20,
          color: "black",
          pointerEvents: "none",
        }}
      >
        <h2>Model Demo</h2>
        <p>加载 GLB 模型 (low_poly_mccree-transformed.glb)</p>
      </div>
    </div>
  );
}
