import React, { useState } from "react";
import BasicDemo from "./components/BasicDemo";
import PhysicsDemo from "./components/PhysicsDemo";
import PostProcessingDemo from "./components/PostProcessingDemo";
import LevaDemo from "./components/LevaDemo";
import ModelDemo from "./components/ModelDemo";

export default function App() {
  const [demo, setDemo] = useState("basic");

  const renderDemo = () => {
    switch (demo) {
      case "basic":
        return <BasicDemo />;
      case "physics":
        return <PhysicsDemo />;
      case "postprocessing":
        return <PostProcessingDemo />;
      case "leva":
        return <LevaDemo />;
      case "model":
        return <ModelDemo />;
      default:
        return <BasicDemo />;
    }
  };

  return (
    <div style={{ position: "relative", width: "100%", height: "100vh" }}>
      {/* 渲染当前选择的 Demo */}
      {renderDemo()}

      {/* 切换 Demo 的 UI */}
      <div
        style={{
          position: "absolute",
          top: 20,
          right: 20,
          padding: 10,
          background: "rgba(0,0,0,0.5)",
          borderRadius: 8,
          zIndex: 1000,
        }}
      >
        <label style={{ color: "white", marginRight: 10 }}>Select Demo:</label>
        <select
          value={demo}
          onChange={(e) => setDemo(e.target.value)}
          style={{ padding: 5, borderRadius: 4 }}
        >
          <option value="basic">Basic (Fiber + Drei)</option>
          <option value="physics">Physics (@react-three/rapier)</option>
          <option value="postprocessing">PostProcessing (Effects)</option>
          <option value="leva">Controls (Leva)</option>
          <option value="model">Model (McCree)</option>
        </select>
      </div>
    </div>
  );
}
