import React from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment, ContactShadows } from "@react-three/drei";
import { useControls, folder } from "leva";

/*
  LevaDemo: 演示 leva GUI 控制面板
  
  Q: Leva 是能控制场景上的所有元素吗？
  A: Leva 本身不能"自动"控制所有元素。它是一个数据面板，你需要：
     1. 使用 useControls 定义数据
     2. 将这些数据"手动绑定"到组件的 props 上
     
  只要你能把数据传递给组件，Leva 就能控制它（无论是灯光、材质、位置，还是逻辑开关）。
*/

function ControlledScene() {
  // 1. 控制几何体和材质 (使用 folder 分组)
  const { position, scale, color, wireframe, visible, metalness, roughness } =
    useControls("Cube Object", {
      Transform: folder({
        position: { value: [0, 0, 0], step: 0.1 },
        scale: { value: 1, min: 0.5, max: 3, step: 0.1 },
        visible: true,
      }),
      Material: folder({
        color: "#ff0000",
        wireframe: false,
        metalness: { value: 0.5, min: 0, max: 1 },
        roughness: { value: 0.5, min: 0, max: 1 },
      }),
    });

  // 2. 控制灯光
  const { lightColor, lightIntensity, lightPosition } = useControls(
    "Spot Light",
    {
      lightColor: "#ffffff",
      lightIntensity: { value: 200, min: 0, max: 500 },
      lightPosition: [5, 5, 5],
    },
  );

  // 3. 控制环境
  const { bg, envPreset, blur } = useControls("Environment", {
    bg: "#f0f0f0",
    envPreset: { options: ["city", "sunset", "dawn", "night", "park"] },
    blur: { value: 0, min: 0, max: 1 }, // 环境贴图模糊度
  });

  return (
    <>
      <color attach="background" args={[bg]} />

      {/* 绑定灯光控制 */}
      <spotLight
        position={lightPosition}
        intensity={lightIntensity}
        color={lightColor}
        angle={0.5}
        penumbra={1}
        castShadow
      />
      <ambientLight intensity={0.5} />

      {/* 绑定物体控制 */}
      <mesh position={position} scale={scale} visible={visible} castShadow>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          color={color}
          wireframe={wireframe}
          metalness={metalness}
          roughness={roughness}
        />
      </mesh>

      <ContactShadows
        position={[0, -1, 0]}
        opacity={0.5}
        scale={10}
        blur={1.5}
        far={0.8}
      />

      {/* 绑定环境控制 */}
      <Environment preset={envPreset} background blur={blur} />
    </>
  );
}

export default function LevaDemo() {
  return (
    <div style={{ width: "100%", height: "100vh" }}>
      <Canvas shadows camera={{ position: [3, 3, 3], fov: 50 }}>
        <ControlledScene />
        <OrbitControls />
      </Canvas>
      <div
        style={{
          position: "absolute",
          top: 20,
          left: 20,
          color: "black",
          pointerEvents: "none",
          maxWidth: "300px",
        }}
      >
        <h2>Leva Controls Demo</h2>
        <p>
          Leva 不能"自动"控制所有元素，你需要手动将面板数据绑定到组件属性上。
        </p>
        <p>此示例演示了如何控制：</p>
        <ul>
          <li>Transform (位置/缩放/显隐)</li>
          <li>Material (颜色/金属度/粗糙度)</li>
          <li>Light (强度/位置/颜色)</li>
          <li>Environment (背景/模糊度)</li>
        </ul>
      </div>
    </div>
  );
}
