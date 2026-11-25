<template>
  <div class="skill-simulator">
    <div class="skill-sim-sidebar">
      <div class="skill-sim-logo">
        <img src="/static/img/index/fe_logo1.ico" alt="FEZ" />
      </div>
      <div class="skill-sim-title">技能加点模拟器</div>
      <div class="skill-sim-jobs">
        <div
          v-for="job in jobList"
          :key="job.id"
          class="skill-sim-job-item"
          :class="{ active: currentJobId === job.id }"
          @click="selectJob(job.id)"
        >
          {{ job.name }}
        </div>
      </div>
      <div class="skill-sim-footer">
        <div class="skill-sim-qq">QQ群：160573232</div>
        <div class="skill-sim-author">@Harlan 2022</div>
        <div class="skill-sim-time">更新时间：2024/11/11</div>
      </div>
    </div>
    <div class="skill-sim-content">
      <SkillSimulatorBase
        v-if="currentJob"
        :key="currentJobId"
        :job-id="currentJobId"
        :job-name="currentJob.name"
        :categories="currentJob.categories"
        :point-data="currentJob.pointData"
        :dependencies="currentJob.dependencies"
        :initial-values="currentJob.initialValues"
        :url-skills="urlSkills"
        @skills-change="onSkillsChange"
      />
      <div v-else class="skill-sim-empty">
        <div class="skill-sim-empty-title">技能加点模拟器</div>
        <div class="skill-sim-empty-tip">请选择左侧职业开始加点</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, watch, nextTick } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import SkillSimulatorBase from '@/components/skill/SkillSimulatorBase.vue'
import { encodeFingerprint, decodeFingerprint } from '@/composables/useSkillFingerprint.js'

// 职业数据
import * as warrior from '@/data/skill/warrior.js'
import * as swordsman from '@/data/skill/swordsman.js'
import * as ranger from '@/data/skill/ranger.js'
import * as boxer from '@/data/skill/boxer.js'
import * as master from '@/data/skill/master.js'

const route = useRoute()
const router = useRouter()

const jobList = [
  { id: 'warrior', name: '战士', data: warrior },
  { id: 'ranger', name: '游侠', data: ranger },
  { id: 'master', name: '法师', data: master },
  { id: 'swordsman', name: '剑士', data: swordsman },
  { id: 'boxer', name: '拳师', data: boxer }
]

// 职业参数独立，fp 只管技能点
// 不带 job 时保持未选职业（URL 保持 /skill，访问记录才是「技能模拟器」）
const currentJobId = ref(route.query.job || '')

const currentJob = computed(() => {
  const job = jobList.find(j => j.id === currentJobId.value)
  if (!job) return null
  return {
    ...job,
    categories: job.data.categories,
    pointData: job.data.pointData,
    dependencies: job.data.dependencies,
    initialValues: job.data.initialValues
  }
})

// URL → 技能加点（用当前职业的 allIds 解 fp）
const urlSkills = computed(() => {
  if (route.query.fp && currentJob.value) {
    const allIds = Object.keys(currentJob.value.pointData)
    return decodeFingerprint(route.query.fp, allIds)
  }
  return {}
})

// 切职业：只改 URL 的 job 参数 + 清掉 fp
// 路由变化 → watch route.query.job → 更新 currentJobId → Vue 用 :key 重建 SkillSimulatorBase
const selectJob = (id) => {
  if (id === currentJobId.value) return
  router.replace({ query: { job: id } }) // 不带 fp → 新组件 urlSkills 是空 → 默认全 0
}

// 加点变化 → 更新 fp
const onSkillsChange = (skillsMap) => {
  if (!currentJob.value) return
  const allIds = Object.keys(currentJob.value.pointData)
  const fp = encodeFingerprint(skillsMap, allIds)
  const current = route.query.fp || ''
  if (fp === current) return
  router.replace({ query: { job: currentJobId.value, fp } })
}

// 监听 job 变化（selectJob、浏览器前进/后退）→ 更新本地状态 → 触发组件重建
watch(() => route.query.job, (val) => {
  currentJobId.value = val || ''
})
</script>

<style scoped lang="scss">
.skill-simulator {
  display: flex;
  height: calc(100vh - 60px);
  overflow: hidden;
}

.skill-sim-sidebar {
  width: 160px;
  height: 100%;
  background: #304156;
  border-right: 2px solid #263445;
  display: flex;
  flex-direction: column;
  padding: 20px 0;
  flex-shrink: 0;
  overflow-y: auto;
}

.skill-sim-logo {
  text-align: center;
  margin-bottom: 10px;
  img {
    width: 50px;
    height: 50px;
  }
}

.skill-sim-title {
  text-align: center;
  font-size: 16px;
  font-weight: bold;
  color: #fff;
  margin-bottom: 20px;
  padding: 0 10px;
}

.skill-sim-jobs {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 0 15px;
  min-height: 0;
  overflow-y: auto;
}

.skill-sim-job-item {
  padding: 12px 15px;
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 6px;
  text-align: center;
  cursor: pointer;
  font-size: 14px;
  color: #fff;
  transition: all 0.2s;
  flex-shrink: 0;

  &:hover {
    background: rgba(255, 255, 255, 0.15);
  }

  &.active {
    background: #fff;
    border-color: #fff;
    color: #304156;
    font-weight: bold;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
  }
}

.skill-sim-footer {
  padding: 15px;
  font-size: 12px;
  color: #fff;
  text-align: center;
  line-height: 1.8;
  border-top: 1px solid rgba(255, 255, 255, 0.15);
  margin-top: 10px;
  flex-shrink: 0;
}

.skill-sim-content {
  flex: 1;
  height: 100%;
  min-width: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

/* 未选择职业时的占位提示 */
.skill-sim-empty {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #fff;
  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.6);
}

.skill-sim-empty-title {
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 10px;
}

.skill-sim-empty-tip {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.85);
}

/* 覆盖旧项目 common.scss 的 .main_div top:117px 偏移，
   让整条高度链路通到 main_div，内部自己滚动 */
.skill-sim-content :deep(div[id^="skill-wrap-"]),
.skill-sim-content :deep(.index_body),
.skill-sim-content :deep(.index_div) {
  height: 100%;
  display: flex;
  flex-direction: column;
  min-height: 0;
}

.skill-sim-content :deep(.main_div) {
  top: 0 !important;
  padding-left: 73px;
  padding-top: 10px;
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
}

/* 只有 tip_bar 和 reset 滚动置顶，其他正常滚 */
.skill-sim-content :deep(.tip_bar_div) {
  position: sticky;
  top: 0;
  z-index: 100;
}
.skill-sim-content :deep(.reset_div) {
  position: sticky;
  top: 0;
  z-index: 99;
}

/* 自定义滚动条 — 主体 main_div（没箭头、透明轨道、半透明滑块） */
.skill-sim-content :deep(.main_div) {
  &::-webkit-scrollbar {
    width: 8px;
  }
  &::-webkit-scrollbar-track {
    background: transparent;
  }
  &::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.4);
    border-radius: 4px;
    &:hover {
      background: rgba(255, 255, 255, 0.7);
    }
  }
  &::-webkit-scrollbar-button {
    display: none;
  }
}

.skill-sim-sidebar {
  &::-webkit-scrollbar {
    width: 6px;
  }
  &::-webkit-scrollbar-track {
    background: transparent;
  }
  &::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.4);
    border-radius: 3px;
  }
  &::-webkit-scrollbar-button {
    display: none;
  }
}
</style>
