import React, { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Stars, Text } from "@react-three/drei";

function Box(props) {
  const ref = useRef();
  const [hovered, hover] = useState(false);
  const [clicked, click] = useState(false);

  useFrame((state, delta) => {
    ref.current.rotation.x += delta;
    const t = state.clock.getElapsedTime();
    ref.current.position.y = Math.sin(t) * 0.2;
  });

  return (
    <mesh
      {...props}
      ref={ref}
      scale={clicked ? 1.5 : 1}
      onClick={(event) => click(!clicked)}
      onPointerOver={(event) => hover(true)}
      onPointerOut={(event) => hover(false)}
    >
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color={hovered ? "hotpink" : "orange"} />
    </mesh>
  );
}

export default function BasicDemo() {
  return (
    <div style={{ width: "100%", height: "100vh" }}>
      <Canvas>
        <ambientLight intensity={Math.PI / 2} />
        <spotLight
          position={[10, 10, 10]}
          angle={0.15}
          penumbra={1}
          decay={0}
          intensity={Math.PI}
        />
        <pointLight position={[-10, -10, -10]} decay={0} intensity={Math.PI} />
        {/* 
        <Box position={[-1.2, 0, 0]} />
        <Box position={[1.2, 0, 0]} /> */}

        <Text
          position={[0, 1.5, 0]}
          color="white"
          anchorX="center"
          anchorY="middle"
          fontSize={0.5}
        >
          Basic Demo
        </Text>

        <OrbitControls />
        <Stars
          radius={100}
          depth={50}
          count={5000}
          factor={4}
          saturation={0}
          fade
          speed={3}
        />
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
        <h2>Basic Demo (Fiber + Drei)</h2>
        <p>基础场景：网格、材质、灯光、OrbitControls、Stars。</p>
      </div>
    </div>
  );
}
