# React Three Fiber (R3F) 新手入门指南

## 1. 什么是 React Three Fiber?

`@react-three/fiber` (简称 R3F) 是 Three.js 的 React 渲染器。
*   它**不是**对 Three.js 的简单封装，而是**用 React 的方式写 Three.js**。
*   它没有性能损失，所有东西都是原生的 Three.js 对象。
*   它让你能利用 React 的生态（组件化、状态管理、Hooks）来管理复杂的 3D 场景。

## 2. 核心组件：`<Canvas />`

`<Canvas />` 是 R3F 的入口，它自动帮你做了以下繁琐的工作：
*   创建 Scene, Camera, Renderer。
*   设置渲染循环 (Render Loop)。
*   处理窗口大小调整 (Resize)。
*   处理事件监听 (Raycasting)。

```jsx
import { Canvas } from '@react-three/fiber'

function App() {
  return (
    <Canvas>
      {/* 你的 3D 内容放在这里 */}
    </Canvas>
  )
}
```

## 3. 声明式组件 (Everything is a Component)

在 Three.js 中，你需要写命令式的代码：`scene.add(mesh)`。
在 R3F 中，你只需要像写 HTML 一样写 JSX。

**原生元素 (Intrinsic Elements)**:
R3F 自动将 Three.js 的类映射为首字母小写的 JSX 标签。不需要手动导入 `<mesh>` 或 `<boxGeometry>`。
*   `new THREE.Mesh()` -> `<mesh />`
*   `new THREE.BoxGeometry()` -> `<boxGeometry />`
*   `new THREE.MeshStandardMaterial()` -> `<meshStandardMaterial />`

```jsx
<mesh position={[1, 2, 3]} rotation={[0, Math.PI, 0]}>
  <boxGeometry args={[1, 1, 1]} />
  <meshStandardMaterial color="hotpink" />
</mesh>
```

**Props 映射规则**:
*   `position.set(x, y, z)` -> `position={[x, y, z]}`
*   `color.set('red')` -> `color="red"`
*   构造函数参数 `new BoxGeometry(1, 2, 3)` -> `args={[1, 2, 3]}`

## 4. 核心 Hooks

### `useFrame`
用于动画循环。相当于 Three.js 的 `requestAnimationFrame`。
**注意**: `useFrame` 必须在 `<Canvas>` **内部** 的组件中使用。

```jsx
import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'

function RotatingBox() {
  const ref = useRef()
  
  useFrame((state, delta) => {
    // 每一帧让方块旋转
    ref.current.rotation.x += delta
  })

  return <mesh ref={ref}>...</mesh>
}
```

### `useThree`
用于获取 Three.js 的底层状态，如 `camera`, `scene`, `renderer`, `gl` 等。

```jsx
const { camera, gl } = useThree()
```

### `useLoader`
用于加载资源（纹理、模型等）。支持 Suspense。

```jsx
import { useLoader } from '@react-three/fiber'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader'

function Model() {
  const gltf = useLoader(GLTFLoader, '/model.glb')
  return <primitive object={gltf.scene} />
}
```

## 5. 强大的生态系统：Drei

`@react-three/drei` 是 R3F 的官方辅助库，提供了大量开箱即用的组件，极大地简化开发。强烈建议配合使用。

常用组件：
*   **Controls**: `<OrbitControls />` (轨道控制器)
*   **Environment**: `<Environment preset="city" />` (环境光照)
*   **Shapes**: `<Box />`, `<Sphere />`, `<Plane />` (简化了几何体的写法)
*   **Text**: `<Text />` (3D 文本)
*   **Loaders**: `<useGLTF />` (更方便的模型加载 hook)

```jsx
import { OrbitControls, Stars } from '@react-three/drei'

<Canvas>
    <OrbitControls />
    <Stars />
    <mesh>...</mesh>
</Canvas>
```

## 6. 开发流程对比

| 功能 | Three.js (Vanilla) | React Three Fiber |
| :--- | :--- | :--- |
| **结构** | 过程式代码，手动管理生命周期 | 声明式组件树，自动管理 |
| **渲染循环** | 手写 `requestAnimationFrame` | `<Canvas>` 自动处理，组件内用 `useFrame` |
| **事件** | 手写 Raycaster | `onClick`, `onPointerOver` 直接绑定 |
| **资源清理** | 手动 `dispose()` | 组件卸载时自动 `dispose()` |

## 7. 学习资源
*   [R3F 官方文档](https://docs.pmnd.rs/react-three-fiber)
*   [Drei 文档](https://github.com/pmndrs/drei)
*   [Poimandres 示例集](https://docs.pmnd.rs/react-three-fiber/getting-started/examples)
