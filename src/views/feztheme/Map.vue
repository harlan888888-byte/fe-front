<template>
  <div class="main">
    <div class="main_content_div">
      <ul class="top_tab_div">
        <li
          v-for="tab in tabs"
          :key="tab"
          :id="tab"
          :class="{ this_li: activeTab === tab }"
          @click="onTabClick(tab)"
        >{{ tab }}</li>
      </ul>

      <div class="top_tab_div search_top_tab_div">
        <div class="search_div search_active fez-search-bar">
          <div class="fez-search-item">
            <span class="fez-search-label">地图名称:</span>
            <el-input
              v-model="mapNameSearch"
              placeholder="请输入地图名称"
              clearable
              @input="liveSearch.trigger"
              @keyup.enter="liveSearch.searchNow()"
            />
          </div>
          <div class="fez-search-item">
            <span class="fez-search-label">大陆板块:</span>
            <el-select v-model="continentSearch" placeholder="请选择" @change="liveSearch.searchNow()">
              <el-option v-for="tab in tabs" :key="tab" :label="tab" :value="tab" />
            </el-select>
          </div>
          <div class="fez-search-item">
            <el-button type="primary" @click="liveSearch.searchNow()">搜 索</el-button>
            <el-button @click="onClear">清 空</el-button>
            <el-button text type="primary" @click="showTip = true">关于地图</el-button>
          </div>
        </div>
      </div>

      <div class="content_div">
        <div class="content_tip">地图图鉴（数据更新于：2024年2月14日）</div>
        <div class="title_text">{{ titleText }}</div>
        <div class="map_list">
          <template v-if="mapList.length">
            <div v-for="(item, idx) in mapList" :key="idx" class="map_div">
              <div class="map_img">
                <el-image
                  :src="`/static/img/map/${item.map_name}.png`"
                  :preview-src-list="[`/static/img/map/${item.map_name}.png`]"
                  :initial-index="0"
                  fit="contain"
                  preview-teleported
                  hide-on-click-modal
                />
              </div>
              <div class="map_name">{{ item.map_name }}</div>
              <div class="continent_name">{{ item.continent }}</div>
            </div>
            <LoadMoreTip :loading="loading" :has-more="hasMore" end-text="没有更多地图了" />
          </template>
          <div v-else-if="loaded">很抱歉，暂时没有对应地图数据 >_< ，可尝试搜索其他地图~</div>
        </div>
      </div>
    </div>

    <div class="foot"></div>

    <el-dialog v-model="showTip" title="关于地图系统" width="500px" append-to-body>
      <div>
        该地图查询功能会进行不定时更新，若有误可提醒校长修改。<br>
        有找到的新的地图资源可以及时联系校长添加，（地图不限国服或日服或老地图）。<br>感谢大家~~<br><br>
        地图系统更新时间：2024年2月14日
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import request from '@/utils/request'
import LoadMoreTip from '@/components/common/LoadMoreTip.vue'
import { useLiveSearch } from '@/composables/useLiveSearch'

const tabs = ['所有大陆', '艾斯塞蒂亚大陆', '比克特里昂大陆', '培泰斯塔露大陆', '奥莱奥鲁大陆', '苏陶利塔库大陆', '艾凯路纳鲁大陆', '维纳尔岛', '特殊战', '其它']

const activeTab = ref('所有大陆')
const titleText = ref('所有大陆')
const mapNameSearch = ref('')
const continentSearch = ref('所有大陆')
const mapList = ref([])
const loaded = ref(false)
const loading = ref(false)
const hasMore = ref(true)
const showTip = ref(false)

let number = 20
let lastMapName = ''
let lastContinent = ''

const getMap = async (mapName = '', continent = '', num = 20) => {
  loading.value = true
  try {
    const res = await request.post('/map/get_map', {
      map_name: mapName,
      continent,
      number: num
    })
    const data = res.data
    if (!data || (Array.isArray(data) && data.length === 0)) {
      mapList.value = []
      hasMore.value = false
    } else if (Array.isArray(data)) {
      mapList.value = data
      hasMore.value = data.length >= num
    }
    loaded.value = true
  } catch (e) {
    mapList.value = []
    hasMore.value = false
    loaded.value = true
  } finally {
    loading.value = false
  }
}

const onTabClick = (tab) => {
  number = 20
  window.scrollTo(0, 0)
  activeTab.value = tab
  titleText.value = tab
  mapNameSearch.value = ''
  continentSearch.value = tab
  lastMapName = ''
  const continent = tab === '所有大陆' ? '' : tab
  lastContinent = continent
  getMap('', continent)
}

const onSearch = () => {
  number = 20
  window.scrollTo(0, 0)
  const mapName = mapNameSearch.value
  let continent = continentSearch.value
  activeTab.value = continent
  titleText.value = continent
  if (continent === '所有大陆') {
    continent = ''
  }
  lastMapName = mapName
  lastContinent = continent
  getMap(mapName, continent)
}

// 输入即搜索：防抖 + 相同条件不重复请求
const liveSearch = useLiveSearch(onSearch, {
  getKey: () => [mapNameSearch.value, continentSearch.value]
})

const onClear = () => {
  mapNameSearch.value = ''
  continentSearch.value = '所有大陆'
  liveSearch.reset()
}

const onScroll = () => {
  if (loading.value || !hasMore.value) return
  const scrollTop = window.scrollY
  const scrollHeight = window.innerHeight
  const windowHeight = document.documentElement.scrollHeight

  if (scrollTop + scrollHeight >= windowHeight - 500) {
    number += 10
    getMap(lastMapName, lastContinent, number)
  }
}

onMounted(() => {
  getMap()
  window.addEventListener('scroll', onScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<style scoped lang="scss">
@import '@/styles/legacy/map.scss';

/* el-image 预览容器：占满 map_img，保持原图片尺寸与放大光标 */
.map_img :deep(.el-image) {
  width: 100%;
  height: 100%;
  cursor: zoom-in;
}

.map_img :deep(.el-image__inner) {
  width: 100%;
  height: 100%;
  object-fit: contain;
}
</style>
