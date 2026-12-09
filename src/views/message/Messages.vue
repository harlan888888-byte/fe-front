<template>
  <div class="chat-page">
    <div class="chat-app" :class="{ chatting: isMobile && chatOpen, closing: chatClosing }">
      <!-- 左侧：联系人 -->
      <aside class="chat-list">
        <header class="chat-list-head">
          <div class="chat-list-title-row">
            <div class="chat-list-title">{{ isAdmin ? '站内消息 · 管理' : '站内消息' }}</div>
            <button
              v-if="isAdmin"
              class="chat-profile-btn"
              type="button"
              aria-label="设置聊天昵称"
              title="设置聊天昵称"
              @click="openProfile"
            >
              <el-icon><EditPen /></el-icon>
            </button>
          </div>
          <div v-if="isAdmin" class="chat-search-wrap">
            <input
              v-model="keyword"
              class="chat-search"
              type="text"
              placeholder="搜索用户或管理员"
            />
            <button
              v-if="keyword"
              class="chat-search-clear"
              type="button"
              aria-label="清除搜索"
              @click="clearKeyword"
            >
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M4 4l8 8M12 4l-8 8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
              </svg>
            </button>
          </div>
        </header>

        <div class="chat-contacts" ref="listRef" @scroll.passive="onListScroll">
          <div
            v-for="item in contacts"
            :key="item.peer_id"
            class="chat-contact"
            :class="{ active: isActive(item) }"
            @click="selectPeer(item)"
          >
            <div class="chat-contact-avatar">
              <span class="chat-avatar" :class="item.peer_type">{{ avatarText(item) }}</span>
              <span class="chat-badge" v-if="item.unread > 0">{{ item.unread > 99 ? '99+' : item.unread }}</span>
            </div>
            <div class="chat-contact-main">
              <div class="chat-contact-top">
                <span class="chat-contact-name">{{ item.name }}</span>
                <span class="chat-contact-time">{{ shortTime(item.last_message_at) }}</span>
              </div>
              <div class="chat-contact-preview">{{ item.last_message || emptyPreview(item) }}</div>
            </div>
          </div>

          <div class="chat-empty-list" v-if="!contacts.length && !loadingContacts">
            {{ hasKeyword ? '找不到相关用户' : (isAdmin ? '暂无用户咨询' : '暂无可联系的管理员') }}
          </div>

          <LoadMoreTip
            v-if="contacts.length"
            class="chat-list-more"
            :loading="chatStore.loadingMore"
            :has-more="chatStore.hasMore"
            loading-text="正在加载联系人..."
            end-text="已经到底啦"
          />
        </div>

        <div class="chat-list-tip">
          <span>{{ isAdmin ? '显示与您沟通过的用户，以及其他有站内消息权限的管理员' : '站内消息仅用于与管理员沟通' }}</span>
          <a class="chat-list-tip-link" @click="noticeVisible = true">《站内消息须知》</a>
        </div>
      </aside>

      <!-- 站内消息须知 -->
      <el-dialog
        v-model="noticeVisible"
        title="站内消息须知"
        width="min(420px, 92vw)"
        append-to-body
        class="chat-notice-dialog"
      >
        <div class="chat-notice-list">
          <div class="chat-notice-item"><span class="chat-notice-no">1.</span><span>站内消息仅用于用户与管理员沟通，请文明交流。</span></div>
          <div class="chat-notice-item"><span class="chat-notice-no">2.</span><span>禁止发布广告、刷屏或重复发言。</span></div>
          <div class="chat-notice-item"><span class="chat-notice-no">3.</span><span>禁止辱骂、人身攻击、色情低俗、违法违规内容，禁止冒充管理员或他人。</span></div>
          <div class="chat-notice-item"><span class="chat-notice-no">4.</span><span>请勿点击陌生人发来的可疑链接，谨防账号被盗。</span></div>
          <div class="chat-notice-item"><span class="chat-notice-no">5.</span><span>包含但不限于以上违规行为，将会受到聊天封禁处理。</span></div>
          <div class="chat-notice-item"><span class="chat-notice-no">6.</span><span>管理员不会向你索要账号、密码等个人信息，请谨防冒充管理员的诈骗。</span></div>
          <div class="chat-notice-item"><span class="chat-notice-no">7.</span><span>如有疑问，请联系校长或管理员。</span></div>
        </div>
        <template #footer>
          <el-button type="primary" @click="noticeVisible = false">我知道了</el-button>
        </template>
      </el-dialog>

      <!-- 聊天管理员：设置对外展示昵称 -->
      <el-dialog
        v-model="profileVisible"
        title="设置聊天昵称"
        width="min(380px, 92vw)"
        append-to-body
        class="chat-profile-dialog"
      >
        <div class="chat-profile-tip">
          设置后，其他人在联系人列表和会话里看到的都是这个昵称。
          <template v-if="defaultChatName">默认昵称为「{{ defaultChatName }}」。</template>
        </div>
        <el-input
          v-model="profileInput"
          maxlength="20"
          show-word-limit
          clearable
          :placeholder="defaultChatName ? `留空则使用默认昵称 ${defaultChatName}` : '留空则使用默认昵称'"
        />
        <template #footer>
          <el-button @click="profileVisible = false">取 消</el-button>
          <el-button type="primary" :loading="profileSaving" @click="saveProfile">保 存</el-button>
        </template>
      </el-dialog>

      <!-- 右侧：聊天窗口 -->
      <section class="chat-main">
        <template v-if="activePeer">
          <header class="chat-head">
            <button class="chat-back" v-if="isMobile" aria-label="返回" @click="goBack">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15.4 6.4 14 5l-7 7 7 7 1.4-1.4L9.8 12z" /></svg>
            </button>
            <div class="chat-head-main">
              <div class="chat-head-name">{{ activePeer.name }}</div>
            </div>
          </header>

          <div class="chat-body" ref="chatBody" v-loading="loading">
            <template v-for="(item, index) in messages" :key="item.message_id">
              <div class="chat-time" v-if="showTime(index)">{{ formatTime(item.created_at) }}</div>
              <div class="chat-line" :class="isMine(item) ? 'from-me' : 'from-peer'">
                <span class="chat-avatar" :class="isMine(item) ? 'me' : activePeer.peer_type">
                  {{ isMine(item) ? '我' : avatarText(activePeer) }}
                </span>
                <div class="chat-bubble">{{ item.content }}</div>
              </div>
            </template>

            <div class="chat-empty" v-if="!loading && !messages.length">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 4h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9l-4.4 3.3A1 1 0 0 1 3 19.5V6a2 2 0 0 1 1-2z" />
              </svg>
              <p>{{ isAdmin ? '还没有消息，可以主动发起会话' : '还没有消息，给管理员留言吧' }}</p>
            </div>
          </div>

          <footer class="chat-foot">
            <div class="chat-input-wrap">
              <textarea
                ref="textareaRef"
                v-model="inputText"
                class="chat-input"
                rows="1"
                maxlength="2000"
                placeholder="发消息"
                @input="autoGrow"
                @keydown.enter="handleEnter"
              ></textarea>
              <button
                v-show="inputText.trim()"
                class="chat-send"
                :class="{ 'is-multiline': isMultiLine }"
                :disabled="sending"
                @click="sendMessage"
              >
                <svg v-if="!sending" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3.4 20.4 21.8 12 3.4 3.6l2.6 7.1 10.4 1.3-10.4 1.3-2.6 7.1z" />
                </svg>
                <span v-else class="chat-send-loading"></span>
              </button>
            </div>
          </footer>
        </template>

        <div class="chat-placeholder" v-else>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 4h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9l-4.4 3.3A1 1 0 0 1 3 19.5V6a2 2 0 0 1 1-2z" />
          </svg>
          <p>选择左侧联系人开始聊天</p>
        </div>
      </section>
    </div>

    <!-- 封禁告知：进入站内信息时弹出，显示原因与解封时间 -->
    <el-dialog
      v-model="banVisible"
      class="chat-ban-dialog"
      title="账号已被封禁"
      width="min(420px, 90vw)"
      align-center
      :show-close="false"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
    >
      <div class="chat-ban-body">
        <p class="chat-ban-row">
          <span>封禁原因</span>
          <em>{{ banInfo && banInfo.reason }}</em>
        </p>
        <p class="chat-ban-row">
          <span>解封时间</span>
          <em>{{ banInfo && banInfo.until ? formatFull(banInfo.until) : '永久封禁' }}</em>
        </p>
        <p class="chat-ban-tip">如有疑问，请联系校长。</p>
      </div>
      <template #footer>
        <el-button type="primary" @click="banVisible = false">我知道了</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { EditPen } from '@element-plus/icons-vue'
import { get, post } from '@/utils/request'
import { useChatStore } from '@/stores'
import LoadMoreTip from '@/components/common/LoadMoreTip.vue'

const route = useRoute()
const router = useRouter()
const chatStore = useChatStore()

const contacts = computed(() => chatStore.contacts)
const identity = computed(() => chatStore.identity)
const isAdmin = computed(() => identity.value.role === 'admin')

const activePeer = ref(null)
const messages = ref([])
const loading = ref(false)
const loadingContacts = ref(false)
const sending = ref(false)
const inputText = ref('')
const keyword = ref('')
// 是否有搜索关键词（区分空列表文案：搜索无结果 vs 暂无会话）
const hasKeyword = computed(() => keyword.value.trim() !== '')
// 封禁告知弹窗
const banInfo = ref(null)
const banVisible = ref(false)
const applyBan = (ban) => {
  if (!ban || !ban.reason) return
  banInfo.value = ban
  banVisible.value = true
}
const listRef = ref(null)
// 联系人列表滚动到底部附近时加载下一页
const onListScroll = () => {
  const el = listRef.value
  if (!el || loadingContacts.value) return
  if (el.scrollTop + el.clientHeight >= el.scrollHeight - 80) {
    chatStore.loadMoreContacts()
  }
}
const chatBody = ref(null)
const textareaRef = ref(null)
const isMultiLine = ref(false)
const isMobile = ref(window.innerWidth <= 800)
// 触屏设备（手机/平板）：回车只换行，发送交给按钮
const isTouch = window.matchMedia('(pointer: coarse)').matches
// 移动端：URL 带 peer 时首帧就直接展开会话，避免刷新时先渲染列表再播放滑入动画
const chatOpen = ref(!isMobile.value || !!String(route.query.peer || ''))
// 移动端收起动画进行中：动画播完再回退路由，避免路由切换把过渡截断
const chatClosing = ref(false)

let unsubscribe = null
let searchTimer = null
let loadSeq = 0
// 首次挂载时先按 URL 恢复会话，避免联系人先到达时抢选第一个
let mounting = true
// 进入页面时 URL 上的会话标识，之后路由被替换也不影响恢复
const initialPeerId = String(route.query.peer || '')

const avatarText = (item) => {
  const name = (item && item.name) || ''
  return name ? name.slice(0, 1) : '?'
}

const emptyPreview = (item) => (item.peer_type === 'user' ? '暂无消息' : '有问题可以给管理员留言')

// 联系人底部《站内消息须知》
const noticeVisible = ref(false)

// 聊天管理员：设置自己的对外展示昵称
const profileVisible = ref(false)
const profileInput = ref('')
const profileSaving = ref(false)
// 默认昵称（管理员N），由后端按设权时间分配
const defaultChatName = computed(() => chatStore.identity.chat_default_name || '')

const openProfile = () => {
  profileInput.value = chatStore.identity.chat_nickname || ''
  profileVisible.value = true
}

const saveProfile = async () => {
  if (profileSaving.value) return
  profileSaving.value = true
  try {
    const res = await post('/user/chat_profile', { chat_nickname: profileInput.value.trim() })
    const body = res.data || {}
    if (body.code === 0) {
      const data = body.data || {}
      chatStore.identity.chat_nickname = data.chat_nickname || ''
      chatStore.identity.nickname = data.nickname || chatStore.identity.nickname
      if (data.chat_default_name) chatStore.identity.chat_default_name = data.chat_default_name
      ElMessage.success('聊天昵称已保存')
      profileVisible.value = false
    } else {
      ElMessage.error(body.message || '保存失败')
    }
  } catch (e) {
    ElMessage.error('保存失败，请稍后重试')
  } finally {
    profileSaving.value = false
  }
}

const isActive = (item) =>
  !!activePeer.value && String(activePeer.value.peer_id) === String(item.peer_id)

const isMine = (item) => {
  const peer = activePeer.value
  // side 由接口按会话位置下发（管理员互聊时自己是 user 侧）
  const mySide = (peer && peer.side) || (isAdmin.value ? 'admin' : 'user')
  return item.sender_type === mySide
}

const isChatVisible = () => !isMobile.value || chatOpen.value

const pad2 = (n) => String(n).padStart(2, '0')

const parseTime = (time) => new Date(String(time || '').replace(/-/g, '/')).getTime()

// 时间显示规则：当天只显示时分；当年非当天显示月-日 时分；跨年显示完整年月日 时分
const formatSmart = (time) => {
  const ts = parseTime(time)
  if (!ts) return String(time || '')
  const d = new Date(ts)
  if (Number.isNaN(d.getTime())) return String(time || '')
  const now = new Date()
  const hm = `${pad2(d.getHours())}:${pad2(d.getMinutes())}`
  if (d.getFullYear() !== now.getFullYear()) {
    return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())} ${hm}`
  }
  if (d.getMonth() !== now.getMonth() || d.getDate() !== now.getDate()) {
    return `${pad2(d.getMonth() + 1)}-${pad2(d.getDate())} ${hm}`
  }
  return hm
}

const shortTime = (time) => formatSmart(time)

const formatTime = (time) => formatSmart(time)

// 解封时间用完整年月日时分，避免误解
const formatFull = (time) => {
  const ts = parseTime(time)
  if (!ts) return String(time || '')
  const d = new Date(ts)
  if (Number.isNaN(d.getTime())) return String(time || '')
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())} ${pad2(d.getHours())}:${pad2(d.getMinutes())}`
}

const isSameDay = (a, b) =>
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()

// 消息间隔超过 5 分钟或跨天时，插入一条居中的时间分隔
const showTime = (index) => {
  if (index === 0) return true
  const prev = parseTime(messages.value[index - 1].created_at)
  const cur = parseTime(messages.value[index].created_at)
  if (!prev || !cur) return true
  if (cur - prev > 5 * 60 * 1000) return true
  return !isSameDay(new Date(prev), new Date(cur))
}

const scrollToBottom = () => {
  nextTick(() => {
    if (chatBody.value) {
      chatBody.value.scrollTop = chatBody.value.scrollHeight
    }
  })
}

const checkMobile = () => {
  const mobile = window.innerWidth <= 800
  if (mobile !== isMobile.value) {
    isMobile.value = mobile
    chatOpen.value = mobile ? !!route.query.peer : true
  }
}

const appendMessages = (incoming) => {
  if (!incoming || !incoming.length) return 0
  const existing = new Set(messages.value.map((item) => item.message_id))
  const added = incoming.filter((item) => !existing.has(item.message_id))
  if (added.length) {
    messages.value = messages.value.concat(added)
  }
  return added.length
}

const markRead = async () => {
  const peer = activePeer.value
  if (!peer || !messages.value.length) return
  if (!isChatVisible() || document.visibilityState !== 'visible') return
  const lastId = messages.value[messages.value.length - 1].message_id
  try {
    await post('/user/chat_read', { peer_id: peer.peer_id, last_message_id: lastId })
    chatStore.clearUnread(peer.peer_id)
  } catch (e) {
    // 静默失败，下次进入会话会重新标记
  }
}

const loadMessages = async (afterId = 0) => {
  const peer = activePeer.value
  if (!peer) return
  const peerId = peer.peer_id
  const seq = ++loadSeq
  if (!afterId) {
    loading.value = true
  }
  try {
    const res = await get('/user/chat_messages', { peer_id: peerId, after_id: afterId })
    if (seq !== loadSeq) return
    const body = res.data
    if (!body || body.code !== 0) return
    const data = body.data || {}
    const incoming = data.messages || []
    if (afterId > 0) {
      if (appendMessages(incoming)) scrollToBottom()
    } else {
      messages.value = incoming
      scrollToBottom()
    }
    markRead()
  } catch (e) {
    // 拦截器已提示
  } finally {
    if (!afterId && seq === loadSeq) loading.value = false
  }
}

const selectPeer = (item, options = {}) => {
  if (!item) return
  activePeer.value = item
  messages.value = []
  loadSeq += 1
  chatOpen.value = true
  loadMessages(0)
  // 路由同步当前会话：移动端 push（系统返回键可回到联系人列表），PC 用 replace 不产生历史记录
  if (!options.skipRoute) {
    const peerId = String(item.peer_id)
    if (String(route.query.peer || '') !== peerId) {
      const target = { path: '/messages', query: { peer: peerId } }
      if (!isMobile.value) {
        router.replace(target)
      } else if (route.query.peer) {
        router.replace(target)
      } else {
        router.push(target)
      }
    }
  }
}

const openPeerById = (peerId) => {
  const peer = contacts.value.find((item) => String(item.peer_id) === String(peerId))
  if (peer) {
    selectPeer(peer, { skipRoute: true })
  }
}

const goBack = () => {
  if (!isMobile.value) {
    chatOpen.value = false
    return
  }
  if (chatClosing.value) return
  // 先本地播放反向收回动画，动画结束再回退路由
  chatClosing.value = true
  chatOpen.value = false
  window.setTimeout(() => {
    chatClosing.value = false
    // 动画期间若又点开了别的会话，就不再回退
    if (!chatOpen.value && route.query.peer) router.back()
  }, 300)
}

const handleSocketMessage = (data) => {
  const peer = activePeer.value
  if (!peer || !data || !data.message) return
  if (String(data.peer_id || '') !== String(peer.peer_id)) return
  if (!appendMessages([data.message])) return
  scrollToBottom()
  markRead()
}

const autoGrow = () => {
  const ta = textareaRef.value
  if (!ta) return
  ta.style.height = 'auto'
  const maxHeight = 100
  ta.style.height = Math.min(ta.scrollHeight, maxHeight) + 'px'
  const style = window.getComputedStyle(ta)
  const lineHeight = parseFloat(style.lineHeight) || parseFloat(style.fontSize) * 1.4
  isMultiLine.value = ta.scrollHeight / lineHeight > 2
}

const resetInputHeight = () => {
  isMultiLine.value = false
  nextTick(() => {
    if (textareaRef.value) textareaRef.value.style.height = 'auto'
  })
}

const sendMessage = async () => {
  const peer = activePeer.value
  const content = inputText.value.trim()
  if (!peer || !content || sending.value) return
  sending.value = true
  try {
    const res = await post('/user/chat_send', { peer_id: peer.peer_id, content })
    const body = res.data
    if (body && body.code === 0 && body.data && body.data.message) {
      const message = body.data.message
      const convId = Number(body.data.conversation_id) || 0
      // 超管在他人会话里发言时，后端会落到自己的独立会话，这里跟随切换并重新加载
      const switched = convId > 0 && Number(peer.conversation_id) !== convId
      if (switched) peer.conversation_id = convId
      appendMessages([message])
      chatStore.noteSent(peer.peer_id, message)
      peer.last_message = message.content
      peer.last_message_at = message.created_at
      inputText.value = ''
      resetInputHeight()
      if (switched) {
        loadMessages(0)
      } else {
        markRead()
        scrollToBottom()
      }
    } else if (body && body.message) {
      // 被封禁等业务错误：提示原因，不静默失败
      ElMessage.error(body.message)
    }
  } catch (e) {
    // 拦截器已提示
  } finally {
    sending.value = false
  }
}

// 清除搜索：watch 会自动重新拉取联系人
const clearKeyword = () => {
  keyword.value = ''
}

// PC：回车发送、Shift+回车换行；触屏设备：回车换行，由发送按钮发送
const handleEnter = (e) => {
  if (e.isComposing || isTouch || e.shiftKey) return
  e.preventDefault()
  sendMessage()
}

watch(keyword, (value) => {
  if (!isAdmin.value) return
  if (searchTimer) clearTimeout(searchTimer)
  searchTimer = setTimeout(async () => {
    loadingContacts.value = true
    const text = value.trim()
    await chatStore.fetchContacts(text ? { keyword: text } : {})
    if (listRef.value) listRef.value.scrollTop = 0
    loadingContacts.value = false
  }, 300)
})

// 桌面端双栏可直接预览第一个联系人；移动端必须先停留在联系人列表
const maybeSelectFirst = () => {
  if (isMobile.value) return
  if (!activePeer.value && contacts.value.length) {
    selectPeer(contacts.value[0])
  }
}

watch(contacts, (list) => {
  if (activePeer.value) {
    const fresh = list.find((item) => String(item.peer_id) === String(activePeer.value.peer_id))
    if (fresh) {
      activePeer.value = fresh
    } else if (!list.length) {
      activePeer.value = null
    }
  }
  // 挂载完成前不主动选中，交给 onMounted 按 URL 恢复
  if (mounting) return
  if (!activePeer.value && list.length) {
    maybeSelectFirst()
  }
})

// 路由联动：URL 里的 peer 变化（浏览器前进/后退、手动改地址）时切换到对应会话
watch(
  () => route.query.peer,
  (peerId) => {
    if (peerId) {
      if (!activePeer.value || String(activePeer.value.peer_id) !== String(peerId)) {
        openPeerById(peerId)
      }
      if (isMobile.value) chatOpen.value = true
    } else if (isMobile.value) {
      chatOpen.value = false
    }
  }
)

onMounted(async () => {
  checkMobile()
  window.addEventListener('resize', checkMobile)
  unsubscribe = chatStore.onMessage(handleSocketMessage)
  if (!contacts.value.length || chatStore.identity.ban === undefined) {
    loadingContacts.value = true
    await chatStore.fetchContacts()
    loadingContacts.value = false
  }
  // 联系人接口带回当前用户的封禁信息，有则弹窗告知
  applyBan(chatStore.identity.ban)
  // URL 带 peer 时优先恢复该会话（刷新/分享链接），找不到再退回默认选中
  if (initialPeerId) {
    openPeerById(initialPeerId)
  }
  mounting = false
  if (!activePeer.value) {
    // URL 里的会话找不到（已删除 / 无权限）：移动端退回联系人列表，避免停在空聊天页
    if (isMobile.value) chatOpen.value = false
    maybeSelectFirst()
  }
})

onUnmounted(() => {
  window.removeEventListener('resize', checkMobile)
  if (searchTimer) clearTimeout(searchTimer)
  if (unsubscribe) unsubscribe()
})
</script>

<style scoped>
.chat-page {
  height: 100vh;
  /* 移动端地址栏会占掉一部分可视高度，100vh 会超出窗口把输入框顶到屏幕外，dvh 跟随真实可视高度 */
  height: 100dvh;
  padding-top: 60px;
  box-sizing: border-box;
  background: #f6f7f8;
}

.chat-app {
  display: flex;
  height: 100%;
  max-width: 1100px;
  margin: 0 auto;
  background: #fff;
  overflow: hidden;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.06);
}

/* ===== 左侧联系人 ===== */
.chat-list {
  display: flex;
  flex-direction: column;
  width: 300px;
  flex-shrink: 0;
  border-right: 1px solid #e7e9eb;
  background: #fff;
}

.chat-list-head {
  padding: 18px 16px;
  border-bottom: 1px solid #f1f2f3;
}

.chat-list-title-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.chat-list-title {
  font-size: 18px;
  font-weight: 600;
  color: #18191c;
}

/* 聊天管理员：设置聊天昵称 */
.chat-profile-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  padding: 0;
  border: none;
  border-radius: 4px;
  background: transparent;
  color: #9499a0;
  cursor: pointer;
  font-size: 16px;
}

.chat-profile-btn:hover {
  background: #f1f2f3;
  color: #4c8bf5;
}

.chat-search {
  width: 100%;
  padding: 7px 30px 7px 10px;
  border: 1px solid #e7e9eb;
  border-radius: 8px;
  background: #f6f7f8;
  font-size: 13px;
  color: #18191c;
  outline: none;
  box-sizing: border-box;
}

.chat-search-wrap {
  position: relative;
  margin-top: 10px;
}

/* 搜索框有内容时的清除按钮 */
.chat-search-clear {
  position: absolute;
  top: 50%;
  right: 8px;
  width: 16px;
  height: 16px;
  padding: 0;
  border: none;
  border-radius: 50%;
  background: #c3c7cc;
  color: #fff;
  cursor: pointer;
  transform: translateY(-50%);
  overflow: hidden;
}

.chat-search-clear:hover {
  background: #a9aeb4;
}

/* 用绝对定位居中图标，避免按钮内部的匿名盒 / 基线对齐带来偏移 */
.chat-search-clear svg {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 10px;
  height: 10px;
  display: block;
  transform: translate(-50%, -50%);
}

.chat-search:focus {
  border-color: #fb7299;
  background: #fff;
}

.chat-contacts {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
}

/* 自定义滚动条：只保留滑块，去掉两端箭头和轨道底色 */
.chat-contacts::-webkit-scrollbar,
.chat-body::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

.chat-contacts::-webkit-scrollbar-button,
.chat-body::-webkit-scrollbar-button {
  display: none;
  width: 0;
  height: 0;
}

.chat-contacts::-webkit-scrollbar-track,
.chat-body::-webkit-scrollbar-track {
  background: transparent;
}

.chat-contacts::-webkit-scrollbar-thumb,
.chat-body::-webkit-scrollbar-thumb {
  background: #cdd1d5;
  border-radius: 4px;
}

.chat-contacts::-webkit-scrollbar-thumb:hover,
.chat-body::-webkit-scrollbar-thumb:hover {
  background: #b3b8bd;
}

.chat-contact {
  position: relative;
  display: flex;
  gap: 12px;
  padding: 14px 16px;
  cursor: pointer;
  transition: background 0.2s;
}

.chat-contact:hover {
  background: #f5f6f7;
}

.chat-contact.active {
  background: #f1f2f3;
}

.chat-contact-avatar {
  position: relative;
  flex-shrink: 0;
}

.chat-avatar {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  flex-shrink: 0;
  border-radius: 8px;
  color: #fff;
  font-size: 15px;
  font-weight: 600;
}

.chat-avatar.admin {
  background: linear-gradient(135deg, #4c8bf5, #79a9fb);
}

.chat-avatar.user {
  background: linear-gradient(135deg, #9b6ef3, #b794f6);
}

.chat-avatar.me {
  background: linear-gradient(135deg, #95ec69, #7bd65a);
  color: #2f6f1c;
}

.chat-avatar.small {
  width: 34px;
  height: 34px;
  border-radius: 6px;
  font-size: 13px;
}

.chat-contact-main {
  flex: 1;
  min-width: 0;
}

.chat-contact-top {
  display: flex;
  align-items: center;
  gap: 8px;
}

.chat-contact-name {
  flex: 1;
  font-size: 14px;
  color: #18191c;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.chat-contact-time {
  flex-shrink: 0;
  font-size: 11px;
  color: #9499a0;
}

.chat-contact-preview {
  margin-top: 5px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 12px;
  color: #9499a0;
}

.chat-badge {
  position: absolute;
  top: -5px;
  right: -6px;
  min-width: 17px;
  height: 17px;
  padding: 0 4px;
  border: 2px solid #fff;
  border-radius: 9px;
  background: #fb7299;
  color: #fff;
  font-size: 10px;
  line-height: 13px;
  text-align: center;
  box-sizing: border-box;
}

.chat-empty-list {
  padding: 40px 16px;
  text-align: center;
  font-size: 13px;
  color: #b0b3b8;
}

.chat-list-tip {
  margin-top: auto;
  padding: 14px 16px;
  border-top: 1px solid #f1f2f3;
  font-size: 12px;
  color: #b0b3b8;
}

.chat-list-tip-link {
  margin-left: 4px;
  color: #4c8bf5;
  cursor: pointer;
  white-space: nowrap;
}

.chat-list-tip-link:hover {
  text-decoration: underline;
}

/* 站内消息须知弹窗 */
.chat-notice-list {
  font-size: 14px;
  line-height: 1.9;
  color: #303133;
}

.chat-notice-item {
  display: flex;
  gap: 6px;
}

.chat-notice-no {
  flex: 0 0 auto;
}

.chat-profile-tip {
  margin-bottom: 10px;
  font-size: 13px;
  color: #909399;
}

/* ===== 右侧聊天窗 ===== */
.chat-main {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
  background: #f5f5f5;
}

.chat-head {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 20px;
  background: #fff;
  border-bottom: 1px solid #e7e9eb;
}

.chat-head-main {
  min-width: 0;
}

.chat-head-name {
  font-size: 15px;
  font-weight: 600;
  color: #18191c;
}

.chat-back {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 36px;
  height: 36px;
  margin-left: -6px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: #303133;
  cursor: pointer;
}

.chat-back svg {
  width: 28px;
  height: 28px;
  fill: currentColor;
}

.chat-body {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 18px 20px 24px;
}

.chat-time {
  margin: 14px 0 12px;
  text-align: center;
  font-size: 12px;
  color: #a2a6ab;
}

.chat-line {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin-bottom: 14px;
}

.chat-line.from-me {
  flex-direction: row-reverse;
}

/* 气泡顶部与头像顶部对齐，上下 10px 内边距让首行文字中心正好落在 42px 头像的垂直中线上；
   多行时按 line-height 1.6 逐行向下排列 */
.chat-bubble {
  max-width: 68%;
  padding: 10px 14px;
  box-sizing: border-box;
  border-radius: 8px;
  background: #fff;
  color: #303133;
  font-size: 14px;
  line-height: 1.6;
  white-space: pre-wrap;
  word-break: break-word;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
}

.chat-line.from-me .chat-bubble {
  background: #95ec69;
  color: #1f2d1a;
}

.chat-empty,
.chat-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 90px 0;
  color: #a2a6ab;
}

.chat-placeholder {
  flex: 1;
}

.chat-empty svg,
.chat-placeholder svg {
  width: 54px;
  height: 54px;
  margin-bottom: 10px;
  fill: #d3d5d9;
}

.chat-empty p,
.chat-placeholder p {
  margin: 0;
  font-size: 13px;
}

.chat-foot {
  flex-shrink: 0;
  /* 底部留白与左右一致（12px），并让开 iPhone 底部安全区 */
  padding: 8px 12px calc(12px + env(safe-area-inset-bottom, 0px));
}

.chat-input-wrap {
  position: relative;
  display: flex;
  align-items: center;
  min-height: 44px;
  padding: 12px 50px 12px 12px;
  border-radius: 16px;
  background: #fff;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.12);
}

.chat-input {
  flex: 1;
  min-height: 20px;
  max-height: 100px;
  padding: 0;
  border: 0;
  outline: none;
  resize: none;
  background: transparent;
  font-size: 15px;
  line-height: 1.4;
  color: #1a1a1a;
  font-family: inherit;
  box-sizing: border-box;
}

.chat-input::placeholder {
  color: #b0b3b8;
}

.chat-send {
  position: absolute;
  right: 12px;
  top: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: linear-gradient(135deg, #fb7299, #ff9dbb);
  color: #fff;
  cursor: pointer;
  transform: translateY(-50%);
  box-shadow: 0 2px 8px rgba(251, 114, 153, 0.35);
  transition: opacity 0.2s;
}

.chat-send.is-multiline {
  top: auto;
  bottom: 8px;
  transform: none;
}

.chat-send:hover:not(:disabled) {
  opacity: 0.9;
}

.chat-send:disabled {
  cursor: default;
  opacity: 0.6;
}

.chat-send svg {
  width: 15px;
  height: 15px;
  fill: currentColor;
}

.chat-send-loading {
  width: 13px;
  height: 13px;
  border: 2px solid rgba(255, 255, 255, 0.4);
  border-top-color: #fff;
  border-radius: 50%;
  animation: chat-spin 0.7s linear infinite;
}

@keyframes chat-spin {
  to {
    transform: rotate(360deg);
  }
}

/* ===== 移动端：先联系人，点进聊天窗 ===== */
@media screen and (max-width: 800px) {
  .chat-page {
    /* 固定定位贴住可视区底部：地址栏伸缩、浏览器工具栏显隐都不会把输入框顶出去 */
    position: fixed;
    top: 3rem;
    right: 0;
    bottom: 0;
    left: 0;
    height: auto;
    padding-top: 0;
  }

  .chat-app {
    position: relative;
    max-width: none;
    box-shadow: none;
  }

  .chat-list {
    position: absolute;
    inset: 0;
    z-index: 1;
    width: 100%;
    height: 100%;
    border-right: 0;
    background: #fff;
    transform: translateX(0);
    transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    will-change: transform;
  }

  .chat-main {
    position: absolute;
    inset: 0;
    z-index: 2;
    display: flex;
    transform: translateX(100%);
    transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    box-shadow: -8px 0 24px rgba(0, 0, 0, 0.08);
    will-change: transform;
  }

  .chat-app.chatting .chat-main {
    transform: translateX(0);
  }

  /* 收起过程中拦截点击，避免动画未结束就再次打开会话 */
  .chat-app.closing .chat-main {
    pointer-events: none;
  }
}

/* ===== 封禁告知弹窗 ===== */
.chat-ban-body {
  font-size: 14px;
  color: #303133;
}

.chat-ban-row {
  display: flex;
  gap: 10px;
  margin: 0 0 12px;
  line-height: 1.6;
}

.chat-ban-row span {
  flex-shrink: 0;
  width: 70px;
  color: #909399;
}

.chat-ban-row em {
  flex: 1;
  min-width: 0;
  font-style: normal;
  color: #303133;
  word-break: break-word;
}

.chat-ban-tip {
  margin: 4px 0 0;
  padding-top: 10px;
  border-top: 1px solid #f1f2f3;
  color: #e6a23c;
  font-size: 13px;
}
</style>
