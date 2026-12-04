<template>
  <div :id="'skill-wrap-' + jobId">
    <div class="index_body skill_body" :id="jobId">
    <div class="index_div">
      <div class="main_div" id="main_div">
        <div class="tip_bar_div" ref="tipBarRef" :class="{ over: isOverLimit }">
          <div class="error_tip" v-show="isOverLimit">超出最大技能点！！</div>
          <div>&nbsp;</div>
          <div class="grade_div">Lv.&nbsp;</div>
          <div class="grade">{{ grade }}</div>
          <div>&nbsp;&nbsp;</div>
          <div class="rest_div">Rest.&nbsp;</div>
          <div class="rest" :class="{ error: rest < 0 }">{{ rest }}</div>
          <div>&nbsp;&nbsp;</div>
          <div class="Max_div">Max.&nbsp;</div>
          <div class="Max">{{ max }}</div>
          <div>&nbsp;&nbsp;</div>
        </div>
        <div class="reset_div" ref="resetRef">
          <button class="reset_btn" @click="reset">重置</button>
        </div>
        <div class="screenshot_div">
          <button class="screenshot_btn" @click="copyBuild">保存加点</button>
        </div>
        <div class="skill_tip">
          <button class="skill_tip_btn" @click="tipDialogVisible = true">技能点提示</button>
        </div>

        <div class="skill_div" id="skill_div">
          <div v-for="(category, cIdx) in categories" :key="cIdx">
            <div :class="category.divClass || 'common_skill_div'">
              <div class="skill_category">▼{{ category.name }}</div>

              <template v-for="(item, iIdx) in category.items" :key="iIdx">
                <!-- 连接线等装饰元素 -->
                <div
                  v-if="item.type === 'line'"
                  :class="item.class"
                  :style="item.style"
                ></div>
                <div v-else-if="item.type === 'clean'" class="clean"></div>

                <!-- 技能卡片 -->
                <div
                  v-else
                  :class="[item.boxClass || 'common_skill_box_div', { inactive: isInactive(item), 'tip-active': activeTip === item.id }]"
                  :id="item.id"
                  data="skill"
                  :style="item.style"
                  @mouseenter="activeTip = item.id"
                  @mouseleave="activeTip = null"
                >
                  <div class="skill_img">
                    <img :src="item.img" :alt="item.name">
                  </div>
                  <div class="skill_name">{{ item.name }}</div>

                  <select
                    v-if="item.maxLevel >= 1"
                    :id="item.id + '_ipt'"
                    class="skill_select"
                    :value="skills[item.id] || 0"
                    @change="onSkillChange(item.id, $event)"
                  >
                    <option
                      v-for="lv in levelOptions(item)"
                      :key="lv"
                      :value="lv"
                    >{{ lv }}</option>
                  </select>
                  <div v-else class="skill_grade">Lv.1</div>

                  <div class="skill_tip_text_div" v-show="activeTip === item.id">
                    <div class="skill_name_tip">{{ item.name }}</div>
                    <div class="skill_introduce" v-html="item.desc"></div>
                    <table class="skill_detailed" border="1" v-if="item.stats">
                      <tr v-for="(row, rIdx) in item.stats" :key="rIdx">
                        <template v-if="row.full">
                          <td :colspan="(item.stats[0]?.values?.length || 1) + 1">{{ row.full }}</td>
                        </template>
                        <template v-else>
                          <td>{{ row.label }}</td>
                          <td v-for="(v, vIdx) in row.values" :key="vIdx">{{ v }}</td>
                        </template>
                      </tr>
                    </table>
                  </div>
                </div>
              </template>
            </div>
          </div>
        </div>
      </div>
    </div>
    </div>
  </div>

  <Teleport to="body">
    <el-dialog
      v-model="tipDialogVisible"
      class="skill-tip-dialog"
      title="技能点取得规则"
      width="380px"
      :close-on-click-modal="true"
    >
      <div class="tip-dialog-content">
        <p>■ 技能点取得规则</p>
        <p>1 — 5 级：每级 <strong>2</strong> 点</p>
        <p>6 — 35 级：每级 <strong>1</strong> 点</p>
        <p>36 — 40 级：<strong>没有</strong>点数</p>
        <p class="tip-dialog-total">合计共 <strong>40</strong> 点</p>
        <hr>
        <p>■ 保存加点</p>
        <p>点击"保存加点"可复制当前加点的 URL 链接，</p>
        <p>分享该链接给好友，打开后可自动显示出相同的加点方案。</p>
      </div>
      <template #footer>
        <el-button type="primary" @click="tipDialogVisible = false">知道了</el-button>
      </template>
    </el-dialog>
  </Teleport>
</template>

<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue'
import { ElMessage } from 'element-plus'
import { useRoute } from 'vue-router'
import { useSkillSimulator } from '@/composables/useSkillSimulator'

const route = useRoute()

const props = defineProps({
  jobName: String,
  jobId: String,
  categories: Array,
  pointData: Object,
  dependencies: Object,
  initialValues: {
    type: Object,
    default: () => ({})
  },
  urlSkills: {
    type: Object,
    default: () => ({})
  }
})

const emit = defineEmits(['skills-change'])

const { skills, rest, max, isOverLimit, grade, setSkillLevel, reset } = useSkillSimulator(
  props.pointData,
  props.dependencies,
  props.initialValues
)
const activeTip = ref(null)
const tipBarRef = ref(null)
const resetRef = ref(null)

const showSkillTip = () => { /* 已改用 el-dialog */ }

const tipDialogVisible = ref(false)

const copyBuild = async () => {
  const url = window.location.href
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(url)
    } else {
      const input = document.createElement('input')
      input.value = url
      input.style.position = 'fixed'
      input.style.opacity = '0'
      document.body.appendChild(input)
      input.select()
      input.setSelectionRange(0, url.length)
      document.execCommand('copy')
      document.body.removeChild(input)
    }
    ElMessage({
      message: '加点链接已复制，快去分享吧 🎉',
      type: 'success',
      duration: 2500,
      zIndex: 9999999,
      appendTo: document.body
    })
  } catch (e) {
    ElMessage.error('复制失败，请手动复制地址栏链接')
  }
}

// 批量设置 urlSkills 时屏蔽 watch，组件实例内的 flag
const batchSetting = ref(false)

const emitSkillsChange = () => {
  const nonZero = {}
  Object.entries(skills).forEach(([id, lv]) => {
    if (lv > 0) nonZero[id] = String(lv)
  })
  emit('skills-change', nonZero)
}

// 同步 urlSkills → skills（直接写，绕过依赖检查）
const applyUrlSkills = (urlMap) => {
  if (!urlMap || Object.keys(urlMap).length === 0) return
  batchSetting.value = true
  Object.entries(urlMap).forEach(([id, level]) => {
    const lv = parseInt(level, 10)
    if (!isNaN(lv) && skills[id] !== undefined) {
      skills[id] = lv
    }
  })
  batchSetting.value = false
}

onMounted(() => {
  applyUrlSkills(props.urlSkills)
  emitSkillsChange()
})

// fp 变化时重新应用（浏览器前进/后退）
watch(() => props.urlSkills, (newVal) => {
  applyUrlSkills(newVal)
  emitSkillsChange()
}, { deep: true })

onUnmounted(() => {})

watch(
  skills,
  () => {
    if (batchSetting.value) return
    emitSkillsChange()
  },
  { deep: true }
)

// 基本技能（maxLevel=0）始终为白色；其他技能等级为0时灰色
const isInactive = (item) => {
  if (item.maxLevel === 0) return false
  return (skills[item.id] || 0) === 0
}

// 生成下拉框等级选项
const levelOptions = (item) => {
  const min = item.minLevel ?? 0
  const max = item.maxLevel
  const arr = []
  for (let i = min; i <= max; i++) arr.push(i)
  return arr
}

const onSkillChange = (id, event) => {
  const val = Number(event.target.value)
  setSkillLevel(id, val)
}

const saveScreenshot = async () => {
  const node = document.getElementById('main_div')
  if (!node) {
    ElMessage.error('截图区域未找到')
    return
  }
  try {
    const dataUrl = await toPng(node, {
      backgroundColor: '#9BCD9B',
      pixelRatio: 2,
      cacheBust: true
    })
    const link = document.createElement('a')
    link.download = `技能模拟-${props.jobName}.png`
    link.href = dataUrl
    link.click()
    ElMessage.success('截图已保存')
  } catch (e) {
    console.error(e)
    ElMessage.error('截图失败，请重试')
  }
}
</script>

<style scoped lang="scss">
.tip_bar_div.over {
  background-color: rgb(255, 221, 255) !important;
}

.skill_body [data="skill"] {
  background-color: white;
}
.skill_body [data="skill"].inactive {
  background-color: rgb(204, 204, 204);
}
.skill_body [data="skill"].tip-active {
  z-index: 11 !important;
}
</style>
