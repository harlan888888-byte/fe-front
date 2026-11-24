<template>
  <div class="index_div">
    <div class="sentence_text_div">
      <li class="sentence_text">{{ sentence1 }}</li>
      <li class="sentence_text">{{ sentence2 }}</li>
      <div class="data_time" v-html="dataTimeHtml"></div>
    </div>
    <div class="audio">
      <audio id="media" src="/static/music/ahq.mp3" controls></audio>
      <div id="currentMusicBottom" class="currentMusic">
        <div id="currentMusicH" class="currentMusicH" :style="{ left: musicLeft + 'px' }">当前音乐: 安和桥 - 宋冬野 （注意调整音量大小~）</div>
      </div>
    </div>
    <div id="currentMusicHText" class="currentMusicHText">当前音乐: 安和桥 - 宋冬野 （注意调整音量大小~）</div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { getSentence } from '@/api/sentence'

const sentence1 = ref('')
const sentence2 = ref('')
const dataTimeHtml = ref('')
const musicLeft = ref(0)

let musicTimer = null
let musicMaxLeft = 0

const loadSentence = async () => {
  try {
    const res = await getSentence()
    const data = res.data
    if (data) {
      sentence1.value = data.sentence1 || ''
      sentence2.value = data.sentence2 || ''
      dataTimeHtml.value = `欢迎投稿~&nbsp;&nbsp;&nbsp;${data.sentence_time || ''}`
    }
  } catch (e) { /* ignore */ }
}

const startMusicScroll = () => {
  const textEl = document.querySelector('.currentMusicHText')
  if (!textEl) return
  const width = textEl.offsetWidth
  musicMaxLeft = -width - 30
  musicTimer = setInterval(() => {
    const hEl = document.querySelector('.currentMusicH')
    if (!hEl) return
    const currentLeft = parseFloat(hEl.style.left || '0')
    if (currentLeft <= musicMaxLeft) {
      musicLeft.value = 0
    } else {
      musicLeft.value = currentLeft - 1
    }
  }, 50)
}

onMounted(() => {
  loadSentence()
  setTimeout(startMusicScroll, 500)
})

onUnmounted(() => {
  if (musicTimer) clearInterval(musicTimer)
})
</script>

<style scoped lang="scss">
@import '@/styles/legacy/sentence.scss';
</style>
