import React from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import { Physics, RigidBody } from "@react-three/rapier";

/*
  PhysicsDemo: 演示 @react-three/rapier 物理引擎
  - Physics: 物理世界容器
  - RigidBody: 刚体组件 (colliders="hull" 自动生成碰撞体)
*/

function Box({ position }) {
  return (
    <RigidBody position={position} colliders="cuboid" restitution={0.7}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="orange" />
      </mesh>
    </RigidBody>
  );
}

function Sphere({ position }) {
  return (
    <RigidBody position={position} colliders="ball" restitution={0.9}>
      <mesh castShadow receiveShadow>
        <sphereGeometry args={[0.7, 32, 32]} />
        <meshStandardMaterial color="hotpink" />
      </mesh>
    </RigidBody>
  );
}

export default function PhysicsDemo() {
  return (
    <div style={{ width: "100%", height: "100vh" }}>
      <Canvas shadows camera={{ position: [0, 5, 10], fov: 50 }}>
        <color attach="background" args={["#171720"]} />
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} castShadow />
        <Stars />
        <OrbitControls />
        
        {/* 物理世界 */}
        <Physics debug>
          {/* 地面 - 固定刚体 */}
          <RigidBody type="fixed" friction={1}>
            <mesh position={[0, -2, 0]} receiveShadow>
              <boxGeometry args={[20, 1, 20]} />
              <meshStandardMaterial color="#444" />
            </mesh>
          </RigidBody>

          {/* 掉落的物体 - 动态刚体 (默认) */}
          <Box position={[0, 5, 0]} />
          <Box position={[1, 8, 1]} />
          <Box position={[-1, 10, -1]} />
          <Sphere position={[2, 6, -1]} />
          <Sphere position={[-2, 12, 1]} />
        </Physics>
      </Canvas>
      <div style={{ position: 'absolute', top: 20, left: 20, color: 'white', pointerEvents: 'none' }}>
        <h2>Physics Demo (@react-three/rapier)</h2>
        <p>橙色方块和粉色球体受重力影响掉落并碰撞。</p>
      </div>
    </div>
  );
}
