/**
 * 精准检测元素是否带有 "app-" 前缀的唯一ID（递归检测父元素）
 * @param {HTMLElement} el - 待检测元素
 * @returns {string|null} - 符合条件的ID（null表示无）
 */
export const getAppPrefixUniqueId = (el) => {
  // 终止条件：元素不存在或不是DOM元素
  if (!el || !(el instanceof HTMLElement)) return null

  // 精准匹配：ID存在且以 "app-" 开头
  if (el.id && el.id.startsWith('app-')) {
    return el.id
  }

  // 递归检测父元素（解决子元素遮挡问题，例如点击元素内部的文字/图标）
  return getAppPrefixUniqueId(el.parentElement)
}

/**
 * 监听页面点击，返回坐标和对应 "app-" 前缀ID
 * @param {Function} callback - 点击后的回调函数，参数为 { x, y, pageX, pageY, appUniqueId }
 */
export const listenClickPosition = (callback) => {
  const handleClick = (e) => {
    // 1. 获取两种坐标（视口坐标 + 文档坐标）
    const x = e.clientX // 相对视口左侧X（不含滚动）
    const y = e.clientY // 相对视口顶部Y（不含滚动）
    const pageX = e.pageX // 相对文档左侧X（含滚动）
    const pageY = e.pageY // 相对文档顶部Y（含滚动）

    // 2. 获取点击位置元素，检测 "app-" 前缀ID
    const targetEl = document.elementFromPoint(x, y) // 顶层元素
    // const appUniqueId = getAppPrefixUniqueId(targetEl) // 精准检测

    // 3. 回调返回结果（明确字段 appUniqueId，语义更清晰）
    callback({
      x,
      y,
      pageX,
      pageY,
      // appUniqueId: appUniqueId || null // 存在返回ID，否则null
    })
  }

  // 绑定全局点击事件
  document.addEventListener('click', handleClick)

  // 返回解绑函数（避免内存泄漏）
  return () => {
    document.removeEventListener('click', handleClick)
  }
}