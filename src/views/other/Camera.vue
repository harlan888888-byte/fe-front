<template>
  <div class="index_body" @click="handleClick">
    <img :src="currentImg" alt="">
    <div class="audio">
      <audio id="media" src="/static/music/nzgwdhy.mp3"></audio>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { ElMessage } from 'element-plus'

const cameraSrc = [
  '20230101_1.png',
  '20230101_2.png',
  '20230101_3.png',
  '20230101_4.png',
  '20230101_5.png',
  '20230101_6.png',
  '20230101_7.png',
  '20230101_8.png',
  '20230101_9.png',
  '20230101_10.png',
  '20230101_11.png',
  '20230101_12.png'
]

const cameraIndex = ref(0)
const basePath = '/static/img/tool/camera/'

const currentImg = computed(() => basePath + cameraSrc[cameraIndex.value])

const preload = () => {
  cameraSrc.forEach((name) => {
    const img = new Image()
    img.src = basePath + name
  })
}

const handleClick = (e) => {
  const x = e.pageX
  const width = document.documentElement.clientWidth
  if (x < width / 2) {
    if (cameraIndex.value > 0) {
      cameraIndex.value--
    } else {
      cameraIndex.value = cameraSrc.length - 1
    }
  } else {
    if (cameraIndex.value < cameraSrc.length - 1) {
      cameraIndex.value++
    } else {
      cameraIndex.value = 0
    }
  }
}

let tipTimer = null

onMounted(() => {
  preload()
  tipTimer = setTimeout(() => {
    ElMessage.info('温馨提示：鼠标点击图片的左侧为上一张，点击右侧为下一张，右键可以保存图片。（首次加载页面时可能会有点慢，待第一张图片完成渲染后就流畅了。）')
  }, 500)
})

onUnmounted(() => {
  if (tipTimer) clearTimeout(tipTimer)
})
</script>

<style scoped lang="scss">
@import '@/styles/legacy/camera.scss';
</style>
