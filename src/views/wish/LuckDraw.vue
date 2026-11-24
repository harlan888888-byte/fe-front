<template>
  <div class="main">
    <div class="center_content">
      <div class="luck_draw">
        <div class="name_list">
          <div class="name_title">本期参赛名单</div>
          <div class="tip_title">（排名按报名时间升序）</div>
          <table class="list_table" border="1" cellspacing="1" bordercolor="black" cellpadding="2" width="530" bgcolor="#fff" align="center">
            <tbody>
              <tr v-for="(row, ri) in tableRows" :key="ri">
                <td
                  v-for="(cell, ci) in row"
                  :key="ci"
                  nowrap="1"
                  :style="{ backgroundColor: highlightedIndex === ri * 4 + ci ? '#ff9cc88c' : '#fff' }"
                >{{ cell }}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="start_div">
          <div class="start" @click="toggleRandom">{{ isRandom ? '停止' : '开始抽奖' }}</div>
        </div>
        <div class="start_time">开始时间：{{ startTimeText }}</div>
        <div class="stop_time">停止时间：{{ stopTimeText }}</div>
        <div class="random_number">本期活动获奖的号码是：{{ randomNumberText }}</div>

        <div class="setting_div" @click.stop>
          <div class="setting" @click="toggleSetting">设置</div>
          <div class="setting_box" :style="settingBoxStyle">
            <div class="activity_number_div">
              活动编号：<input v-model="activityNumber" type="text" class="activity_number_ipt">
            </div>
            <div class="start_time_div">
              抽奖开始时间：<input v-model="startTimeIpt" type="text" class="start_time_ipt">
            </div>
            <div class="stop_time_div">
              抽奖停止时间：<input v-model="stopTimeIpt" type="text" class="stop_time_ipt">
            </div>
            <div class="yes" @click="confirmSetting">确定</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { ElMessage } from 'element-plus'
import { getLuckInfo } from '@/api/luck_draw'

const luckArr = ref([])
const isRandom = ref(false)
const highlightedIndex = ref(-1)
const randomNumberText = ref('--')
const startTimeText = ref('--')
const stopTimeText = ref('--')

const activityNumber = ref('')
const startTimeIpt = ref('')
const stopTimeIpt = ref('')

const settingVisible = ref(false)
const settingBoxStyle = computed(() => ({
  visibility: settingVisible.value ? 'visible' : 'hidden',
  left: settingVisible.value ? '50px' : '0px'
}))

const tableRows = computed(() => {
  const y = 4
  const rows = []
  const total = luckArr.value.length
  const rowCount = Math.ceil(total / y)
  for (let i = 0; i < rowCount; i++) {
    const row = []
    for (let j = 0; j < y; j++) {
      const idx = i * y + j
      row.push(idx < total ? `${idx + 1}. ${luckArr.value[idx]}` : '')
    }
    rows.push(row)
  }
  return rows
})

let timer = null

const toggleRandom = () => {
  if (!luckArr.value.length) {
    ElMessage.warning('请先在设置中加载参赛名单')
    return
  }
  if (!isRandom.value) {
    isRandom.value = true
    timer = setInterval(() => {
      const thisRandom = Math.floor(Math.random() * luckArr.value.length)
      randomNumberText.value = thisRandom + 1
      highlightedIndex.value = thisRandom
    }, 100)
  } else {
    isRandom.value = false
    if (timer) clearInterval(timer)
  }
}

const toggleSetting = () => {
  settingVisible.value = !settingVisible.value
}

const hideSetting = () => {
  settingVisible.value = false
}

const confirmSetting = async () => {
  startTimeText.value = startTimeIpt.value || '--'
  stopTimeText.value = stopTimeIpt.value || '--'
  randomNumberText.value = '--'
  highlightedIndex.value = -1

  try {
    const res = await getLuckInfo()
    const data = res.data
    if (Array.isArray(data)) {
      luckArr.value = data.map((item) => item.username).filter(Boolean)
    }
  } catch (e) {
    ElMessage.error('加载参赛名单失败')
  }

  hideSetting()
}

const handleDocumentClick = () => {
  hideSetting()
}

onMounted(() => {
  document.addEventListener('click', handleDocumentClick)
})

onUnmounted(() => {
  document.removeEventListener('click', handleDocumentClick)
  if (timer) clearInterval(timer)
})
</script>

<style scoped lang="scss">
@import '@/styles/legacy/luck_draw.scss';
</style>
