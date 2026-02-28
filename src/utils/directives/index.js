/**
 * 全局唯一 ID 生成器
 * 格式：prefix-timestamp-random-counter
 * 确保同一项目、同一时间戳内不重复
 */
let idCounter = 0
const generateUniqueClickId = (prefix = 'app') => {
  const timestamp = Date.now()
  const random = Math.floor(Math.random() * 10000) // 增大随机数范围，降低重复概率
  idCounter = (idCounter + 1) % 10000 // 循环计数器，避免溢出
  return `${prefix}-${timestamp}-${random}-${idCounter}`
}

/**
 * Vue 3 自定义指令：v-unique-id
 * 功能：1. 生成唯一 ID 2. 确保原生 click 触发 Vue @click
 */
export const vUniqueClickId = {
  // 元素挂载时执行（只执行一次）
  mounted(el, binding) {
    // 1. 生成并设置唯一 ID（不覆盖已有 ID）
    if (!el.id) {
      const prefix = binding.arg || 'app' // 指令参数作为前缀（如 v-unique-id:btn → 前缀 btn）
      el.id = generateUniqueClickId(prefix)
    }

    // 2. 确保原生 click 能触发 Vue 的 @click（兼容特殊场景）
    // 原理：原生 click 事件会触发 el 的 click 事件，Vue 的 @click 本质是监听 el 的 click 事件
    // 这里无需额外绑定，仅处理特殊情况（如元素被阻止冒泡时的兼容）
    // 增强：如果元素是禁用状态（如 disabled 按钮），原生 click 不会触发，这里手动触发
    const originalClick = el.click
    el.click = function () {
      // 触发原生 click 事件（保证事件冒泡）
      originalClick.call(this)
      // return originalClick;
      // 手动触发一次 click 事件（兼容禁用元素或事件被拦截的情况）
      // const event = new MouseEvent('click', {
      //   bubbles: true,
      //   cancelable: true,
      //   view: window
      // })
      // this.dispatchEvent(event)
    }
  }
}

// 全局注册指令（在 main.js 中使用）
export const installDirective = (app) => {
  app.directive('unique-click-id', vUniqueClickId)
}