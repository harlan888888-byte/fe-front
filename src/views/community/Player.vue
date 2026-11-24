<template>
  <div class="main">
    <div class="main_content">
      <div class="moment_content">
        <!-- 移动端：单个搜索框 + 筛选图标（置于标题之上，从一开始就吸顶） -->
        <div v-if="isMobile" class="m-search">
          <div class="m-search-row">
            <el-input
              v-model="feerName"
              placeholder="请输入游戏名字"
              clearable
              @input="liveSearch.trigger"
              @keyup.enter="liveSearch.searchNow()"
            />
            <el-button type="primary" class="m-search-btn" @click="liveSearch.searchNow()">搜索</el-button>
            <button type="button" class="m-filter-btn" aria-label="筛选" @click="openFilter">
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path d="M3 5h18l-7 8v5l-4 2v-7L3 5z" fill="currentColor" />
              </svg>
            </button>
          </div>
        </div>

        <div class="moment_head">
          <div class="head_title">FEER MOMENT</div>
          <div class="how_upload" @click="showHowUpload">如何提交或替换角色素材？</div>
        </div>

        <div class="moment_main">
          <!-- PC 端：完整搜索条件 -->
          <div v-if="!isMobile" class="search_item fez-search-bar">
            <div class="fez-search-item">
              <span class="fez-search-label">游戏名字:</span>
              <el-input v-model="feerName" placeholder="请输入游戏名字" clearable @input="liveSearch.trigger" @keyup.enter="liveSearch.searchNow()" />
            </div>

            <div class="fez-search-item">
              <span class="fez-search-label">角色所属国家:</span>
              <el-select v-model="gameCountry" placeholder="全体" @change="liveSearch.searchNow()">
                <el-option label="全体" value="" />
                <el-option v-for="c in countryOptions" :key="c" :label="c" :value="c" />
              </el-select>
            </div>

            <div class="fez-search-item">
              <span class="fez-search-label">角色所属服务器:</span>
              <el-select v-model="gameServer" placeholder="全体" @change="liveSearch.searchNow()">
                <el-option label="全体" value="" />
                <el-option label="序曲" value="序曲" />
                <el-option label="夜曲" value="夜曲" />
              </el-select>
            </div>

            <div class="fez-search-item">
              <span class="fez-search-label">排序方式:</span>
              <el-select v-model="sort" placeholder="默认排序" style="width: 170px" @change="liveSearch.searchNow()">
                <el-option label="默认排序" value="0" />
                <el-option label="按提交时间升序" value="1" />
                <el-option label="按提交时间倒序" value="2" />
                <el-option label="按名字升序" value="3" />
                <el-option label="按名字倒序" value="4" />
              </el-select>
            </div>

            <div class="fez-search-item">
              <el-button type="primary" @click="liveSearch.searchNow()">搜索</el-button>
              <el-button @click="reset">清空</el-button>
            </div>
          </div>

          <div class="moment_list">
            <template v-if="playerList.length">
              <div
                v-for="(item, idx) in playerList"
                :key="idx"
                class="moment_item moment_child"
              >
                <div class="moment_img">
                  <img :src="`/static/img/player/${item.player_img}`" alt="" @click="enlarge(item.player_img)">
                  <div class="img_meta">
                    <span v-if="item.game_server" class="img_server">{{ item.game_server }}</span>
                    <span v-if="item.game_country" class="img_country">{{ item.game_country }}</span>
                  </div>
                </div>
                <div class="moment_info">
                  <div class="m_game_name">{{ item.feer_name }}</div>
                </div>
              </div>
              <LoadMoreTip :loading="loading" :has-more="hasMore" end-text="没有更多玩家了" />
            </template>
            <div v-else-if="!loading" class="not_player">很抱歉，暂时没有对应玩家的数据 >_< ，可尝试搜索其他玩家~</div>
          </div>
        </div>
      </div>
    </div>

    <!-- 移动端：顶部下拉筛选抽屉 -->
    <van-popup
      v-if="isMobile"
      v-model:show="filterVisible"
      position="top"
      round
      :lock-scroll="false"
      class="m-filter-popup"
    >
      <div class="m-filter-panel">
        <div class="m-filter-title">筛选条件</div>

        <div class="m-filter-item">
          <span class="m-filter-label">角色所属国家</span>
          <el-select v-model="tempCountry" placeholder="全体">
            <el-option label="全体" value="" />
            <el-option v-for="c in countryOptions" :key="c" :label="c" :value="c" />
          </el-select>
        </div>

        <div class="m-filter-item">
          <span class="m-filter-label">角色所属服务器</span>
          <el-select v-model="tempServer" placeholder="全体">
            <el-option label="全体" value="" />
            <el-option label="序曲" value="序曲" />
            <el-option label="夜曲" value="夜曲" />
          </el-select>
        </div>

        <div class="m-filter-item">
          <span class="m-filter-label">排序方式</span>
          <el-select v-model="tempSort" placeholder="默认排序">
            <el-option label="默认排序" value="0" />
            <el-option label="按提交时间升序" value="1" />
            <el-option label="按提交时间倒序" value="2" />
            <el-option label="按名字升序" value="3" />
            <el-option label="按名字倒序" value="4" />
          </el-select>
        </div>

        <div class="m-filter-actions">
          <el-button @click="resetFilter">重置</el-button>
          <el-button type="primary" @click="confirmFilter">确认</el-button>
        </div>
      </div>
    </van-popup>

    <!-- 移动端：Vant 图片预览（支持双指缩放/滑动） -->
    <ImagePreview v-if="isMobile" v-model="previewVisible" :images="previewImages" />
    <!-- PC 端：Element Plus 图片预览（滚轮缩放、拖拽） -->
    <el-image-viewer
      v-if="!isMobile && pcPreviewVisible"
      :url-list="[pcPreviewUrl]"
      :z-index="3000"
      teleported
      @close="pcPreviewVisible = false"
    />
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { ElMessageBox } from 'element-plus'
import ImagePreview from '@/components/common/ImagePreview.vue'
import LoadMoreTip from '@/components/common/LoadMoreTip.vue'
import { useLiveSearch } from '@/composables/useLiveSearch'
import request from '@/utils/request'

const isMobile = /Mobi|Android|iPhone|iPad|iPod|HarmonyOS/i.test(navigator.userAgent)

const feerName = ref('')
const gameCountry = ref('')
const gameServer = ref('')
const sort = ref('0')
const countryOptions = ['纳茨瓦', '埃索度', '霍尔丁', '盖布兰德', '卡萨多利亚']

const number = ref(20)
const playerList = ref([])
const loading = ref(false)
const hasMore = ref(true)
const previewVisible = ref(false)
const previewImages = ref([])
const pcPreviewVisible = ref(false)
const pcPreviewUrl = ref('')

// 移动端筛选抽屉
const filterVisible = ref(false)
const tempCountry = ref('')
const tempServer = ref('')
const tempSort = ref('0')

const openFilter = () => {
  tempCountry.value = gameCountry.value
  tempServer.value = gameServer.value
  tempSort.value = sort.value
  filterVisible.value = true
}

const confirmFilter = () => {
  gameCountry.value = tempCountry.value
  gameServer.value = tempServer.value
  sort.value = tempSort.value
  filterVisible.value = false
  liveSearch.searchNow(true)
}

const resetFilter = () => {
  tempCountry.value = ''
  tempServer.value = ''
  tempSort.value = '0'
  gameCountry.value = ''
  gameServer.value = ''
  sort.value = '0'
  filterVisible.value = false
  liveSearch.reset()
  liveSearch.searchNow(true)
}

const showHowUpload = () => {
  ElMessageBox.alert(
    '具体角色素材提交或替换方法：<br>1. 联系QQ群：160573232<br>2. 联系QQ：1223793412<br>3. 发送邮箱：1227393412@qq.com<br>（说明来意，看到就回复）',
    '提示',
    { dangerouslyUseHTMLString: true, closeOnClickModal: true }
  )
}

const loadPlayer = async () => {
  loading.value = true
  try {
    const res = await request.post('/player/get_player', {
      feer_name: feerName.value,
      game_country: gameCountry.value,
      game_server: gameServer.value,
      sort: sort.value,
      number: number.value
    })
    const data = res.data
    if (Array.isArray(data) && data.length > 0) {
      playerList.value = data
      hasMore.value = data.length >= number.value
    } else {
      playerList.value = []
      hasMore.value = false
    }
  } catch (e) {
    playerList.value = []
    hasMore.value = false
  } finally {
    loading.value = false
  }
}

const search = () => {
  number.value = 20
  window.scrollTo(0, 0)
  loadPlayer()
}

// 输入即搜索：防抖 + 相同条件不重复请求
const liveSearch = useLiveSearch(search, {
  getKey: () => [feerName.value, gameCountry.value, gameServer.value, sort.value]
})

const reset = () => {
  feerName.value = ''
  gameCountry.value = ''
  gameServer.value = ''
  sort.value = '0'
  number.value = 20
  liveSearch.reset()
  loadPlayer()
}

const enlarge = (img) => {
  const url = `/static/img/player/${img}`
  if (isMobile) {
    previewImages.value = [url]
    previewVisible.value = true
  } else {
    pcPreviewUrl.value = url
    pcPreviewVisible.value = true
  }
}

const onScroll = () => {
  if (loading.value || !hasMore.value) return
  const isMobile = /Mobi|Android|iPhone/i.test(navigator.userAgent)
  const needHeight = isMobile ? 1500 : 500
  const scrollTop = window.scrollY || document.documentElement.scrollTop
  const scrollHeight = window.innerHeight
  const windowHeight = document.documentElement.scrollHeight
  if (scrollTop + scrollHeight >= windowHeight - needHeight) {
    number.value += 10
    loadPlayer()
  }
}

onMounted(() => {
  loadPlayer()
  window.addEventListener('scroll', onScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<style scoped lang="scss">
@import '@/styles/legacy/player.scss';
</style>
