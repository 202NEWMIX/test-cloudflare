<script setup>
import { onMounted, onUnmounted } from 'vue';
// import { getAppPrefixUniqueId, listenClickPosition } from './utils/clickDetector'
// import ControllerPoint from './components/ControllerPoint.vue'
// // import HelloWorld from './components/HelloWorld.vue'
// function test() {
//   alert("成功")
// }

// function click() {
//   // 触发所有前缀为 "btn-" 的元素点击
//   // document.querySelectorAll('[id^="app-"]').forEach(el => el.click())
//   console.log(document.querySelectorAll('[id^="app-"]'))
//   document.querySelectorAll('[id^="app-"]').forEach(el => {
//     console.log(el)
//     el.click()
//   })
// }

// let timestamp = null; //时间戳

// // 监听点击
// let unbindListen = null
// onMounted(() => {
//   console.log("=====开始======")
//   unbindListen = listenClickPosition((result) => {
//     if (result) {
//       console.log("点击位置：", result)
//       timestamp = Date.now(); // 记录点击时间
//       // localStorage.setItem('lastClickTimestamp', timestamp); // 存储到 localStorage
//       localStorage.setItem('lastClickData', JSON.stringify({
//         lastClickTimestamp: timestamp,
//         coordinate: result
//       })); // 存储点击数据
//       handleClickEvent(result)
//     }

//   })
//   console.log("====结束=====")
// })

// //触发点击事件
// function handleClickEvent(result) {
//   console.log(`处理点击事件：`, result)
//   const targetEl = document.elementFromPoint(result.x, result.y) // 顶层元素
//   const appUniqueId = getAppPrefixUniqueId(targetEl) // 精准检测
//   console.log(appUniqueId)
//   if (appUniqueId) {
//     console.log("触发事件")
//     const targetElement = document.getElementById(appUniqueId)
//     targetElement.click()
//   }
// }

// window.addEventListener('storage', (e) => {
//   // console.log(e)
//   if (e.key == 'lastClickData') {
//     const newData = JSON.parse(e.newValue)
//     console.log("监听到数据变化：", newData)
//     handleClickEvent(newData.coordinate)
//     // 处理数据变化
//     // 如果是自己触发的变化，则忽略
//     // if (newData == timestamp) {

//     // } else { }

//   }
// })

// // 卸载时解绑
// onUnmounted(() => {
//   unbindListen?.()
// })
</script>

<template>
  <!-- <input type="text" placeholder="输入x" />
  <input type="text" placeholder="输入y" />
  <ControllerPoint></ControllerPoint>
  <div>
    <div style="width: 30px; height: 30px; position: absolute" id="click-btn-1"></div>
    <div v-unique-click-id class="test_css" @click="test()">可以点击的功能按钮</div>
    <div class="test_css cursor-none" style="background-color: green" @click="click()">测试所有按钮是否可以js点击</div>
  </div> -->
  <div style="padding-top: 100px; padding-left: 100px">
    <el-button type="danger">1111</el-button>
  </div>
</template>

<style scoped>
.test_css {
  width: 500px;
  height: 50vh;
  background-color: red;
  color: white;
}

.cursor-none {
  pointer-events: none;
}

.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}

.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}

.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}
</style>
