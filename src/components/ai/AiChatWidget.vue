<template>
  <!-- 悬浮入口：可上下拖动，长按可隐藏 -->
  <div
    v-if="!fabHidden"
    class="ai-fab"
    :class="{ 'is-dragging': fabDragging }"
    :style="isMobile ? { bottom: fabBottom + 'px' } : null"
    :title="isMobile ? 'AI 助手（可上下拖动，长按隐藏）' : 'AI 助手'"
    @pointerdown="onFabPointerDown"
    @pointermove="onFabPointerMove"
    @pointerup="onFabPointerEnd"
    @pointercancel="onFabPointerEnd"
    @touchstart.prevent
    @contextmenu.prevent
    @selectstart.prevent
    @dragstart.prevent
  >
    <img src="/aichat.svg" class="ai-fab-icon" alt="AI" draggable="false">
    <span class="ai-fab-text">AI</span>
  </div>

  <!-- 长按隐藏确认：挂到 body，fixed 全屏遮罩 -->
  <Teleport to="body">
    <div v-if="fabHideConfirm" class="ai-confirm-mask" @click.self="fabHideConfirm = false">
      <div class="ai-confirm-box">
        <div class="ai-confirm-title">隐藏 AI 助手</div>
        <div class="ai-confirm-text">隐藏后可从侧边菜单栏的「AI 助手」重新找回。</div>
        <div class="ai-confirm-btns">
          <button class="ai-confirm-btn" @click="fabHideConfirm = false">取消</button>
          <button class="ai-confirm-btn ai-confirm-ok" @click="hideFab">隐藏</button>
        </div>
      </div>
    </div>
  </Teleport>

  <!-- 对话窗口（移动端从右侧抽屉式滑入滑出，PC 端无动画） -->
  <Transition name="ai-slide" :css="isMobile">
    <div
      v-if="visible"
      class="ai-chat-window"
      :class="{ 'is-mobile': isMobile }"
      :style="isMobile ? null : { left: winLeft + 'px', top: winTop + 'px', width: winWidth + 'px', height: winHeight + 'px' }"
    >
    <div class="ai-chat-header" @mousedown="onDragStart">
      <el-icon
        v-if="isMobile"
        class="ai-icon-btn ai-back-btn"
        title="返回"
        @click.stop="closeChat"
      >
        <ArrowLeftBold />
      </el-icon>
      <div class="ai-chat-title">
        <img src="/aichat.svg" class="ai-chat-title-icon" alt="AI">
        <span>小尼 · AI 助手（内测中）</span>
      </div>
      <div v-if="!isMobile" class="ai-chat-actions">
        <el-icon
          class="ai-icon-btn"
          title="最小化"
          @click.stop="closeChat"
        >
          <Minus />
        </el-icon>
      </div>
    </div>

    <div ref="msgListRef" class="ai-chat-messages" @scroll.passive="onMsgScroll">
      <div v-if="loadingHistory" class="ai-history-loading">
        <span class="ai-history-spinner"></span>
        <span>加载历史记录…</span>
      </div>
      <div v-if="messages.length === 0 && !loadingHistory" class="ai-chat-empty">
        <img src="/aichat.svg" class="ai-empty-icon" alt="AI">
        <p>你好呀，我是樱花小镇的 AI 助手「小尼」</p>
        <p class="ai-hint">可以问我：某件装备叫什么？怪物在哪里刷？技能伤害加成多少？本站怎么用？</p>
      </div>
      <div
        v-for="(msg, idx) in messages"
        :key="msg.key || 'm-' + idx"
        class="ai-msg"
        :class="msg.role"
      >
        <div class="ai-msg-bubble">
          <div v-if="msg.streaming && !msg.content" class="ai-msg-content">
            <span class="ai-thinking">
              <span class="ai-thinking-dot"></span>
              <span class="ai-thinking-dot"></span>
              <span class="ai-thinking-dot"></span>
              <span class="ai-thinking-text">正在思考</span>
            </span>
          </div>
          <div
            v-else
            class="ai-msg-content"
            v-html="renderContent(msg.content)"
            @click="onContentClick"
          ></div>
        </div>

        <div
          v-if="msg.role === 'assistant' && !msg.streaming && msg.content"
          class="ai-msg-actions"
        >
          <button type="button" class="ai-msg-action" title="复制" @click="copyMessage(msg)">
            <el-icon><CopyDocument /></el-icon>
          </button>
          <button
            type="button"
            class="ai-msg-action"
            :class="{ 'is-active': msg.fbLiked }"
            title="点赞"
            @click="likeMessage(msg)"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-1z" />
            </svg>
          </button>
          <button
            type="button"
            class="ai-msg-action"
            :class="{ 'is-active': msg.fbDisliked || msg.fbOpen }"
            title="踩"
            @click="openFeedback(msg)"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path class="ai-icon-down" d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-1z" />
            </svg>
          </button>
        </div>

        <div
          v-if="msg.fbOpen"
          class="ai-feedback"
          :data-fb-key="msgKey(msg, idx)"
        >
          <div class="ai-feedback-label">问题分类（至少选一项）</div>
          <div class="ai-feedback-checks">
            <label v-for="cat in FEEDBACK_CATEGORIES" :key="cat" class="ai-feedback-check">
              <input v-model="msg.fbCats" type="checkbox" :value="cat" />
              <span>{{ cat }}</span>
            </label>
          </div>
          <div class="ai-feedback-label">描述</div>
          <textarea
            v-model="msg.fbText"
            class="ai-feedback-text"
            rows="3"
            maxlength="500"
            placeholder="请输入问题、预期结果。您的反馈是我们变好的关键，感谢你的支持~"
          ></textarea>
          <div class="ai-feedback-footer">
            <button type="button" class="ai-feedback-btn" @click="closeFeedback(msg)">取消</button>
            <button
              type="button"
              class="ai-feedback-btn ai-feedback-submit"
              :disabled="msg.fbSubmitting"
              @click="submitFeedback(msg)"
            >
              {{ msg.fbSubmitting ? '提交中…' : '提交' }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <div v-if="allowed && isLowQuota" class="ai-low-quota">
      今日对话次数不多了（剩余 {{ remaining }} 次），如需增加请联系校长或管理员
    </div>

    <div v-if="!allowed" class="ai-no-permission">你暂无对话权限</div>

    <div class="ai-chat-input">
      <button
        v-if="showScrollBottom"
        type="button"
        class="ai-scroll-bottom"
        title="回到底部"
        @click="scrollToBottomSmooth"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </button>
      <div class="ai-input-resize-handle" title="拖拽调整输入区高度" @mousedown="onInputDragStart"></div>
      <div class="ai-input-box">
        <textarea
          ref="textareaRef"
          v-model="input"
          class="ai-textarea"
          :style="{ height: textareaHeight + 'px' }"
          :placeholder="allowed ? (isMobile ? '输入问题，最多 100 字' : '输入问题，最多 100 字，回车发送') : '你暂无对话权限'"
          :maxlength="INPUT_MAX_LEN"
          :disabled="loading || !allowed"
          @keydown="onKeydown"
        ></textarea>
        <div class="ai-input-footer">
          <div class="ai-input-meta">
            <span class="ai-quota">{{ allowed ? `今日剩余 ${remaining === null ? '—' : remaining} 次` : '你暂无对话权限' }}</span>
            <span class="ai-input-count" :class="{ 'is-full': inputLength >= INPUT_MAX_LEN }">
              {{ inputLength }}/{{ INPUT_MAX_LEN }}
            </span>
          </div>
          <el-button
            class="ai-send-btn"
            :loading="loading"
            :disabled="!allowed || !input.trim() || remaining === 0"
            @click="sendMessage"
          >
            发送
          </el-button>
        </div>
      </div>
    </div>


    <div class="ai-resize-handle ai-resize-n" @mousedown="onResizeStart($event, 't')"></div>
    <div class="ai-resize-handle ai-resize-s" @mousedown="onResizeStart($event, 'b')"></div>
    <div class="ai-resize-handle ai-resize-e" @mousedown="onResizeStart($event, 'r')"></div>
    <div class="ai-resize-handle ai-resize-w" @mousedown="onResizeStart($event, 'l')"></div>
    <div class="ai-resize-handle ai-resize-ne" @mousedown="onResizeStart($event, 'tr')"></div>
    <div class="ai-resize-handle ai-resize-nw" @mousedown="onResizeStart($event, 'tl')"></div>
    <div class="ai-resize-handle ai-resize-se" @mousedown="onResizeStart($event, 'br')"></div>
    <div class="ai-resize-handle ai-resize-sw" @mousedown="onResizeStart($event, 'bl')"></div>
    </div>
  </Transition>
</template>

<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { ArrowLeftBold, CopyDocument, Minus } from '@element-plus/icons-vue'
import { useUserStore } from '@/stores'
import { useLoginModal } from '@/composables/useLoginModal'
import { getAiHistory, getAiQuota, sendAiFeedback } from '@/api/ai'
import { refreshSession } from '@/utils/request'

const userStore = useUserStore()
const loginModal = useLoginModal()
const router = useRouter()

const visible = ref(false)
const messages = ref([])
const input = ref('')
const inputLength = computed(() => Array.from(input.value || '').length)
const loading = ref(false)
const remaining = ref(null)
const limit = ref(0)
const allowed = ref(true)

// 历史记录分页（向上滚动加载）
const historyCursor = ref(0)
const hasMoreHistory = ref(false)
const loadingHistory = ref(false)
const historyLoaded = ref(false)

// 剩余次数不足提醒
const LOW_QUOTA_THRESHOLD = 5
const lowQuotaNotified = ref(false)
const isLowQuota = computed(
  () => allowed.value && remaining.value !== null && remaining.value > 0 && remaining.value <= LOW_QUOTA_THRESHOLD
)

// 单次提问字数上限（与后端 AI_QUESTION_MAX_LEN 保持一致）
const INPUT_MAX_LEN = 100

// 消息反馈
const FEEDBACK_CATEGORIES = ['内容不准确', '权限不足', '崩溃', '其他']

// 每条 AI 回复独立的反馈状态
const newFbState = () => ({
  fbLiked: false,
  fbDisliked: false,
  fbOpen: false,
  fbCats: [],
  fbText: '',
  fbSubmitting: false
})

// 移动端（窄屏）：全屏展示，回车换行，仅按钮发送；PC 逻辑保持不变
const MOBILE_QUERY = '(max-width: 800px)'
const mobileMql = typeof window !== 'undefined' && window.matchMedia ? window.matchMedia(MOBILE_QUERY) : null
const isMobile = ref(mobileMql ? mobileMql.matches : false)
const onMobileChange = (e) => {
  isMobile.value = e.matches
  if (!e.matches) initPosition()
}

// ===== 悬浮按钮：上下拖动 / 长按隐藏（本地持久化） =====
const FAB_KEY_POS = 'ai_fab_bottom'
const FAB_KEY_HIDDEN = 'ai_fab_hidden'
const FAB_SIZE = 44
const FAB_MIN_BOTTOM = 80
const fabBottom = ref(176)
const fabHidden = ref(false)
const fabDragging = ref(false)
const fabHideConfirm = ref(false)
let fabStartY = 0
let fabStartBottom = 0
let fabMoved = false
let fabLongPressTimer = 0
let fabLongPressFired = false

try {
  const savedPos = Number(window.localStorage.getItem(FAB_KEY_POS))
  if (savedPos > 0) fabBottom.value = savedPos
  fabHidden.value = window.localStorage.getItem(FAB_KEY_HIDDEN) === '1'
} catch (e) {
  // 忽略隐私模式等存储异常
}

const clampFabBottom = (v) => {
  const max = Math.max(FAB_MIN_BOTTOM, window.innerHeight - FAB_SIZE - 56)
  return Math.min(Math.max(v, FAB_MIN_BOTTOM), max)
}

const onFabPointerDown = (e) => {
  if (e.button !== undefined && e.button !== 0) return
  // 禁止长按选中文字、调用系统菜单等浏览器默认行为
  e.preventDefault()
  try {
    e.currentTarget.setPointerCapture(e.pointerId)
  } catch (err) {
    // 忽略不支持指针捕获的环境
  }
  // PC 端保持原样：点击打开
  if (!isMobile.value) return
  fabDragging.value = true
  fabMoved = false
  fabLongPressFired = false
  fabStartY = e.clientY
  fabStartBottom = fabBottom.value
  fabLongPressTimer = window.setTimeout(() => {
    if (fabMoved) return
    fabLongPressFired = true
    fabDragging.value = false
    fabHideConfirm.value = true
  }, 600)
}

const onFabPointerMove = (e) => {
  if (!fabDragging.value) return
  const dy = fabStartY - e.clientY
  if (Math.abs(dy) > 4) {
    fabMoved = true
    window.clearTimeout(fabLongPressTimer)
  }
  if (!fabMoved) return
  fabBottom.value = clampFabBottom(fabStartBottom + dy)
}

const onFabPointerEnd = () => {
  window.clearTimeout(fabLongPressTimer)
  const wasMoved = fabMoved
  fabDragging.value = false
  fabMoved = false
  if (wasMoved) {
    try {
      window.localStorage.setItem(FAB_KEY_POS, String(Math.round(fabBottom.value)))
    } catch (e) {
      // 忽略存储异常
    }
    return
  }
  if (fabLongPressFired) {
    fabLongPressFired = false
    return
  }
  openChat()
}

const hideFab = () => {
  fabHideConfirm.value = false
  fabHidden.value = true
  try {
    window.localStorage.setItem(FAB_KEY_HIDDEN, '1')
  } catch (e) {
    // 忽略存储异常
  }
  ElMessage.success('已隐藏，可从侧边菜单栏的「AI 助手」找回')
}

const restoreFab = () => {
  fabHidden.value = false
  try {
    window.localStorage.removeItem(FAB_KEY_HIDDEN)
  } catch (e) {
    // 忽略存储异常
  }
}

// 侧边栏「AI 助手」入口：恢复悬浮按钮并直接打开聊天窗口
const handleAiChatOpen = () => {
  restoreFab()
  openChat()
}

// 窗口位置与尺寸
const winWidth = ref(380)
const winHeight = ref(560)
const winLeft = ref(0)
const winTop = ref(100)

const textareaHeight = ref(56)
const MIN_INPUT_H = 56
const FOOTER_H = 44

const dragging = ref(false)
let dragOffsetX = 0
let dragOffsetY = 0

const resizing = ref(false)
let resizeDir = ''
let resizeStartX = 0
let resizeStartY = 0
let resizeStartW = 0
let resizeStartH = 0
let resizeStartLeft = 0
let resizeStartTop = 0

let inputDragging = false
let inputDragStartY = 0
let inputDragStartH = 0

const msgListRef = ref(null)
const textareaRef = ref(null)
const showScrollBottom = ref(false)

const maxInputH = () => {
  const base = isMobile.value ? window.innerHeight : winHeight.value
  return Math.max(MIN_INPUT_H, Math.floor(base * 0.4) - FOOTER_H)
}

const scrollToBottom = (smooth = false) => {
  nextTick(() => {
    const el = msgListRef.value
    if (!el) return
    const run = () => {
      if (smooth && el.scrollTo) {
        el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
      } else {
        el.scrollTop = el.scrollHeight
      }
      showScrollBottom.value = false
    }
    run()
    requestAnimationFrame(run)
  })
}

const scrollToBottomSmooth = () => {
  const el = msgListRef.value
  if (el && el.scrollTo) {
    el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
  } else if (el) {
    el.scrollTop = el.scrollHeight
  }
  showScrollBottom.value = false
}

const initPosition = () => {
  // 移动端由 CSS 撑满屏幕，不参与定位计算
  if (isMobile.value) return
  const w = Math.min(380, window.innerWidth - 24)
  const h = Math.min(560, window.innerHeight - 40)
  winWidth.value = w
  winHeight.value = h
  // 窗口右边缘停在悬浮按钮左侧，留 20px 间距（按钮 right 20 + 宽 44）
  winLeft.value = Math.max(8, window.innerWidth - w - 84)
  winTop.value = Math.max(8, window.innerHeight - h - 24)
}

const loadQuota = async () => {
  try {
    const res = await getAiQuota()
    const body = res.data
    if (body && body.code === 0 && body.data) {
      allowed.value = body.data.allowed !== false
      remaining.value = Number(body.data.remaining) || 0
      limit.value = Number(body.data.limit) || 0
      if (remaining.value > LOW_QUOTA_THRESHOLD) {
        lowQuotaNotified.value = false
      } else if (isLowQuota.value && !lowQuotaNotified.value) {
        lowQuotaNotified.value = true
        ElMessage.warning('今日对话次数不多了，如需增加请联系校长或管理员')
      }
    }
  } catch (e) {
    // 未登录或网络异常时不打扰用户
  }
}

// ===== 历史记录（向上滚动加载） =====
const loadHistory = async (older = false) => {
  if (loadingHistory.value) return
  if (older) {
    if (!hasMoreHistory.value || !historyCursor.value) return
  } else if (historyLoaded.value) {
    return
  }

  loadingHistory.value = true
  const listEl = msgListRef.value
  const prevHeight = listEl ? listEl.scrollHeight : 0
  const prevTop = listEl ? listEl.scrollTop : 0

  try {
    const res = await getAiHistory({
      before_id: older ? historyCursor.value : 0,
      page_size: 20
    })
    const body = res.data
    if (!body || body.code !== 0 || !body.data) return

    const items = []
    ;(body.data.list || []).forEach((log) => {
      if (log.question) items.push({ role: 'user', content: log.question, key: `h-${log.id}-q`, logId: log.id })
      if (log.answer) {
        items.push({
          role: 'assistant',
          content: log.answer,
          key: `h-${log.id}-a`,
          logId: log.id,
          ...newFbState(),
          fbLiked: log.rating === 'like',
          fbDisliked: log.rating === 'dislike'
        })
      }
    })

    hasMoreHistory.value = !!body.data.has_more
    historyCursor.value = Number(body.data.next_before_id) || 0
    historyLoaded.value = true

    if (older) {
      messages.value = [...items, ...messages.value]
      nextTick(() => {
        const el = msgListRef.value
        if (!el) return
        el.scrollTop = el.scrollHeight - prevHeight + prevTop
        // 内容不足一屏时继续补一页，保证可以继续上滑
        if (el.scrollHeight <= el.clientHeight + 10 && hasMoreHistory.value) {
          loadHistory(true)
        }
      })
    } else if (messages.value.length === 0) {
      messages.value = items
      scrollToBottom()
      nextTick(() => {
        const el = msgListRef.value
        if (el && el.scrollHeight <= el.clientHeight + 10 && hasMoreHistory.value) {
          loadHistory(true)
        }
      })
    }
  } catch (e) {
    // 历史加载失败不影响正常对话
  } finally {
    loadingHistory.value = false
  }
}

const onMsgScroll = () => {
  const el = msgListRef.value
  if (!el) return
  // 离底部超过 150px 时显示“回到底部”按钮
  const distance = el.scrollHeight - el.scrollTop - el.clientHeight
  showScrollBottom.value = distance > 150
  if (loadingHistory.value) return
  // 距顶部 80px 内即预加载上一页
  if (el.scrollTop > 80) return
  loadHistory(true)
}

// 打开窗口时压入一条历史记录，返回键先关窗口
let chatHistoryPushed = false

const pushChatHistory = () => {
  // 仅移动端接管返回键，PC 端不压历史栈
  if (!isMobile.value) return
  if (chatHistoryPushed) return
  try {
    // 侧边栏等入口可能已把当前记录改写成 AI 会话记录，避免重复入栈
    if (window.history.state && window.history.state.aiChat) {
      chatHistoryPushed = true
      return
    }
    window.history.pushState({ aiChat: true }, '')
    chatHistoryPushed = true
  } catch (e) {
    // 忽略不支持 pushState 的环境
  }
}

const onPopState = () => {
  if (!isMobile.value) return
  if (!visible.value) return
  chatHistoryPushed = false
  visible.value = false
}

const openChat = async () => {
  if (!userStore.isLogin) {
    loginModal.open({
      tip: 'AI 助手需要登录后才能使用哦～',
      onSuccess: () => {
        visible.value = true
        pushChatHistory()
        initPosition()
        loadQuota()
        if (!historyLoaded.value && messages.value.length === 0) {
          loadHistory()
        }
      }
    })
    return
  }
  visible.value = true
  pushChatHistory()
  initPosition()
  if (!userStore.accessToken) {
    await userStore.bootstrap()
  }
  loadQuota()
  if (!historyLoaded.value && messages.value.length === 0) {
    loadHistory()
  } else {
    // 重新打开时恢复到底部（最新消息）
    scrollToBottom()
  }
}

const closeChat = () => {
  const state = isMobile.value ? window.history.state : null
  chatHistoryPushed = false
  if (state && state.aiChat) {
    // 回退掉打开时压入的记录，popstate 中关闭窗口
    window.history.back()
    return
  }
  visible.value = false
}

// ===== 窗口拖拽 =====
const onDragStart = (e) => {
  if (isMobile.value) return
  dragging.value = true
  dragOffsetX = e.clientX - winLeft.value
  dragOffsetY = e.clientY - winTop.value
  document.addEventListener('mousemove', onDragMove)
  document.addEventListener('mouseup', onDragEnd)
  e.preventDefault()
}

const onDragMove = (e) => {
  if (!dragging.value) return
  let x = e.clientX - dragOffsetX
  let y = e.clientY - dragOffsetY
  x = Math.max(0, Math.min(window.innerWidth - winWidth.value, x))
  y = Math.max(0, Math.min(window.innerHeight - 60, y))
  winLeft.value = x
  winTop.value = y
}

const onDragEnd = () => {
  dragging.value = false
  document.removeEventListener('mousemove', onDragMove)
  document.removeEventListener('mouseup', onDragEnd)
}

// ===== 窗口缩放 =====
const onResizeStart = (e, dir) => {
  if (isMobile.value) return
  e.preventDefault()
  e.stopPropagation()
  resizing.value = true
  resizeDir = dir
  resizeStartX = e.clientX
  resizeStartY = e.clientY
  resizeStartW = winWidth.value
  resizeStartH = winHeight.value
  resizeStartLeft = winLeft.value
  resizeStartTop = winTop.value
  document.addEventListener('mousemove', onResizeMove)
  document.addEventListener('mouseup', onResizeEnd)
}

const onResizeMove = (e) => {
  if (!resizing.value) return
  const dx = e.clientX - resizeStartX
  const dy = e.clientY - resizeStartY
  const minW = 320
  const minH = 400

  if (resizeDir.includes('r')) {
    const maxW = window.innerWidth - resizeStartLeft
    winWidth.value = Math.min(maxW, Math.max(minW, resizeStartW + dx))
  }
  if (resizeDir.includes('l')) {
    const maxW = resizeStartW + resizeStartLeft
    const newW = Math.min(maxW, Math.max(minW, resizeStartW - dx))
    winWidth.value = newW
    winLeft.value = resizeStartLeft + (resizeStartW - newW)
  }
  if (resizeDir.includes('b')) {
    const maxH = window.innerHeight - resizeStartTop
    winHeight.value = Math.min(maxH, Math.max(minH, resizeStartH + dy))
  }
  if (resizeDir.includes('t')) {
    const maxH = resizeStartH + resizeStartTop
    const newH = Math.min(maxH, Math.max(minH, resizeStartH - dy))
    winHeight.value = newH
    winTop.value = resizeStartTop + (resizeStartH - newH)
  }
  const mh = maxInputH()
  if (textareaHeight.value > mh) textareaHeight.value = mh
}

const onResizeEnd = () => {
  resizing.value = false
  document.removeEventListener('mousemove', onResizeMove)
  document.removeEventListener('mouseup', onResizeEnd)
}

// ===== 输入区上边框拖拽 =====
const onInputDragStart = (e) => {
  if (isMobile.value) return
  e.preventDefault()
  inputDragging = true
  inputDragStartY = e.clientY
  inputDragStartH = textareaHeight.value
  document.addEventListener('mousemove', onInputDragMove)
  document.addEventListener('mouseup', onInputDragEnd)
}

const onInputDragMove = (e) => {
  if (!inputDragging) return
  const dy = inputDragStartY - e.clientY
  const mh = maxInputH()
  textareaHeight.value = Math.max(MIN_INPUT_H, Math.min(mh, inputDragStartH + dy))
}

const onInputDragEnd = () => {
  inputDragging = false
  document.removeEventListener('mousemove', onInputDragMove)
  document.removeEventListener('mouseup', onInputDragEnd)
}

const keepInViewport = () => {
  fabBottom.value = clampFabBottom(fabBottom.value)
  // 移动端全屏，无需跟随窗口调整
  if (isMobile.value) return
  winWidth.value = Math.min(winWidth.value, window.innerWidth)
  winHeight.value = Math.min(winHeight.value, window.innerHeight)
  winLeft.value = Math.max(0, Math.min(winLeft.value, window.innerWidth - winWidth.value))
  winTop.value = Math.max(0, Math.min(winTop.value, window.innerHeight - winHeight.value))
  const mh = maxInputH()
  if (textareaHeight.value > mh) textareaHeight.value = mh
}

const autoGrow = () => {
  const ta = textareaRef.value
  if (!ta) return
  ta.style.height = 'auto'
  const sh = ta.scrollHeight
  const mh = maxInputH()
  const contentH = Math.max(MIN_INPUT_H, Math.min(sh, mh))
  textareaHeight.value = Math.max(textareaHeight.value, contentH)
  ta.style.height = textareaHeight.value + 'px'
}

// ===== 发送（流式） =====
const buildPayload = () => ({
  messages: messages.value
    .filter((m) => !m.streaming)
    .map((m) => ({ role: m.role, content: m.content }))
    .slice(-20)
})

const ensureToken = async () => {
  if (userStore.accessToken) return userStore.accessToken
  await userStore.bootstrap()
  return userStore.accessToken
}

// ===== 消息渲染：把链接变成可点击 =====
const escapeHtml = (str) => String(str)
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')

const trimUrlTail = (url) => url.replace(/[.,;:!?、。，；：）」』】·•「『【…]+$/g, '')

// 模型偶尔会写出本机/内网地址（端口常被写错），统一换成当前站点域名
const fixLocalUrl = (url) => {
  try {
    const u = new URL(url)
    const h = u.hostname.toLowerCase()
    const isLocal = h === 'localhost' || h === '127.0.0.1' ||
      /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(h)
    if (!isLocal) return url
    return window.location.origin + u.pathname + u.search + u.hash
  } catch (err) {
    return url
  }
}

const renderContent = (text) => {
  const safe = escapeHtml(text || '').replace(/\bhhttps?:\/\//g, (m) => m.slice(1))
  return safe.replace(/(https?:\/\/[^\s<>"'`）)，。；、·•「」『』【】（：？！《》…]+)/g, (raw) => {
    const url = fixLocalUrl(trimUrlTail(raw))
    const tail = raw.slice(trimUrlTail(raw).length)
    return `<a href="${url}" class="ai-msg-link" target="_blank" rel="noopener noreferrer">${url}</a>${tail}`
  })
}

// 站内跳转前关闭窗口：移动端不能走 history.back()，否则会把本次路由跳转一起回退掉
const closeChatForNavigate = () => {
  if (isMobile.value && chatHistoryPushed) {
    try {
      window.history.replaceState({ ...window.history.state, aiChat: false }, '')
    } catch (err) {
      // 忽略不支持 replaceState 的环境
    }
    chatHistoryPushed = false
  }
  visible.value = false
}

// 站内链接走前端路由，站外链接保持新窗口打开
const onContentClick = (e) => {
  const link = e.target.closest('a.ai-msg-link')
  if (!link) return
  const href = link.getAttribute('href') || ''
  try {
    const url = new URL(href, window.location.origin)
    // 忽略 http/https、www 前缀差异，按域名判断是否站内链接
    const host = url.hostname.replace(/^www\./, '')
    const currentHost = window.location.hostname.replace(/^www\./, '')
    if (host !== currentHost) return
    e.preventDefault()
    closeChatForNavigate()
    router.push(url.pathname + url.search + url.hash)
  } catch (err) {
    // 解析失败时交给浏览器默认行为
  }
}

// ===== 消息操作（复制 / 点赞 / 踩） =====
const msgKey = (msg, idx) => msg.key || 'm-' + idx

const copyMessage = async (msg) => {
  const text = msg.content || ''
  if (!text) return
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text)
    } else {
      const ta = document.createElement('textarea')
      ta.value = text
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
    }
    ElMessage.success('复制成功')
  } catch (e) {
    ElMessage.error('复制失败，请手动选择文字复制')
  }
}

// 点赞 / 踩节流：3 秒内最多 5 次
const FEEDBACK_THROTTLE_WINDOW = 3000
const FEEDBACK_THROTTLE_MAX = 5
const feedbackClickTimes = ref([])

const feedbackThrottlePass = () => {
  const now = Date.now()
  feedbackClickTimes.value = feedbackClickTimes.value.filter((t) => now - t < FEEDBACK_THROTTLE_WINDOW)
  if (feedbackClickTimes.value.length >= FEEDBACK_THROTTLE_MAX) {
    ElMessage.warning('点得太快啦，请稍等几秒再操作～')
    return false
  }
  feedbackClickTimes.value.push(now)
  return true
}

const likeMessage = async (msg) => {
  if (!feedbackThrottlePass()) return
  if (!msg.logId) {
    ElMessage.warning('这条消息暂时无法反馈，请刷新后重试')
    return
  }
  const cancel = !!msg.fbLiked
  try {
    const res = await sendAiFeedback({
      log_id: msg.logId,
      rating: cancel ? 'none' : 'like',
      categories: [],
      content: ''
    })
    const body = res.data
    if (body && body.code === 0) {
      if (cancel) {
        msg.fbLiked = false
        ElMessage.success('已取消点赞')
      } else {
        msg.fbLiked = true
        msg.fbDisliked = false
        msg.fbOpen = false
        ElMessage.success('感谢你的点赞～')
      }
    } else {
      ElMessage.warning((body && body.message) || '操作失败，请稍后再试')
    }
  } catch (e) {
    ElMessage.warning('操作失败，请稍后再试')
  }
}

const cancelDislike = async (msg) => {
  try {
    const res = await sendAiFeedback({ log_id: msg.logId, rating: 'none', categories: [], content: '' })
    const body = res.data
    if (body && body.code === 0) {
      msg.fbDisliked = false
      msg.fbOpen = false
      ElMessage.success('已取消反馈')
    } else {
      ElMessage.warning((body && body.message) || '操作失败，请稍后再试')
    }
  } catch (e) {
    ElMessage.warning('操作失败，请稍后再试')
  }
}

// 点踩即记录（未填写分类也先落库）
const recordDislike = async (msg) => {
  try {
    const res = await sendAiFeedback({ log_id: msg.logId, rating: 'dislike', categories: [], content: '' })
    const body = res.data
    if (body && body.code === 0) return true
    ElMessage.warning((body && body.message) || '操作失败，请稍后再试')
    return false
  } catch (e) {
    ElMessage.warning('操作失败，请稍后再试')
    return false
  }
}

// 只滚动到这条消息反馈窗口底部再往下一点点
const scrollFeedbackIntoView = (key) => {
  nextTick(() => {
    const list = msgListRef.value
    if (!list) return
    const panel = list.querySelector('.ai-feedback[data-fb-key="' + key + '"]')
    if (!panel) return
    const overflow = panel.getBoundingClientRect().bottom + 12 - list.getBoundingClientRect().bottom
    if (overflow > 0) {
      list.scrollTo({ top: list.scrollTop + overflow, behavior: 'smooth' })
    }
  })
}

const openFeedback = async (msg) => {
  const key = msgKey(msg, messages.value.indexOf(msg))
  if (!feedbackThrottlePass()) return
  if (!msg.logId) {
    ElMessage.warning('这条消息暂时无法反馈，请刷新后重试')
    return
  }
  // 已踩：再点一次取消
  if (msg.fbOpen || msg.fbDisliked) {
    await cancelDislike(msg)
    return
  }
  const wasLiked = !!msg.fbLiked
  if (wasLiked) {
    msg.fbLiked = false
  }
  const ok = await recordDislike(msg)
  if (!ok) {
    if (wasLiked) msg.fbLiked = true
    return
  }
  msg.fbDisliked = true
  msg.fbCats = []
  msg.fbText = ''
  msg.fbOpen = true
  scrollFeedbackIntoView(key)
}

const closeFeedback = (msg) => {
  msg.fbOpen = false
}

const submitFeedback = async (msg) => {
  if (msg.fbSubmitting) return
  if (!msg.fbCats || !msg.fbCats.length) {
    ElMessage.warning('请至少选择一个反馈分类')
    return
  }
  if (!msg.logId) {
    ElMessage.warning('这条消息暂时无法反馈，请刷新后重试')
    return
  }
  msg.fbSubmitting = true
  try {
    const res = await sendAiFeedback({
      log_id: msg.logId,
      rating: 'dislike',
      categories: msg.fbCats,
      content: (msg.fbText || '').trim()
    })
    const body = res.data
    if (body && body.code === 0) {
      msg.fbDisliked = true
      msg.fbLiked = false
      msg.fbOpen = false
      ElMessage.success('感谢你的反馈，我们会努力改进～')
    } else {
      ElMessage.warning((body && body.message) || '提交失败，请稍后再试')
    }
  } catch (e) {
    ElMessage.warning('提交失败，请稍后再试')
  } finally {
    msg.fbSubmitting = false
  }
}

const requestChat = async (token) =>
  fetch('/api/ai/chat', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Site-Origin': window.location.origin,
      Authorization: 'Bearer ' + token
    },
    credentials: 'include',
    body: JSON.stringify(buildPayload())
  })

const sendMessage = async () => {
  const text = input.value.trim()
  if (!text || loading.value) return
  if (Array.from(text).length > INPUT_MAX_LEN) {
    ElMessage.warning(`问题最多 ${INPUT_MAX_LEN} 个字，请精简后再发送～`)
    return
  }
  if (!allowed.value) {
    ElMessage.warning('你暂无对话权限')
    return
  }
  if (remaining.value === 0) {
    ElMessage.warning('今天的 AI 对话次数已经用完啦，明天再来找我吧～')
    return
  }

  const stamp = Date.now()
  messages.value.push({ role: 'user', content: text, key: 'u-' + stamp })
  input.value = ''
  textareaHeight.value = MIN_INPUT_H
  scrollToBottom()

  loading.value = true
  messages.value.push({ role: 'assistant', content: '', streaming: true, key: 'a-' + stamp, ...newFbState() })
  const index = messages.value.length - 1
  const current = () => messages.value[index]

  try {
    let token = await ensureToken()
    if (!token) {
      current().content = '请先登录后再和我聊天哦～'
      current().streaming = false
      loginModal.open({ tip: 'AI 助手需要登录后才能使用哦～' })
      return
    }

    let resp = await requestChat(token)

    // access token 过期：刷新一次后重试
    if (resp.status === 401) {
      try {
        const data = await refreshSession()
        userStore.applySession(data)
        token = userStore.accessToken
        resp = await requestChat(token)
      } catch (e) {
        current().content = '登录状态已失效，请重新登录后再来找我～'
        current().streaming = false
        loginModal.open({ tip: 'AI 助手需要登录后才能使用哦～' })
        return
      }
    }

    const contentType = resp.headers.get('content-type') || ''
    if (!contentType.includes('text/event-stream')) {
      const body = await resp.json().catch(() => null)
      const msg = (body && body.message) || '抱歉呀，我这边暂时有点忙，请稍后再问我一次～'
      current().content = msg
      current().streaming = false
      if (body && body.code === 1201) remaining.value = 0
      if (body && body.code === 1203) {
        allowed.value = false
        remaining.value = 0
      }
      return
    }

    const reader = resp.body && resp.body.getReader ? resp.body.getReader() : null
    if (!reader) {
      throw new Error('无法读取响应流')
    }

    const decoder = new TextDecoder()
    let buffer = ''

    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      buffer += decoder.decode(value, { stream: true })
      const lines = buffer.split('\n')
      buffer = lines.pop() || ''

      for (const line of lines) {
        const trimmed = line.trim()
        if (!trimmed.startsWith('data:')) continue
        const jsonStr = trimmed.slice(5).trim()
        if (!jsonStr) continue
        let event = null
        try {
          event = JSON.parse(jsonStr)
        } catch (e) {
          continue
        }
        if (event.type === 'content') {
          current().content += event.content
          scrollToBottom()
        } else if (event.type === 'meta') {
          remaining.value = Number(event.remaining) || 0
          limit.value = Number(event.limit) || 0
        } else if (event.type === 'error') {
          current().content += (current().content ? '\n\n' : '') + event.message
          current().streaming = false
        } else if (event.type === 'done') {
          current().streaming = false
          if (event.log_id) current().logId = Number(event.log_id)
        }
      }
    }

    if (current().streaming) current().streaming = false
  } catch (e) {
    const msg = current()
    msg.content += (msg.content ? '\n\n' : '') + '网络有点问题，请稍后重试～'
    msg.streaming = false
  } finally {
    loading.value = false
    scrollToBottom()
    loadQuota()
  }
}

const onKeydown = (e) => {
  // 移动端回车只换行，发送需点按钮
  if (isMobile.value) return
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault()
    sendMessage()
  }
}

watch(input, () => {
  nextTick(autoGrow)
})

onMounted(() => {
  initPosition()
  window.addEventListener('resize', keepInViewport)
  window.addEventListener('ai-fab-restore', restoreFab)
  window.addEventListener('ai-chat-open', handleAiChatOpen)
  window.addEventListener('popstate', onPopState)
  if (mobileMql) {
    if (mobileMql.addEventListener) mobileMql.addEventListener('change', onMobileChange)
    else if (mobileMql.addListener) mobileMql.addListener(onMobileChange)
  }
})

onBeforeUnmount(() => {
  window.removeEventListener('ai-fab-restore', restoreFab)
  window.removeEventListener('ai-chat-open', handleAiChatOpen)
  window.removeEventListener('popstate', onPopState)
  if (mobileMql) {
    if (mobileMql.removeEventListener) mobileMql.removeEventListener('change', onMobileChange)
    else if (mobileMql.removeListener) mobileMql.removeListener(onMobileChange)
  }
  document.removeEventListener('mousemove', onDragMove)
  document.removeEventListener('mouseup', onDragEnd)
  document.removeEventListener('mousemove', onResizeMove)
  document.removeEventListener('mouseup', onResizeEnd)
  document.removeEventListener('mousemove', onInputDragMove)
  document.removeEventListener('mouseup', onInputDragEnd)
  window.removeEventListener('resize', keepInViewport)
})
</script>

<style scoped lang="scss">
.ai-fab {
  position: fixed;
  right: 20px;
  bottom: 174px;
  width: 44px;
  height: 44px;
  border-radius: 6px;
  background: linear-gradient(135deg, #fb7299, #ff9db8);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1px;
  cursor: pointer;
  z-index: 9999;
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
  -webkit-tap-highlight-color: transparent;
  transition: box-shadow 0.2s, transform 0.2s;

  &.is-dragging {
    transition: none;
    transform: none;
  }

  &:hover {
    box-shadow: 0 2px 12px rgba(251, 114, 153, 0.45);
    transform: scale(1.05);
  }

  .ai-fab-icon {
    width: 20px;
    height: 20px;
    display: block;
    pointer-events: none;
    -webkit-user-drag: none;
    user-select: none;
  }

  /* 长按时禁止浏览器默认菜单、文字选中与图片拖拽 */
  &,
  & * {
    -webkit-touch-callout: none !important;
    -webkit-user-select: none !important;
    user-select: none !important;
    -webkit-user-drag: none !important;
  }

  .ai-fab-text {
    font-size: 11px;
    line-height: 1;
    color: #fff;
  }
}

.ai-chat-window {
  position: fixed;
  z-index: 100000;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.ai-chat-header {
  height: 48px;
  padding: 0 16px;
  background: linear-gradient(135deg, #fb7299, #ff9db8);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: move;
  user-select: none;

  .ai-chat-title {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 15px;
    font-weight: 600;
    white-space: nowrap;

    .ai-chat-title-icon {
      width: 22px;
      height: 22px;
      display: block;
    }
  }

  .ai-chat-actions {
    display: flex;
    gap: 12px;

    .ai-icon-btn {
      cursor: pointer;
      font-size: 18px;
      opacity: 0.85;
      transition: opacity 0.2s;

      &:hover {
        opacity: 1;
      }
    }
  }
}

.ai-chat-messages {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 16px;
  padding-right: 10px;
  margin-right: 6px;
  background: #fdf6f8;

  &::-webkit-scrollbar {
    width: 6px;
  }
  &::-webkit-scrollbar-thumb {
    background: #f0c3d2;
    border-radius: 3px;

    &:hover {
      background: #e89ab4;
    }

    &:active {
      background: #e17fa2;
    }
  }
}

.ai-history-loading {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 8px 0 14px;
  font-size: 12px;
  color: #b08a97;

  .ai-history-spinner {
    width: 14px;
    height: 14px;
    border: 2px solid #f7c4d4;
    border-top-color: #fb7299;
    border-radius: 50%;
    animation: ai-history-spin 0.8s linear infinite;
  }
}

@keyframes ai-history-spin {
  to {
    transform: rotate(360deg);
  }
}

.ai-chat-empty {
  text-align: center;
  color: #999;
  padding: 40px 20px;

  .ai-empty-icon {
    width: 48px;
    height: 48px;
    margin: 0 auto 12px;
    display: block;
    filter: invert(62%) sepia(43%) saturate(2148%) hue-rotate(300deg) brightness(101%) contrast(97%);
  }

  p {
    margin: 8px 0;
    font-size: 14px;
  }

  .ai-hint {
    font-size: 12px;
    color: #bbb;
    line-height: 1.6;
  }
}

.ai-msg {
  margin-bottom: 12px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;

  &.user {
    align-items: flex-end;
  }

  .ai-msg-bubble {
    max-width: 85%;
    padding: 10px 14px;
    border-radius: 10px;
    word-break: break-word;
  }

  &.user .ai-msg-bubble {
    background: #fb7299;
    color: #fff;
    border-bottom-right-radius: 2px;
  }

  &.assistant .ai-msg-bubble {
    background: #fff;
    border: 1px solid #f2e2e8;
    border-bottom-left-radius: 2px;
  }

  .ai-msg-content {
    margin: 0;
    font-family: inherit;
    font-size: 14px;
    line-height: 1.6;
    white-space: pre-wrap;

    :deep(.ai-msg-link) {
      color: var(--el-color-primary);
      text-decoration: underline;
      text-underline-offset: 2px;
      word-break: break-all;
      cursor: pointer;

      &:hover {
        opacity: 0.8;
      }
    }
  }
}

.ai-msg-actions {
  display: flex;
  align-items: center;
  gap: 2px;
  margin: 4px 0 0 2px;
}

.ai-msg-action {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  padding: 0;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: #c9aab5;
  cursor: pointer;
  transition: background 0.15s, color 0.15s;

  .el-icon {
    font-size: 14px;
  }

  svg {
    width: 14px;
    height: 14px;
    fill: currentColor;

    .ai-icon-down {
      transform: rotate(180deg);
      transform-origin: center;
    }
  }

  &:hover {
    background: #fdf0f4;
  }

  &.is-active {
    color: #fb7299;
  }
}

.ai-feedback {
  width: 100%;
  max-width: 85%;
  margin-top: 6px;
  padding: 10px 12px;
  border: 1px solid #f0dbe3;
  border-radius: 8px;
  background: #fff;
  box-sizing: border-box;
}

.ai-feedback-label {
  margin-bottom: 6px;
  font-size: 12px;
  color: #9a7d88;
}

.ai-feedback-checks {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 14px;
  margin-bottom: 10px;
}

.ai-feedback-check {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 12px;
  line-height: 16px;
  color: #6b5560;
  cursor: pointer;

  input {
    position: relative;
    flex: none;
    width: 14px;
    height: 14px;
    margin: 0;
    border: 1px solid #e6bccb;
    border-radius: 3px;
    background: #fff;
    appearance: none;
    -webkit-appearance: none;
    cursor: pointer;
    transition: background 0.15s, border-color 0.15s;

    &:checked {
      background: #fb7299;
      border-color: #fb7299;

      &::after {
        content: '';
        position: absolute;
        left: 4px;
        top: 1px;
        width: 4px;
        height: 8px;
        border: solid #fff;
        border-width: 0 2px 2px 0;
        transform: rotate(45deg);
      }
    }
  }
}

.ai-feedback-text {
  display: block;
  width: 100%;
  min-height: 62px;
  max-height: 140px;
  padding: 8px;
  border: 1px solid #f0dbe3;
  border-radius: 6px;
  outline: none;
  resize: vertical;
  box-sizing: border-box;
  font-family: inherit;
  font-size: 12px;
  line-height: 1.5;
  color: #4a3540;

  &:focus {
    border-color: #fb7299;
  }

  &::placeholder {
    color: #c9aab5;
  }
}

.ai-feedback-footer {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 8px;
}

.ai-feedback-btn {
  height: 26px;
  padding: 0 12px;
  border: 1px solid #f0dbe3;
  border-radius: 6px;
  background: #fff;
  color: #8a6f7b;
  font-size: 12px;
  cursor: pointer;

  &:hover {
    border-color: #fb7299;
    color: #fb7299;
  }
}

.ai-feedback-submit {
  border: none;
  background: #fb7299;
  color: #fff;

  &:hover {
    background: #e85c86;
    color: #fff;
  }

  &:disabled {
    background: #f7c4d4;
    cursor: default;
  }
}

.ai-thinking {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: #999;
  font-size: 13px;
}

.ai-thinking-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #fb7299;
  animation: thinking-bounce 1.4s ease-in-out infinite;

  &:nth-child(2) { animation-delay: 0.2s; }
  &:nth-child(3) { animation-delay: 0.4s; }
}

.ai-thinking-text {
  margin-left: 2px;
  animation: thinking-fade 1.4s ease-in-out infinite;
}

@keyframes thinking-bounce {
  0%, 60%, 100% {
    transform: translateY(0);
    opacity: 0.4;
  }
  30% {
    transform: translateY(-6px);
    opacity: 1;
  }
}

@keyframes thinking-fade {
  0%, 100% { opacity: 0.5; }
  50% { opacity: 1; }
}

.ai-low-quota {
  padding: 8px 12px;
  background: #fff8e6;
  border-top: 1px solid #f7e2b8;
  color: #c78a1c;
  font-size: 13px;
  text-align: center;
}

.ai-no-permission {
  padding: 8px 12px;
  background: #fff2f5;
  border-top: 1px solid #f7dbe4;
  color: #e85c86;
  font-size: 13px;
  text-align: center;
}

.ai-scroll-bottom {
  position: absolute;
  left: 50%;
  top: -40px;
  width: 32px;
  height: 32px;
  margin-left: -16px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: 1px solid #f0dbe3;
  border-radius: 50%;
  background: #fff;
  color: #fb7299;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
  transition: background 0.15s, box-shadow 0.15s;
  z-index: 6;

  svg {
    width: 16px;
    height: 16px;
  }

  &:hover {
    background: #fdf0f4;
    box-shadow: 0 2px 12px rgba(251, 114, 153, 0.3);
  }
}

.ai-chat-input {
  position: relative;
  padding: 12px;
  border-top: 1px solid #f2e2e8;

  .ai-input-resize-handle {
    height: 8px;
    cursor: ns-resize;
    margin: -12px -12px 0;
    background: transparent;
    position: relative;
    z-index: 5;
  }

  .ai-input-box {
    border: 1px solid #f0dbe3;
    border-radius: 8px;
    background: #fff;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    flex-shrink: 0;
  }

  .ai-textarea {
    flex: none;
    resize: none;
    border: none;
    outline: none;
    padding: 8px 12px;
    font-size: 14px;
    line-height: 1.5;
    font-family: inherit;
    background: transparent;
    overflow-y: auto;

    &:disabled {
      background: #fdf6f8;
    }

    &::-webkit-scrollbar {
      width: 6px;
    }
    &::-webkit-scrollbar-thumb {
      background: #f0c3d2;
      border-radius: 3px;

      &:hover {
        background: #e89ab4;
      }
    }
  }

  .ai-input-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 6px 10px;
    border-top: 1px solid #f7ebf0;
    background: #fff;
  }

  .ai-quota {
    font-size: 12px;
    line-height: 20px;
    color: #b08a97;
  }

  .ai-input-meta {
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
    height: 20px;
    line-height: 20px;
  }

  .ai-input-count {
    flex-shrink: 0;
    font-size: 12px;
    line-height: 20px;
    font-variant-numeric: tabular-nums;
    color: #c9aab5;

    &.is-full {
      color: #e85c86;
    }
  }

  .ai-send-btn {
    height: 24px;
    padding: 0 12px;
    font-size: 12px;
    border: none;
    background: #fb7299;
    color: #fff;

    &:hover,
    &:focus {
      background: #e85c86;
      color: #fff;
    }

    &.is-disabled,
    &.is-disabled:hover {
      background: #f7c4d4;
      color: #fff;
    }
  }
}

.ai-confirm-mask {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.45);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 99999;
}

.ai-confirm-box {
  width: 240px;
  background: #fff;
  border-radius: 8px;
  padding: 16px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
  text-align: center;
}

.ai-confirm-title {
  font-size: 15px;
  font-weight: 600;
  color: #303133;
  margin-bottom: 10px;
}

.ai-confirm-text {
  font-size: 13px;
  color: #606266;
  line-height: 1.5;
  margin-bottom: 16px;
}

.ai-confirm-btns {
  display: flex;
  justify-content: center;
  gap: 10px;
}

.ai-confirm-btn {
  height: 28px;
  padding: 0 18px;
  border-radius: 4px;
  font-size: 13px;
  cursor: pointer;
  border: 1px solid #f0dbe3;
  background: #fff;
  color: #606266;
  transition: all 0.2s;

  &:hover {
    background: #fdf6f8;
  }

  &.ai-confirm-ok {
    background: #fb7299;
    border-color: #fb7299;
    color: #fff;

    &:hover {
      background: #e85c86;
      border-color: #e85c86;
    }
  }
}

.ai-resize-handle {
  position: absolute;
  z-index: 10;

  &.ai-resize-n { top: 0; left: 8px; right: 8px; height: 5px; cursor: ns-resize; }
  &.ai-resize-s { bottom: 0; left: 8px; right: 8px; height: 5px; cursor: ns-resize; }
  &.ai-resize-e { right: 0; top: 8px; bottom: 8px; width: 5px; cursor: ew-resize; }
  &.ai-resize-w { left: 0; top: 8px; bottom: 8px; width: 5px; cursor: ew-resize; }
  &.ai-resize-ne { top: 0; right: 0; width: 10px; height: 10px; cursor: nesw-resize; }
  &.ai-resize-nw { top: 0; left: 0; width: 10px; height: 10px; cursor: nwse-resize; }
  &.ai-resize-se { bottom: 0; right: 0; width: 10px; height: 10px; cursor: nwse-resize; }
  &.ai-resize-sw { bottom: 0; left: 0; width: 10px; height: 10px; cursor: nesw-resize; }
}

/* 移动端：全屏对话窗口（覆盖标题栏，层级高于悬浮按钮） */
.ai-chat-window.is-mobile {
  position: fixed;
  left: 0;
  top: 0;
  width: 100vw;
  height: 100vh;
  height: 100dvh;
  max-width: none;
  max-height: none;
  border-radius: 0;
  z-index: 100000;

  .ai-chat-header {
    padding-top: env(safe-area-inset-top);
    justify-content: flex-start;
    gap: 10px;

    .ai-back-btn {
      flex-shrink: 0;
      margin-right: 2px;
      font-size: 20px;
      opacity: 1;
    }
  }

  .ai-resize-handle,
  .ai-input-resize-handle {
    display: none;
  }

  .ai-chat-header {
    cursor: default;
  }

  .ai-chat-input {
    padding-bottom: calc(12px + env(safe-area-inset-bottom));
  }

  /* 移动端无拉伸需求，去掉滚动条与右边缘之间的白边 */
  .ai-chat-messages {
    margin-right: 0;
    padding-right: 16px;
  }

  .ai-chat-title {
    gap: 8px;
  }
}

/* 移动端抽屉动画：从右侧滑入 / 向右滑出（PC 端 :css="false" 不启用） */
.ai-slide-enter-active,
.ai-slide-leave-active {
  transition: transform 0.28s cubic-bezier(0.4, 0, 0.2, 1);
}

.ai-slide-enter-from,
.ai-slide-leave-to {
  transform: translateX(100%);
}
</style>
