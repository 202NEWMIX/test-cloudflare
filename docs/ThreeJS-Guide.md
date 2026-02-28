# Three.js 核心概念入门指南

## 1. 什么是 Three.js？

Three.js 是一个基于 WebGL 的 JavaScript 3D 库。它对 WebGL 复杂的底层 API 进行了封装，让开发者能够更容易地在浏览器中创建和显示 3D 图形。

## 2. 三大核心要素

要渲染一个最基本的 3D 场景，你需要三个核心对象：**场景 (Scene)**、**相机 (Camera)** 和 **渲染器 (Renderer)**。

### 2.1 场景 (Scene)
场景是一个容器，你可以把它想象成一个摄影棚或舞台。你需要把所有的物体、灯光等都放入场景中。

```javascript
const scene = new THREE.Scene();
```

### 2.2 相机 (Camera)
相机决定了我们能在屏幕上看到什么。最常用的是 **透视相机 (PerspectiveCamera)**，它模拟了人眼的视觉效果（近大远小）。

```javascript
// 参数：视角(FOV), 长宽比(Aspect Ratio), 近截面(Near), 远截面(Far)
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
```

### 2.3 渲染器 (Renderer)
渲染器负责将场景和相机结合，计算出每一帧的画面并绘制到 `<canvas>` 元素上。

```javascript
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement); // 将 canvas 添加到页面
```

## 3. 往场景里添加物体

一个可见的物体通常由 **网格 (Mesh)** 组成。网格由 **几何体 (Geometry)** 和 **材质 (Material)** 构成。

*   **几何体 (Geometry)**: 决定物体的形状（如立方体、球体）。
*   **材质 (Material)**: 决定物体的外观（如颜色、质感、反光）。

```javascript
// 1. 创建几何体 (立方体)
const geometry = new THREE.BoxGeometry(1, 1, 1);

// 2. 创建材质 (简单的绿色材质)
const material = new THREE.MeshBasicMaterial({ color: 0x00ff00 });

// 3. 创建网格
const cube = new THREE.Mesh(geometry, material);

// 4. 添加到场景
scene.add(cube);

camera.position.z = 5; // 调整相机位置，否则在物体内部看不到
```

## 4. 让它动起来 (渲染循环)

3D 场景不是静态的图片，而是一个不断重绘的过程。我们需要使用 `requestAnimationFrame` 来创建一个渲染循环。

```javascript
function animate() {
    requestAnimationFrame(animate);

    // 让立方体旋转
    cube.rotation.x += 0.01;
    cube.rotation.y += 0.01;

    // 渲染下一帧
    renderer.render(scene, camera);
}
animate();
```

## 5. 灯光 (Lights)

如果使用受光照影响的材质（如 `MeshStandardMaterial`），你需要添加灯光才能看到物体，否则物体是黑色的。

*   **AmbientLight (环境光)**: 均匀照亮所有物体，没有方向，没有阴影。
*   **DirectionalLight (平行光)**: 类似太阳光，有方向，产生阴影。
*   **PointLight (点光源)**: 类似灯泡，向四周发光。

```javascript
const light = new THREE.DirectionalLight(0xffffff, 1);
light.position.set(5, 5, 5);
scene.add(light);
```

## 6. 总结

Three.js 的开发流程通常遵循以下步骤：
1.  **初始化**: 创建 Scene, Camera, Renderer。
2.  **创建内容**: 创建 Mesh (Geometry + Material)，添加 Lights。
3.  **动画循环**: 在 `requestAnimationFrame` 中更新物体状态并调用 `renderer.render()`。

## 7. 学习资源
*   [Three.js 官网](https://threejs.org/)
*   [Three.js 官方文档](https://threejs.org/docs/)
*   [Three.js 示例](https://threejs.org/examples/)
