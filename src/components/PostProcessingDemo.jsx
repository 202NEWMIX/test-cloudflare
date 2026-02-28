import React, { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Text } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";

/*
  PostProcessingDemo: 演示 @react-three/postprocessing 后处理特效
  - EffectComposer: 特效合成器
  - Bloom: 辉光/泛光效果
  - Vignette: 暗角效果
*/

function GlowingSphere({ position, color }) {
  const [hovered, setHovered] = useState(false);

  return (
    <mesh
      position={position}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <sphereGeometry args={[1, 32, 32]} />
      <meshStandardMaterial
        color={hovered ? "white" : color}
        emissive={color} // 自发光颜色
        emissiveIntensity={hovered ? 4 : 2} // 自发光强度，配合 Bloom 产生辉光
        toneMapped={false} // 关闭色调映射以获得更亮的颜色
      />
    </mesh>
  );
}

export default function PostProcessingDemo() {
  return (
    <div style={{ width: "100%", height: "100vh" }}>
      <Canvas camera={{ position: [0, 0, 8] }}>
        <color attach="background" args={["#000"]} />
        <ambientLight intensity={0.5} />

        <Text position={[0, 2.5, 0]} fontSize={0.5} color="white">
          Hover over spheres to increase glow
        </Text>

        <GlowingSphere position={[-2, 0, 0]} color="red" />
        <GlowingSphere position={[0, 0, 0]} color="green" />
        <GlowingSphere position={[2, 0, 0]} color="blue" />

        <OrbitControls />

        {/* 后处理特效 */}
        <EffectComposer>
          {/* 辉光效果: luminanceThreshold 决定多亮的像素会产生辉光 */}
          <Bloom luminanceThreshold={1} intensity={1.5} radius={0.4} />
          {/* 暗角效果 */}
          <Vignette eskil={false} offset={0.1} darkness={1.1} />
        </EffectComposer>
      </Canvas>
      <div
        style={{
          position: "absolute",
          top: 20,
          left: 20,
          color: "white",
          pointerEvents: "none",
        }}
      >
        <h2>PostProcessing Demo</h2>
        <p>
          演示 Bloom (辉光) 效果。物体材质的 emissiveIntensity
          超过阈值时会发光。
        </p>
      </div>
    </div>
  );
}
