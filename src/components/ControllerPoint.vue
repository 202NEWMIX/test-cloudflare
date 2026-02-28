<template>
  <div class="point-container" :style="{ left: point.x + 'px', top: point.y + 'px' }"></div>
</template>
<script setup>
const props = defineProps({
  point: {
    type: Object,
    required: true,
    default: () => ({ x: 0, y: 0 })
  }
})
</script>
<style scoped lang="scss">
.point-container {
  position: absolute;
  width: 100vw;
  height: 100vh;
}
</style>
