﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿<template>
  <div class="main">
    <PageSkeleton v-if="pageLoading" :variant="isMobile ? 'notice-mb' : 'notice-pc'" />
    <template v-else>
    <div class="home_content">
      <video width="100%" autoplay="autoplay" loop="loop" muted="muted">
        <source :src="videoUrl" type="video/mp4">
      </video>

      <div class="start_img">
        <img src="/static/img/game_notice/top.png" alt="">
      </div>

      <div class="left_top_img">
        <img src="/static/img/game_notice/top.png" alt="">
      </div>

      <div class="main_content">
        <div class="box_nav">
          <div class="notice_box">
            <div class="n_top">
              <div class="top_title">
                <span>游戏公告</span>
              </div>
            </div>

            <div class="n_body">
              <div class="left_item">
                <div class="l_notice_nav">
                  <div class="l_notice_title_box">
                    <div class="l_notice_title">往期公告（持续更新）</div>
                    <el-button
                      class="search_btn"
                      text
                      :icon="Search"
                      title="搜索"
                      @click="openSearch"
                    />
                  </div>
                  <div
                    ref="noticeListRef"
                    class="l_notice_list"
                    @scroll="onNoticeScroll"
                  >
                    <div class="l_notice_list_item">
                      <div
                        v-for="item in noticeList"
                        :key="item.game_notice_id"
                        :id="item.game_notice_id"
                        class="l_notice_item"
                        :class="{ active: currentNoticeId === item.game_notice_id }"
                        @click="selectNotice(item)"
                      >
                        <div class="l_notice_name">{{ item.notice_name }}</div>
                        <div class="l_notice_date">{{ formatDate(item.notice_date) }}</div>
                      </div>
                      <LoadMoreTip :loading="noticeLoading" :has-more="noticeHasMore" end-text="没有更多公告了" />
                    </div>
                  </div>
                </div>

                <div class="l_about_nav">
                  <div class="l_about_item">
                    <div class="l_chat">
                      <div class="chat_qrcode">
                        <img src="/static/img/common/qqcode2.png" alt="图片走丢了 >_<">
                      </div>
                      <div class="chat_groups">幻想大陆交流群<br>QQ：160573232</div>
                    </div>
                  </div>
                </div>
              </div>

              <div class="right_item">
                <div class="r_notice_detailed">
                  <div class="r_notice_head">
                    <div class="r_notice_title">公告内容</div>
                  </div>

                  <div class="r_notice_item">
                    <div class="r_notice_text" v-html="noticeText"></div>
                  </div>
                </div>

                <div class="r_game_assets">
                  <div class="r_assets_head">
                    <div class="r_assets_title">游戏素材（仅供参考，以正式上线为准）</div>
                  </div>
                  <div class="r_assets_nav">
                    <div class="r_assets_list">
                      <div class="r_assets_list_item">
                        <template v-if="assetsList.length">
                          <div
                            v-for="(a, i) in assetsList"
                            :key="i"
                            class="r_assets_item"
                            :img_index="i"
                            @click="openImgPreview(i)"
                          >
                            <div class="r_assets_img">
                              <img :src="`/static/img/game_notice/equip/${a.assets_src}`" alt="">
                            </div>
                            <div class="r_assets_name">{{ a.assets_name }}</div>
                          </div>
                        </template>
                        <span v-else>暂无相关游戏素材 >-<</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div class="n_bottom"></div>
          </div>
        </div>
      </div>
    </div>

    <!-- 移动端 -->
    <div class="m_home_content">
      <div class="m_main_content">
        <div class="m_box_nav">
          <div class="m_notice_box">
            <div class="m_n_top">
              <div class="m_open_left_btn" @click="openMobileLeft">
                <img src="/static/img/game_notice/open.svg" alt="">
              </div>
              <div class="m_top_title">
                <span>游戏公告</span>
              </div>
              <div class="m_search_btn" @click="openSearch">
                <img src="/static/img/game_notice/search.svg" alt="搜索">
              </div>
            </div>

            <div class="m_n_body">
              <div class="m_left_item">
                <div class="m_l_about_nav">
                  <div class="m_l_about_item">
                    <div class="m_about_img">
                      <img src="/static/img/feztheme/1.png" alt="">
                    </div>
                    <div class="m_l_chat">
                      <div class="m_chat_qrcode">
                        <img src="/static/img/common/qqcode2.png" alt="图片走丢了 >_<">
                      </div>
                      <div class="m_chat_groups">幻想大陆QQ交流群：160573232</div>
                    </div>
                  </div>
                </div>
              </div>

              <div class="right_item">
                <div class="r_notice_detailed">
                  <div class="r_notice_head">
                    <div class="r_notice_title">公告内容</div>
                  </div>
                  <div class="r_notice_item">
                    <div class="r_notice_text" v-html="noticeText"></div>
                  </div>
                </div>

                <div class="r_game_assets">
                  <div class="r_assets_head">
                    <div class="r_assets_title">游戏素材（仅供参考，以正式上线为准）</div>
                  </div>
                  <div class="r_assets_nav">
                    <div class="r_assets_list">
                      <div class="r_assets_list_item">
                        <template v-if="assetsList.length">
                          <div
                            v-for="(a, i) in assetsList"
                            :key="i"
                            class="r_assets_item"
                            :img_index="i"
                            @click="openImgPreview(i)"
                          >
                            <div class="r_assets_img">
                              <img :src="`/static/img/game_notice/equip/${a.assets_src}`" alt="">
                            </div>
                            <div class="r_assets_name">{{ a.assets_name }}</div>
                          </div>
                        </template>
                        <span v-else>暂无相关游戏素材 >-<</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div class="n_bottom"></div>
          </div>
        </div>
      </div>

      <div
        class="m_l_notice_nav_box"
        :class="{ open: mobileLeftOpen }"
        @click="closeMobileLeft"
      >
        <div class="m_l_notice_nav" @click.stop>
          <div class="m_l_notice_title">往期公告（持续更新）</div>
          <div
            ref="mNoticeListRef"
            class="m_l_notice_list"
            @scroll="onMobileNoticeScroll"
          >
            <div class="m_l_notice_list_item">
              <div
                v-for="item in noticeList"
                :key="item.game_notice_id"
                :id="item.game_notice_id"
                class="m_l_notice_item"
                :class="{ active: currentNoticeId === item.game_notice_id }"
                @click="selectNotice(item); closeMobileLeft()"
              >
                <div class="l_notice_name">{{ item.notice_name }}</div>
                <div class="l_notice_date">{{ formatDate(item.notice_date) }}</div>
              </div>
              <LoadMoreTip :loading="noticeLoading" :has-more="noticeHasMore" end-text="没有更多公告了" />
            </div>
          </div>
        </div>
      </div>
    </div>
    </template>

    <!-- 图片预览（Teleport 到 body，避免被 el-dialog 等层叠上下文盖住） -->
    <Teleport to="body">
      <div v-show="imgPreviewVisible" class="img_detailed_box">
        <div class="imgdt_body_box">
          <div class="img_name_box">
            <span class="img_name">{{ previewName }}</span>
          </div>
          <div class="img_close" @click="imgPreviewVisible = false">
            <el-icon><Close /></el-icon>
          </div>
          <div class="img_left_arrow img_arrow" @click="prevImg">
            <img src="/static/img/game_notice/l_arrow.svg" alt="">
          </div>
          <div class="imgdt_nav">
            <img :src="previewUrl" alt="">
          </div>
          <div class="img_right_arrow img_arrow" @click="nextImg">
            <img src="/static/img/game_notice/r_arrow.svg" alt="">
          </div>
        </div>
      </div>
    </Teleport>

    <!-- 搜索弹窗（Element Plus Dialog） -->
    <el-dialog
      v-if="!isMobile"
      v-model="searchVisible"
      title="搜索公告"
      width="680px"
      append-to-body
      :show-close="true"
      class="search-notice-dialog"
      @opened="dialogFocusSearch"
    >
      <div class="search-notice-header">
        <el-input
          v-model="searchKeyword"
          class="search-notice-input"
          placeholder="输入关键字搜索公告，回车即可搜索"
          clearable
          size="large"
          @input="handleSearchInput"
          @keyup.enter="doSearch(false)"
          @clear="searchKeyword = ''"
        >
          <template #prefix>
            <el-icon class="search-notice-input-icon"><Search /></el-icon>
          </template>
          <template #append>
            <el-button type="primary" size="large" @click="doSearch(false)">搜索</el-button>
          </template>
        </el-input>
      </div>
      <div class="search-notice-body">
        <div
          ref="searchResultRef"
          class="search_result_list"
          @scroll="onSearchScroll"
        >
          <template v-if="searchResults.length">
            <div
              v-for="item in searchResults"
              :key="'s_' + item.game_notice_id"
              class="search_result_item"
              @click="openDetailFromSearch(item)"
            >
              <div class="search_result_left">
                <div class="notice_name">{{ item.notice_name }}</div>
                <div class="notice_date">{{ formatDate(item.notice_date) }}</div>
              </div>
              <div class="search_result_right">
                <div class="notice_summary" v-html="item.summary || ''"></div>
              </div>
            </div>
            <LoadMoreTip v-if="searchResults.length" :loading="searchLoading" :has-more="searchHasMore" end-text="没有更多公告了" />
          </template>
          <div v-else-if="searchLoading" class="search_empty">
            <div class="search_empty_icon">
              <el-icon class="is-loading"><Loading /></el-icon>
            </div>
            <p class="search_empty_title">搜索中...</p>
          </div>
          <div v-else-if="searchDoneKeyword" class="search_empty">
            <div class="search_empty_icon">
              <el-icon><Search /></el-icon>
            </div>
            <p class="search_empty_title">暂无相关公告</p>
            <span class="search_empty_tip">没有找到与「{{ searchDoneKeyword }}」匹配的内容，换个关键字试试吧~</span>
          </div>
          <div v-else class="search_empty">
            <div class="search_empty_icon">
              <el-icon><Search /></el-icon>
            </div>
            <p class="search_empty_title">输入关键字搜索公告</p>
            <span class="search_empty_tip">支持搜索公告标题与正文内容</span>
          </div>
        </div>
      </div>
    </el-dialog>

    <!-- 移动端：全屏抽屉式搜索（从右向左滑出） -->
    <Transition name="search-drawer">
      <div v-if="isMobile && searchVisible" class="search_modal" @click.self="searchVisible = false">
        <div class="search_modal_content">
          <div class="search_modal_back" @click="searchVisible = false">
            <el-icon><ArrowLeft /></el-icon>
          </div>
          <div class="search_modal_header">
            <div class="search_input_box">
              <div class="search_input_wrap">
                <input
                  class="search_input"
                  v-model="searchKeyword"
                  type="text"
                  placeholder="输入关键字搜索公告"
                  @focus="searchFocused = true"
                  @blur="searchFocused = false"
                  @input="handleSearchInput"
                  @keyup.enter="doSearch(false)"
                />
                <span
                  v-if="searchFocused && searchKeyword"
                  class="search_input_clear"
                  @mousedown.prevent
                  @click="clearSearchInput"
                >
                  <el-icon><Close /></el-icon>
                </span>
              </div>
              <button class="search_submit_btn" @click="doSearch(false)">搜索</button>
            </div>
          </div>
          <div class="search_modal_body">
            <div
              ref="searchResultRef"
              class="search_result_list"
              @scroll="onSearchScroll"
            >
              <template v-if="searchResults.length">
                <div
                  v-for="item in searchResults"
                  :key="'s_' + item.game_notice_id"
                  class="search_result_item"
                  @click="openDetailFromSearch(item)"
                >
                  <div class="search_result_left">
                    <div class="notice_name">{{ item.notice_name }}</div>
                    <div class="notice_date">{{ formatDate(item.notice_date) }}</div>
                  </div>
                  <div class="search_result_right">
                    <div class="notice_summary" v-html="item.summary || ''"></div>
                  </div>
                </div>
                <LoadMoreTip v-if="searchResults.length" :loading="searchLoading" :has-more="searchHasMore" end-text="没有更多公告了" />
              </template>
              <div v-else-if="searchLoading" class="search_empty">
                <div class="search_empty_icon">
                  <el-icon class="is-loading"><Loading /></el-icon>
                </div>
                <p class="search_empty_title">搜索中...</p>
              </div>
              <div v-else-if="searchDoneKeyword" class="search_empty">
                <div class="search_empty_icon">
                  <el-icon><Search /></el-icon>
                </div>
                <p class="search_empty_title">暂无相关公告</p>
                <span class="search_empty_tip">没有找到与「{{ searchDoneKeyword }}」匹配的内容，换个关键字试试吧~</span>
              </div>
              <div v-else class="search_empty">
                <div class="search_empty_icon">
                  <el-icon><Search /></el-icon>
                </div>
                <p class="search_empty_title">输入关键字搜索公告</p>
                <span class="search_empty_tip">支持搜索公告标题与正文内容</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Transition>

    <!-- 公告详情弹窗 -->
    <el-dialog
      v-model="detailVisible"
      :width="isMobile ? '92%' : '700px'"
      append-to-body
      :show-close="true"
      class="notice-detail-dialog"
    >
      <div class="notice_detail_modal_content">
        <div class="notice_detail_modal_header">
          <div class="notice_detail_left">
            <div class="notice_detail_title">{{ detailTitle }}</div>
            <div class="notice_detail_date_title">{{ detailDate }}</div>
          </div>
          <div class="notice_detail_close_btn" @click="detailVisible = false">
            <el-icon><Close /></el-icon>
          </div>
        </div>
        <div class="notice_detail_modal_body">
          <div v-if="detailLoading" class="notice_detail_loading">
            <el-icon class="is-loading"><Loading /></el-icon>
            <span>加载中...</span>
          </div>
          <template v-else>
            <div class="notice_detail_content" v-html="detailText"></div>
            <div class="notice_detail_assets">
            <div class="notice_detail_assets_title">游戏素材（仅供参考，以正式上线为准）</div>
            <div class="notice_detail_assets_list">
              <template v-if="detailAssets.length">
                <div
                  v-for="(a, i) in detailAssets"
                  :key="i"
                  class="notice_detail_asset_item"
                  :img_index="i"
                  @click="openDetailImgPreview(i)"
                >
                  <div class="notice_detail_asset_img">
                    <img :src="`/static/img/game_notice/equip/${a.assets_src}`" alt="">
                  </div>
                  <div class="notice_detail_asset_name">{{ a.assets_name }}</div>
                </div>
              </template>
              <span v-else>暂无相关游戏素材 >-<</span>
            </div>
          </div>
          </template>
        </div>
      </div>
    </el-dialog>

    <!-- 移动端图片预览（搬自 scroll 项目，PC 端不渲染） -->
    <ImagePreview
      v-model="mobilePreviewVisible"
      :images="mobilePreviewImages"
      :names="mobilePreviewNames"
      :start-position="mobilePreviewStart"
    />
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, nextTick } from 'vue'
import { ElMessage } from 'element-plus'
import { Search, Loading, Close, ArrowLeft } from '@element-plus/icons-vue'
import ImagePreview from '@/components/common/ImagePreview.vue'
import LoadMoreTip from '@/components/common/LoadMoreTip.vue'
import PageSkeleton from '@/components/common/PageSkeleton.vue'
import { useOverlayBack } from '@/composables/useOverlayBack'
import {
  getGameNoticeList,
  getGameNotice,
  getGameNoticeAssets,
  searchGameNotice
} from '@/api/game_notice'

const isMobile = ref(false)
const pageLoading = ref(true)
const videoUrl = '/static/video/game_notice/game_notice_vd.mp4'

// 公告列表
const noticeList = ref([])
const page = ref(1)
const pageSize = 30
const scrollFlag = ref(0)
const noticeLoading = ref(false)
const noticeHasMore = ref(true)
const currentNoticeId = ref('')
const noticeText = ref('')
const assetsList = ref([])

const noticeListRef = ref(null)
const mNoticeListRef = ref(null)

// 图片预览
const imgPreviewVisible = ref(false)
const previewUrl = ref('')
const previewName = ref('')
const previewIndex = ref(0)
const previewImages = ref([]) // [{url, name}]
// 移动端图片预览（搬自 scroll 项目的 ImagePreview 组件：轮播 + 图片正上方名称）
const mobilePreviewVisible = ref(false)
const mobilePreviewImages = ref([])
const mobilePreviewNames = ref([])
const mobilePreviewStart = ref(0)

// 搜索
const searchVisible = ref(false)
const searchKeyword = ref('')
const searchResults = ref([])
const searchPage = ref(1)
const searchScrollFlag = ref(0)
const searchLoading = ref(false)
const searchHasMore = ref(true)
const searchResultRef = ref(null)
// 防竞态条件：每次新请求递增，旧请求回来时 id 不匹配就丢弃
let searchRequestId = 0
// 上次成功搜索的关键字：内容未变化时不再重复请求
const lastSearchedKeyword = ref('')
// 已完成搜索的关键字（用于展示“暂无相关公告”空状态）
const searchDoneKeyword = ref('')
// 移动端输入框是否聚焦（聚焦时显示清除按钮）
const searchFocused = ref(false)

// 公告详情弹窗
const detailVisible = ref(false)
const detailLoading = ref(false)
const detailTitle = ref('')
const detailDate = ref('')
const detailText = ref('')
const detailAssets = ref([])

// 移动端
const mobileLeftOpen = ref(false)

const checkMobile = () => {
  isMobile.value = window.innerWidth <= 768
}

const formatDate = (dateStr) => {
  if (!dateStr) return ''
  return dateStr.substr(0, 10).replace(/-/g, '/')
}

const loadNoticeList = async (isAppend = false) => {
  noticeLoading.value = true
  if (!isAppend) noticeHasMore.value = true
  try {
    const res = await getGameNoticeList({
      page: page.value,
      pageSize
    })
    const data = res.data
    if (!Array.isArray(data) || data.length === 0) {
      noticeHasMore.value = false
      scrollFlag.value = 0
      return
    }
    if (isAppend) {
      noticeList.value = [...noticeList.value, ...data]
    } else {
      noticeList.value = data
    }
    noticeHasMore.value = data.length >= pageSize
    await nextTick()
    if (currentNoticeId.value === '' && noticeList.value.length > 0) {
      selectNotice(noticeList.value[0])
    }
    setTimeout(() => {
      scrollFlag.value = 0
    }, 1000)
  } catch (e) {
    scrollFlag.value = 0
  } finally {
    noticeLoading.value = false
  }
}

const selectNotice = async (item) => {
  currentNoticeId.value = item.game_notice_id
  try {
    const res = await getGameNotice({ game_notice_id: item.game_notice_id })
    const data = res.data
    if (Array.isArray(data) && data[0]) {
      noticeText.value = data[0].notice_text || ''
    }
  } catch (e) {
    noticeText.value = ''
  }
  try {
    const res = await getGameNoticeAssets({ game_notice_id: item.game_notice_id })
    const data = res.data
    assetsList.value = Array.isArray(data) ? data : []
  } catch (e) {
    assetsList.value = []
  }
}

const onNoticeScroll = () => {
  if (scrollFlag.value === 1) return
  const el = noticeListRef.value
  if (!el) return
  if (el.scrollTop + el.clientHeight >= el.scrollHeight - 30) {
    scrollFlag.value = 1
    page.value += 1
    loadNoticeList(true)
  }
}

const onMobileNoticeScroll = () => {
  if (scrollFlag.value === 1) return
  const el = mNoticeListRef.value
  if (!el) return
  if (el.scrollTop + el.clientHeight >= el.scrollHeight - 30) {
    scrollFlag.value = 1
    page.value += 1
    loadNoticeList(true)
  }
}

// 移动端：打开图片预览（搬自 scroll 项目的 ImagePreview 组件）
const openMobilePreview = (images, names, startIndex) => {
  mobilePreviewImages.value = images
  mobilePreviewNames.value = names
  mobilePreviewStart.value = startIndex
  mobilePreviewVisible.value = true
}

// 图片预览
const openImgPreview = (index) => {
  const images = assetsList.value.map((a) => `/static/img/game_notice/equip/${a.assets_src}`)
  const names = assetsList.value.map((a) => a.assets_name)
  if (isMobile.value) {
    openMobilePreview(images, names, index)
    return
  }
  previewImages.value = assetsList.value.map((a) => ({
    url: `/static/img/game_notice/equip/${a.assets_src}`,
    name: a.assets_name
  }))
  previewIndex.value = index
  updatePreview()
  imgPreviewVisible.value = true
}

const openDetailImgPreview = (index) => {
  const images = detailAssets.value.map((a) => `/static/img/game_notice/equip/${a.assets_src}`)
  const names = detailAssets.value.map((a) => a.assets_name)
  if (isMobile.value) {
    openMobilePreview(images, names, index)
    return
  }
  previewImages.value = detailAssets.value.map((a) => ({
    url: `/static/img/game_notice/equip/${a.assets_src}`,
    name: a.assets_name
  }))
  previewIndex.value = index
  updatePreview()
  imgPreviewVisible.value = true
}

const updatePreview = () => {
  const img = previewImages.value[previewIndex.value]
  if (img) {
    previewUrl.value = img.url
    previewName.value = img.name
  }
}

const prevImg = () => {
  if (previewImages.value.length === 0) return
  previewIndex.value = previewIndex.value > 0
    ? previewIndex.value - 1
    : previewImages.value.length - 1
  updatePreview()
}

const nextImg = () => {
  if (previewImages.value.length === 0) return
  previewIndex.value = previewIndex.value < previewImages.value.length - 1
    ? previewIndex.value + 1
    : 0
  updatePreview()
}

// 打开搜索弹窗：保留上次的输入和结果（缓存），除非刷新页面
const openSearch = () => {
  searchVisible.value = true
}

// 移动端：清除输入框内容（保持聚焦，清空按钮不消失）
const clearSearchInput = () => {
  searchKeyword.value = ''
  searchFocused.value = true
}

// el-dialog opened 回调：自动 focus 搜索输入框（体验更好）
const dialogFocusSearch = async () => {
  await nextTick()
  const root = document.querySelector('.search-notice-dialog .el-input__wrapper')
  const input = root?.querySelector('input')
  if (input) {
    input.focus()
  }
}

const doSearch = async (isLoadMore = false) => {
  const kw = searchKeyword.value.trim()
  if (!kw) return

  // 非翻页模式：关键字与上次搜索相同则不重复执行
  if (!isLoadMore && kw === lastSearchedKeyword.value) return

  // 非翻页模式：每次都从干净状态开始（换关键字时旧结果先清空再请求新的）
  if (!isLoadMore) {
    searchPage.value = 1
    searchResults.value = []
    searchScrollFlag.value = 0
    searchDoneKeyword.value = ''
    searchHasMore.value = true
  }

  // 防竞态：给本次请求一个唯一 id，旧请求回来时 id 对不上就丢弃
  const myId = ++searchRequestId
  searchLoading.value = true
  try {
    const res = await searchGameNotice({
      keyword: kw,
      page: searchPage.value
    })
    // 请求回来时已经不是最新请求 → 丢弃，不覆盖别人的结果
    if (myId !== searchRequestId) return

    const data = res.data
    if (data && data.error) {
      ElMessage.error('搜索失败: ' + data.error_message)
    } else if (Array.isArray(data)) {
      if (isLoadMore) {
        searchResults.value = [...searchResults.value, ...data]
      } else {
        searchResults.value = data
        lastSearchedKeyword.value = kw
        searchDoneKeyword.value = kw
      }
      searchScrollFlag.value = data.length === 0 ? 1 : 0
      if (data.length === 0) searchHasMore.value = false
    }
  } catch (e) {
    searchScrollFlag.value = 0
  } finally {
    // 只在自己还是最新请求时才清 loading
    if (myId === searchRequestId) searchLoading.value = false
  }
}

// 输入即搜索：防抖 300ms（doSearch 内部已做相同关键字去重与竞态处理）
let searchInputTimer = null
const handleSearchInput = () => {
  if (searchInputTimer) clearTimeout(searchInputTimer)
  searchInputTimer = setTimeout(() => {
    searchInputTimer = null
    doSearch(false)
  }, 300)
}

onUnmounted(() => {
  if (searchInputTimer) clearTimeout(searchInputTimer)
})

const onSearchScroll = () => {
  if (searchScrollFlag.value === 1) return
  if (searchLoading.value) return
  const el = searchResultRef.value
  if (!el) return
  if (el.scrollTop + el.clientHeight >= el.scrollHeight - 30) {
    searchScrollFlag.value = 1
    searchPage.value += 1
    doSearch(true)
  }
}

// 公告详情：先打开弹窗并显示加载中，再异步拉取内容
const showNoticeDetail = async (item) => {
  detailTitle.value = item.notice_name
  detailDate.value = item.notice_date
  detailText.value = ''
  detailAssets.value = []
  detailLoading.value = true
  detailVisible.value = true
  try {
    const [textRes, assetsRes] = await Promise.all([
      getGameNotice({ game_notice_id: item.game_notice_id }).catch(() => null),
      getGameNoticeAssets({ game_notice_id: item.game_notice_id }).catch(() => null)
    ])
    const textData = textRes?.data
    if (Array.isArray(textData) && textData[0]) {
      detailText.value = textData[0].notice_text || ''
    }
    const assetsData = assetsRes?.data
    detailAssets.value = Array.isArray(assetsData) ? assetsData : []
  } finally {
    detailLoading.value = false
  }
}

// 搜索结果点击：打开详情（不关闭搜索弹窗，方便连续查看）
const openDetailFromSearch = (item) => {
  showNoticeDetail(item)
}

// 移动端左侧面板
const openMobileLeft = () => {
  mobileLeftOpen.value = true
}

const closeMobileLeft = () => {
  mobileLeftOpen.value = false
}

const onKeydown = (e) => {
  if (e.keyCode === 27) {
    if (imgPreviewVisible.value) {
      imgPreviewVisible.value = false
    }
  }
}

// ===== 移动端：拦截本页的横向滑动 =====
// 浏览器会把“页面无法横向滚动时的左右滑动”识别为左滑返回手势。
// 首页通过 touchmove preventDefault 接管横向滑动，所以不会触发返回；
// 这里对整页做同样处理（图片预览、输入框除外），避免搜索/详情/素材区左滑返回。
// 详情弹窗被 teleport 到 body，用整页监听可以稳定覆盖，不依赖具体弹层结构。
// 图片预览（左右切图）和搜索窗口（返回关闭）需要保留横向手势，其余区域一律拦截
const H_SWIPE_ALLOW = '.van-image-preview, .search_modal, input, textarea, [contenteditable="true"]'
let guardActive = false
let guardStartX = 0
let guardStartY = 0

const onGuardTouchStart = (e) => {
  if (!isMobile.value || !e.touches.length) return
  const target = e.target
  if (target.closest && target.closest(H_SWIPE_ALLOW)) {
    guardActive = false
    return
  }
  guardActive = true
  guardStartX = e.touches[0].clientX
  guardStartY = e.touches[0].clientY
}

const onGuardTouchMove = (e) => {
  if (!guardActive || !e.touches.length) return
  const dx = Math.abs(e.touches[0].clientX - guardStartX)
  const dy = Math.abs(e.touches[0].clientY - guardStartY)
  // 只有横向位移明显时才拦截，避免影响纵向滚动
  if (dx > 8 && dx > dy * 1.2 && e.cancelable) {
    e.preventDefault()
  }
}

// ===== 弹层返回键：搜索窗口 / 公告详情 / 公告列表栏 =====
// 打开时压入历史记录，返回手势或返回键只关闭弹层，不离开公告页
useOverlayBack(searchVisible, () => { searchVisible.value = false })
useOverlayBack(detailVisible, () => { detailVisible.value = false })
useOverlayBack(mobileLeftOpen, () => { mobileLeftOpen.value = false })

onMounted(async () => {
  checkMobile()
  window.addEventListener('resize', checkMobile)
  window.addEventListener('keydown', onKeydown)
  document.addEventListener('touchstart', onGuardTouchStart, { passive: true })
  document.addEventListener('touchmove', onGuardTouchMove, { passive: false })
  // 首屏公告列表 + 首条公告内容加载完成前展示骨架屏
  try {
    await loadNoticeList()
  } catch (e) {
    // 加载失败时展示空态，不阻塞骨架屏退出
  } finally {
    pageLoading.value = false
  }
})

onUnmounted(() => {
  window.removeEventListener('resize', checkMobile)
  window.removeEventListener('keydown', onKeydown)
  document.removeEventListener('touchstart', onGuardTouchStart)
  document.removeEventListener('touchmove', onGuardTouchMove)
})
</script>

<style scoped lang="scss">
@import '@/styles/legacy/game_notice.scss';
</style>

<!--
  全局样式（非 scoped）：
  el-dialog / ImagePreview 等组件会 teleport 到 body，scoped 样式命中不到，
  所以相关覆盖统一写在这里。
-->
<style lang="scss">
/* ========== PC 端搜索弹窗（Element Plus Dialog） ========== */
.el-overlay .search-notice-dialog {
  border-radius: 12px;
  overflow: hidden;
  margin-top: 6vh;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.18) !important;
}

.el-overlay .search-notice-dialog .el-dialog__header {
  padding: 22px 28px 16px;
  margin-right: 0;
  background: linear-gradient(135deg, #fdf4f7 0%, #f8f9fc 100%);
  border-bottom: 1px solid rgba(233, 30, 99, 0.08);
}

.el-overlay .search-notice-dialog .el-dialog__title {
  font-size: 18px;
  font-weight: 600;
  color: #1a1a2e;
}

.el-overlay .search-notice-dialog .el-dialog__headerbtn {
  top: 22px;
  right: 20px;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  transition: background .2s;
}

.el-overlay .search-notice-dialog .el-dialog__headerbtn:hover {
  background: rgba(233, 30, 99, 0.1);
}

.el-overlay .search-notice-dialog .el-dialog__body {
  padding: 24px 28px 28px;
}

/* 搜索输入框 */
.search-notice-header {
  margin-bottom: 16px;
}

.search-notice-input-icon {
  font-size: 16px;
  color: #909399;
}

.search-notice-input .el-input-group__append {
  background: #E91E63;
  border-color: #E91E63;
  color: #fff;
  transition: background .2s;
}

.search-notice-input .el-input-group__append:hover {
  background: #d81b5c;
}

.search-notice-input .el-input-group__append .el-button {
  background: transparent;
  border: none;
  color: #fff;
}

.search-notice-input .el-input__wrapper.is-focus {
  box-shadow: 0 0 0 1px #E91E63 inset !important;
}

/* 搜索结果区：固定高度，有无内容时窗口高度一致 */
.search-notice-body {
  height: 55vh;
  min-height: 300px;
}

.search-notice-body .search_result_list {
  height: 100%;
  max-height: none;
  box-sizing: border-box;
}

/* 滚动加载更多提示 */
.search_loading_more {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 14px 0;
  color: #909399;
  font-size: 13px;
}

/* 公告详情加载中 */
.notice_detail_loading {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 240px;
  color: #909399;
  font-size: 14px;
}

/* 搜索结果卡片 hover 更顺滑 */
.search-result-item {
  transition: all .25s ease !important;
}

/* 图片预览：全局兜底最高层级，确保压过所有弹窗 */
.img_detailed_box {
  z-index: 2147483647 !important;
}

/* PC 端详情弹窗：顶部间距与搜索弹窗保持一致 */
.el-overlay .el-dialog.notice-detail-dialog {
  margin-top: 6vh;
}

/* 详情弹窗自定义关闭按钮：PC 端已有 el-dialog 自带关闭，移动端才显示 */
.notice_detail_close_btn {
  display: none;
}

/* ========== 移动端详情弹窗适配 ========== */
@media screen and (max-width: 800px) {
  /* 搜索结果点开的公告详情弹窗（el-dialog，append-to-body → 全局覆盖） */
  .el-overlay .el-dialog.notice-detail-dialog {
    width: 92% !important;
    margin-top: 6vh !important;
  }
  .el-dialog.notice-detail-dialog .el-dialog__header {
    display: none;
  }
  .el-dialog.notice-detail-dialog .el-dialog__body {
    padding: 0;
  }
  .el-dialog.notice-detail-dialog .notice_detail_modal_content {
    position: relative;
    width: 100%;
    max-width: none;
    /* 6vh(顶部) + 78vh(内容) = 84vh，保证不超出屏幕高度 */
    max-height: 78vh;
  }
  .el-dialog.notice-detail-dialog .notice_detail_modal_header {
    padding: 14px 16px;
    padding-right: 48px;
  }
  .el-dialog.notice-detail-dialog .notice_detail_close_btn {
    position: absolute;
    top: 10px;
    right: 10px;
    z-index: 3;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    color: #61666d;
    background: rgba(0, 0, 0, 0.06);
    border-radius: 50%;
    cursor: pointer;
  }
  .el-dialog.notice-detail-dialog .notice_detail_close_btn .el-icon {
    font-size: 16px;
  }
  .el-dialog.notice-detail-dialog .notice_detail_title {
    font-size: 16px;
  }
  .el-dialog.notice-detail-dialog .notice_detail_modal_body {
    padding: 0 16px 16px;
  }
  .el-dialog.notice-detail-dialog .notice_detail_content {
    font-size: 15px;
  }
  /* 素材图一行 2 张，尽量占满宽度 */
  .el-dialog.notice-detail-dialog .notice_detail_assets_list {
    gap: 10px;
  }
  .el-dialog.notice-detail-dialog .notice_detail_asset_item {
    width: calc(50% - 5px);
  }
  .el-dialog.notice-detail-dialog .notice_detail_asset_img {
    width: 100%;
    height: auto;
  }
  .el-dialog.notice-detail-dialog .notice_detail_asset_img img {
    width: 100%;
    height: auto;
    object-fit: contain;
  }
}
</style>
