<template>
  <div class="main_content_div">
    <ul class="top_tab_div">
      <li
        class="open_search this_li"
        :class="{ search_active: searchOpen }"
        @click="toggleSearch"
      >
        🔎搜索
        <div class="open_icon"></div>
      </li>
      <li></li>
    </ul>

    <div class="fez-search-bar-wrap" v-show="searchOpen">
      <div class="search_div fez-search-bar">
        <div class="fez-search-item">
          <span class="fez-search-label">CV名称:</span>
          <el-input v-model="search.name" placeholder="请输入CV名称" clearable @input="liveSearch.trigger" @keyup.enter="liveSearch.searchNow()" />
        </div>
        <div class="fez-search-item">
          <span class="fez-search-label">声优:</span>
          <el-input v-model="search.cv_name" placeholder="请输入声优名称" clearable @input="liveSearch.trigger" @keyup.enter="liveSearch.searchNow()" />
        </div>
        <div class="fez-search-item">
          <span class="fez-search-label">性别:</span>
          <el-select v-model="search.sex" placeholder="全体" @change="liveSearch.searchNow()">
            <el-option label="全体" value="" />
            <el-option label="男" value="男" />
            <el-option label="女" value="女" />
          </el-select>
        </div>
        <div class="fez-search-item">
          <span class="fez-search-label">类型:</span>
          <el-select v-model="search.type" placeholder="全体" @change="liveSearch.searchNow()">
            <el-option label="全体" value="" />
            <el-option label="商店" value="商店" />
            <el-option label="活动" value="活动" />
          </el-select>
        </div>
        <div class="fez-search-item">
          <span class="fez-search-label">能否交易:</span>
          <el-select v-model="search.if_trade" placeholder="全体" @change="liveSearch.searchNow()">
            <el-option label="全体" value="" />
            <el-option label="可交易" value="可交易" />
            <el-option label="不可交易" value="不可交易" />
            <el-option label="未知" value="未知" />
          </el-select>
        </div>
        <div class="fez-search-item">
          <span class="fez-search-label">发布状态:</span>
          <el-select v-model="search.state" placeholder="全体" @change="liveSearch.searchNow()">
            <el-option label="全体" value="" />
            <el-option label="已发布" value="2" />
            <el-option label="已收集待发布" value="1" />
            <el-option label="未收集到" value="0" />
          </el-select>
        </div>
        <div class="fez-search-item">
          <el-button type="primary" @click="liveSearch.searchNow()">搜 索</el-button>
          <el-button @click="handleClear">清 空</el-button>
        </div>
      </div>
    </div>

    <div class="content_div">
      <div class="table">
        <el-table :data="tableData" border stripe style="width: 100%" @sort-change="handleSortChange">
          <el-table-column type="index" label="序号" width="70" align="center" />
          <el-table-column prop="sex" label="性别" width="80" sortable="custom" />
          <el-table-column prop="name" label="CV名称" width="150" sortable="custom" />
          <el-table-column prop="cv_name" label="声优" width="120" sortable="custom">
            <template #default="{ row }">
              <span v-if="row.cv_name">{{ row.cv_name }}</span>
              <span v-else class="cv_unknown">未知</span>
            </template>
          </el-table-column>
          <el-table-column label="试听" width="90" align="center">
            <template #default="{ row }">
              <span :title="row.voice_id ? '' : '暂无音频素材'">
                <el-button
                  size="small"
                  class="cv_list_play_btn"
                  :class="row.sex === '男' ? 'is-male' : row.sex === '女' ? 'is-female' : ''"
                  plain
                  :disabled="!row.voice_id"
                  @click="openVoice(row)"
                >
                  试听
                </el-button>
              </span>
            </template>
          </el-table-column>
          <el-table-column prop="type" label="类型" width="90" sortable="custom" />
          <el-table-column prop="if_trade" label="能否交易" width="110" align="center" sortable="custom" />
          <el-table-column prop="video" label="视频链接" min-width="320">
            <template #default="{ row }">
              <a v-if="row.video" :href="row.video" target="_blank" class="cv_video_link">{{ row.video }}</a>
              <span v-else>-</span>
            </template>
          </el-table-column>
          <el-table-column prop="state" label="发布状态" width="140" align="center" sortable="custom">
            <template #default="{ row }">{{ formatState(row.state) }}</template>
          </el-table-column>
          <el-table-column prop="video_time" label="更新日期" width="130" align="center" sortable="custom" />
        </el-table>

        <el-pagination
          class="cv_pagination"
          background
          layout="total, sizes, prev, pager, next, jumper"
          :total="total"
          :current-page="curr"
          :page-size="limit"
          :page-sizes="[10, 20, 30, 40, 50]"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>

      <div class="content_bottom"></div>
    </div>

    <el-dialog
      v-model="voiceDialog"
      width="min(900px, 94vw)"
      class="cv_voice_dialog"
      @close="stopAudio"
    >
      <template #header>
        <div v-if="voiceInfo" class="cv_voice_head">
          <span class="cv_voice_sex" :class="voiceInfo.sex === '♂' ? 'm' : 'w'">{{ voiceInfo.sex }}</span>
          <span class="cv_voice_name">{{ voiceInfo.name }}</span>
          <span class="cv_voice_cv">声优：{{ voiceInfo.cv || '未知' }}</span>
        </div>
      </template>

      <div
        v-loading="voiceLoading"
        class="cv_voice_body"
        :class="{ cv_voice_male: voiceInfo && voiceInfo.sex === '♂' }"
      >
        <template v-if="voiceInfo">
          <div class="cv_voice_grid">
            <div class="cv_voice_col_lines">
              <div class="cv_voice_subtitle">台词（{{ voiceInfo.lines.length }}）</div>
              <div class="cv_voice_table_wrap">
                <table v-if="voiceInfo.lines.length" class="cv_voice_table">
                  <tr v-for="line in voiceInfo.lines" :key="line.f">
                    <td class="cv_voice_play">
                      <button
                        class="cv_play_btn"
                        :class="{ on: playingKey === line.f }"
                        @click="playClip(line)"
                      >
                        {{ playingKey === line.f ? '❚❚' : '▶' }}
                      </button>
                    </td>
                    <td>
                      {{ line.zh }}
                      <span class="cv_voice_ja">{{ line.ja }}</span>
                    </td>
                  </tr>
                </table>
                <div v-else class="cv_voice_empty">暂无可试听台词</div>
              </div>
            </div>

            <div class="cv_voice_col_skills">
              <div class="cv_voice_subtitle">技能语音（{{ voiceInfo.other.length }}）</div>
              <div v-if="voiceInfo.other.length" class="cv_voice_skill_list">
                <div v-for="(clip, i) in voiceInfo.other" :key="clip.f" class="cv_voice_skill_row">
                  <button
                    class="cv_play_btn"
                    :class="{ on: playingKey === clip.f }"
                    @click="playClip(clip)"
                  >
                    {{ playingKey === clip.f ? '❚❚' : '▶' }}
                  </button>
                  <span class="cv_voice_skill_name">{{ clip.label || skillLabel(i) }}</span>
                </div>
              </div>
              <div v-else class="cv_voice_empty">暂无技能语音</div>
            </div>
          </div>
        </template>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { reactive, ref, onMounted, onBeforeUnmount } from 'vue'
import request from '@/utils/request'
import { useLiveSearch } from '@/composables/useLiveSearch'

const searchOpen = ref(true)
const tableData = ref([])
const total = ref(0)
const curr = ref(1)
const limit = ref(10)

const search = reactive({
  name: '',
  cv_name: '',
  sex: '',
  type: '',
  state: '',
  if_trade: ''
})

const sort = reactive({
  field: 'update_time',
  sort_type: 'asc'
})

const formatState = (state) => {
  if (state === '2' || state === 2) return '已发布'
  if (state === '1' || state === 1) return '已收集待发布'
  if (state === '0' || state === 0) return '未收集到'
  return state || '-'
}

const fetchData = async () => {
  const params = {
    page_num: limit.value,
    page_cur: curr.value,
    field: sort.field,
    sort_type: sort.sort_type,
    name: search.name,
    cv_name: search.cv_name,
    sex: search.sex,
    type: search.type,
    state: search.state,
    if_trade: search.if_trade
  }
  try {
    const res = await request.post('/cv/get_cv', params)
    const data = res.data
    tableData.value = data.data || []
    total.value = Number(data.totalCount) || 0
    limit.value = Number(data.numPerPage) || limit.value
  } catch (e) {
    tableData.value = []
    total.value = 0
  }
}

const toggleSearch = () => {
  searchOpen.value = !searchOpen.value
}

const handleSearch = () => {
  curr.value = 1
  fetchData()
}

// 输入即搜索：防抖 + 相同条件不重复请求
const liveSearch = useLiveSearch(handleSearch, {
  getKey: () => [search.name, search.cv_name, search.sex, search.type, search.state, search.if_trade]
})

const handleClear = () => {
  search.name = ''
  search.cv_name = ''
  search.sex = ''
  search.type = ''
  search.state = ''
  search.if_trade = ''
  curr.value = 1
  liveSearch.reset()
  fetchData()
}

const handleSizeChange = (size) => {
  limit.value = size
  curr.value = 1
  fetchData()
}

const handleCurrentChange = (page) => {
  curr.value = page
  fetchData()
}

const handleSortChange = ({ prop, order }) => {
  sort.field = prop || 'update_time'
  sort.sort_type = order === 'descending' ? 'desc' : 'asc'
  liveSearch.reset()
  fetchData()
}

// ===== 试听 =====
const voiceDialog = ref(false)
const voiceLoading = ref(false)
const voiceInfo = ref(null)
const playingKey = ref('')
let audioEl = null

// 技能语音顺序：攻击小1-4、攻击大1-4、呐喊1-3
const SKILL_LABELS = [
  '攻击小1', '攻击小2', '攻击小3', '攻击小4',
  '攻击大1', '攻击大2', '攻击大3', '攻击大4',
  '呐喊1', '呐喊2', '呐喊3'
]

const skillLabel = (i) => SKILL_LABELS[i] || `其他${i - SKILL_LABELS.length + 1}`

const stopAudio = () => {
  if (audioEl) {
    audioEl.onended = null
    audioEl.pause()
    audioEl = null
  }
  playingKey.value = ''
}

const playClip = (clip) => {
  if (!clip || !clip.f || !clip.url) return
  if (playingKey.value === clip.f) {
    stopAudio()
    return
  }
  stopAudio()
  const key = clip.f
  const audio = new Audio(clip.url)
  audioEl = audio
  playingKey.value = key
  audio.onended = () => {
    if (playingKey.value === key) playingKey.value = ''
  }
  audio.play().catch(() => {
    if (playingKey.value === key) playingKey.value = ''
  })
}

const openVoice = async (row) => {
  if (!row.voice_id) return
  voiceDialog.value = true
  voiceInfo.value = null
  voiceLoading.value = true
  try {
    const res = await request.post('/voice/info', { id: row.voice_id })
    voiceInfo.value = res.data?.data || null
  } catch (e) {
    voiceInfo.value = null
  } finally {
    voiceLoading.value = false
  }
}

onBeforeUnmount(stopAudio)

onMounted(() => {
  fetchData()
})
</script>

<style scoped lang="scss">
@import '@/styles/legacy/cv.scss';

.cv_pagination {
  margin-top: 16px;
  justify-content: center;
}

.cv_video_link {
  color: #409eff;
  text-decoration: none;
  word-break: break-all;
}

.cv_unknown {
  color: #999;
}

/* 列表试听按钮：男蓝女粉（与弹窗内播放按钮一致） */
.cv_list_play_btn {
  &.is-male {
    --el-button-text-color: #4a7fc1;
    --el-button-border-color: #4a7fc1;
    --el-button-hover-text-color: #fff;
    --el-button-hover-bg-color: #4a7fc1;
    --el-button-hover-border-color: #4a7fc1;
    --el-button-active-text-color: #fff;
    --el-button-active-bg-color: #3b6aa5;
    --el-button-active-border-color: #3b6aa5;
  }

  &.is-female {
    --el-button-text-color: #d76a95;
    --el-button-border-color: #f0a8c4;
    --el-button-hover-text-color: #fff;
    --el-button-hover-bg-color: #fb7299;
    --el-button-hover-border-color: #fb7299;
    --el-button-active-text-color: #fff;
    --el-button-active-bg-color: #e85d86;
    --el-button-active-border-color: #e85d86;
  }
}
</style>

<!-- 试听弹窗挂载在 body 下，使用非 scoped 样式 -->
<style lang="scss">
.cv_voice_body {
  min-height: 440px;
}

.cv_voice_grid {
  display: flex;
  align-items: flex-start;
  gap: 18px;
}

.cv_voice_col_skills {
  flex: 0 0 280px;
  min-width: 0;
}

.cv_voice_col_lines {
  flex: 1 1 auto;
  min-width: 0;
}

@media (max-width: 800px) {
  .cv_voice_grid {
    flex-direction: column;
  }

  .cv_voice_col_skills {
    flex: 0 0 auto;
    width: 100%;
  }
}

.cv_voice_subtitle {
  margin-bottom: 8px;
  padding-left: 8px;
  border-left: 3px solid #fb7299;
  font-size: 13px;
  font-weight: 600;
  color: #333;
}

.cv_voice_table_wrap {
  max-height: 58vh;
  overflow-y: auto;
}

.cv_voice_head {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
}

.cv_voice_sex {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  color: #fff;
  font-size: 13px;
  line-height: 1;
  padding-bottom: 2px;

  &.m {
    background: #4a7fc1;
  }

  &.w {
    background: #d76a95;
  }
}

.cv_voice_name {
  font-size: 16px;
  font-weight: 600;
}

.cv_voice_cv {
  color: #666;
  font-size: 13px;
}

.cv_voice_table {
  width: 100%;
  border-collapse: collapse;

  td {
    padding: 6px 8px;
    border-bottom: 1px solid #f2e4e9;
    font-size: 14px;
  }
}

.cv_voice_play {
  width: 44px;
}

.cv_play_btn {
  width: 28px;
  height: 28px;
  padding: 0;
  border: 1px solid #fb7299;
  border-radius: 50%;
  background: #fff;
  color: #fb7299;
  cursor: pointer;
  font-size: 12px;
  line-height: 1;
  // ▶ 字形视觉重心偏左，整体往右挪一点；❚❚ 本身居中，不偏移
  text-indent: 2px;

  &.on {
    background: #fb7299;
    color: #fff;
    text-indent: 0;
  }
}

.cv_voice_ja {
  display: block;
  margin-top: 2px;
  color: #888;
  font-size: 12px;
}

.cv_voice_skill_list {
  max-height: 58vh;
  overflow-y: auto;
}

.cv_voice_table_wrap,
.cv_voice_skill_list {
  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-button {
    display: none;
    width: 0;
    height: 0;
  }

  &::-webkit-scrollbar-thumb {
    background: rgba(251, 114, 153, 0.4);
    border-radius: 3px;
  }

  &::-webkit-scrollbar-thumb:hover {
    background: #fb7299;
  }

  &::-webkit-scrollbar-track {
    background: transparent;
  }
}

// Firefox：标准属性放这里，避免 Chrome 因 scrollbar-width 而忽略上面的自定义滚动条
@supports (-moz-appearance: none) {
  .cv_voice_table_wrap,
  .cv_voice_skill_list {
    scrollbar-width: thin;
    scrollbar-color: rgba(251, 114, 153, 0.45) transparent;
  }
}

.cv_voice_skill_row {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 6px 8px;
  border-bottom: 1px solid #f2e4e9;
}

.cv_voice_skill_name {
  font-size: 14px;
}

.cv_voice_empty {
  padding: 20px 0;
  color: #999;
  text-align: center;
}

// 男性 CV：粉色主题统一切换为性别图标的蓝色
.cv_voice_body.cv_voice_male {
  .cv_voice_subtitle {
    border-left-color: #4a7fc1;
  }

  .cv_voice_table td,
  .cv_voice_skill_row {
    border-bottom-color: #dbe5f3;
  }

  .cv_play_btn {
    border-color: #4a7fc1;
    color: #4a7fc1;

    &.on {
      background: #4a7fc1;
      color: #fff;
    }
  }

  .cv_voice_table_wrap,
  .cv_voice_skill_list {
    &::-webkit-scrollbar-thumb {
      background: rgba(74, 127, 193, 0.4);
    }

    &::-webkit-scrollbar-thumb:hover {
      background: #4a7fc1;
    }
  }
}

@supports (-moz-appearance: none) {
  .cv_voice_body.cv_voice_male {
    .cv_voice_table_wrap,
    .cv_voice_skill_list {
      scrollbar-color: rgba(74, 127, 193, 0.45) transparent;
    }
  }
}
</style>
