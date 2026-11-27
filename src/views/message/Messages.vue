<template>
  <div class="chat-page">
    <div class="chat-app" :class="{ chatting: isMobile && chatOpen }">
      <!-- 左侧：联系人 -->
      <aside class="chat-list">
        <header class="chat-list-head">
          <div class="chat-list-title">{{ isAdmin ? '站内信息 · 管理' : '站内信息' }}</div>
          <input
            v-if="isAdmin"
            v-model="keyword"
            class="chat-search"
            type="text"
            :placeholder="isSuper ? '搜索注册用户' : '搜索咨询用户'"
          />
        </header>

        <div class="chat-contacts">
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
            {{ isAdmin ? '暂无用户咨询' : '暂无可联系的管理员' }}
          </div>
        </div>

        <div class="chat-list-tip">
          {{ isAdmin ? (isSuper ? '可查看并回复全部用户会话' : '仅显示与您沟通过的用户') : '站内信息仅用于与管理员沟通' }}
        </div>
      </aside>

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
                @keydown.enter.exact.prevent="sendMessage"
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
  </div>
</template>

<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { get, post } from '@/utils/request'
import { useChatStore } from '@/stores'

const route = useRoute()
const router = useRouter()
const chatStore = useChatStore()

const contacts = computed(() => chatStore.contacts)
const identity = computed(() => chatStore.identity)
const isAdmin = computed(() => identity.value.role === 'admin')
const isSuper = computed(() => !!identity.value.is_super)

const activePeer = ref(null)
const messages = ref([])
const loading = ref(false)
const loadingContacts = ref(false)
const sending = ref(false)
const inputText = ref('')
const keyword = ref('')
const chatBody = ref(null)
const textareaRef = ref(null)
const isMultiLine = ref(false)
const isMobile = ref(window.innerWidth <= 800)
const chatOpen = ref(!isMobile.value)

let unsubscribe = null
let searchTimer = null
let loadSeq = 0

const avatarText = (item) => {
  const name = (item && item.name) || ''
  return name ? name.slice(0, 1) : '?'
}

const emptyPreview = (item) => (item.peer_type === 'user' ? '暂无消息' : '有问题可以给管理员留言')

const isActive = (item) =>
  !!activePeer.value && Number(activePeer.value.peer_id) === Number(item.peer_id)

const isMine = (item) =>
  isAdmin.value ? item.sender_type === 'admin' : item.sender_type === 'user'

const isChatVisible = () => !isMobile.value || chatOpen.value

const shortTime = (time) => {
  const text = String(time || '')
  return text.replace(/^\d{4}-/, '').slice(0, 11) || text
}

const formatTime = (time) => String(time || '').slice(0, 16)

const parseTime = (time) => new Date(String(time || '').replace(/-/g, '/')).getTime()

const showTime = (index) => {
  if (index === 0) return true
  const prev = parseTime(messages.value[index - 1].created_at)
  const cur = parseTime(messages.value[index].created_at)
  return !prev || !cur || cur - prev > 5 * 60 * 1000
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
  // 移动端：进入聊天窗口时压入一条路由，系统返回键可回到联系人列表
  if (!options.skipRoute && isMobile.value) {
    const peerId = Number(item.peer_id)
    if (Number(route.query.peer) !== peerId) {
      const target = { path: '/messages', query: { peer: peerId } }
      if (route.query.peer) {
        router.replace(target)
      } else {
        router.push(target)
      }
    }
  }
}

const openPeerById = (peerId) => {
  const peer = contacts.value.find((item) => Number(item.peer_id) === Number(peerId))
  if (peer) {
    selectPeer(peer, { skipRoute: true })
  }
}

const goBack = () => {
  if (isMobile.value && route.query.peer) {
    router.back()
    return
  }
  chatOpen.value = false
}

const handleSocketMessage = (data) => {
  const peer = activePeer.value
  if (!peer || !data || !data.message) return
  if (Number(data.peer_id) !== Number(peer.peer_id)) return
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
      appendMessages([message])
      chatStore.noteSent(peer.peer_id, message)
      peer.last_message = message.content
      peer.last_message_at = message.created_at
      inputText.value = ''
      resetInputHeight()
      markRead()
      scrollToBottom()
    }
  } catch (e) {
    // 拦截器已提示
  } finally {
    sending.value = false
  }
}

watch(keyword, (value) => {
  if (!isAdmin.value) return
  if (searchTimer) clearTimeout(searchTimer)
  searchTimer = setTimeout(async () => {
    loadingContacts.value = true
    const text = value.trim()
    await chatStore.fetchContacts(text ? { keyword: text } : {})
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
    const fresh = list.find((item) => Number(item.peer_id) === Number(activePeer.value.peer_id))
    if (fresh) {
      activePeer.value = fresh
    } else if (!list.length) {
      activePeer.value = null
    }
  }
  if (!activePeer.value && list.length) {
    maybeSelectFirst()
  }
})

// 移动端路由联动：系统返回键/浏览器后退时退出聊天窗回到联系人列表
watch(
  () => route.query.peer,
  (peerId) => {
    if (!isMobile.value) return
    if (peerId) {
      if (!activePeer.value || Number(activePeer.value.peer_id) !== Number(peerId)) {
        openPeerById(peerId)
      }
      chatOpen.value = true
    } else {
      chatOpen.value = false
    }
  }
)

onMounted(async () => {
  checkMobile()
  window.addEventListener('resize', checkMobile)
  unsubscribe = chatStore.onMessage(handleSocketMessage)
  if (!contacts.value.length) {
    loadingContacts.value = true
    await chatStore.fetchContacts()
    loadingContacts.value = false
  }
  if (isMobile.value && route.query.peer) {
    openPeerById(route.query.peer)
  } else {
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

.chat-list-title {
  font-size: 18px;
  font-weight: 600;
  color: #18191c;
}

.chat-search {
  width: 100%;
  margin-top: 10px;
  padding: 7px 10px;
  border: 1px solid #e7e9eb;
  border-radius: 8px;
  background: #f6f7f8;
  font-size: 13px;
  color: #18191c;
  outline: none;
  box-sizing: border-box;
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
  top: 14px;
  right: 12px;
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  border-radius: 9px;
  background: #fb7299;
  color: #fff;
  font-size: 11px;
  line-height: 18px;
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

.chat-bubble {
  display: flex;
  align-items: center;
  max-width: 68%;
  min-height: 42px;
  padding: 8px 14px;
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
  padding: 8px 12px calc(8px + env(safe-area-inset-bottom, 0px));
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
    height: calc(100vh - 3rem);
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

  /* 未读小红点贴到联系人头像右上角 */
  .chat-contact-avatar {
    position: relative;
  }

  .chat-badge {
    top: -5px;
    right: -6px;
    min-width: 17px;
    height: 17px;
    padding: 0 4px;
    border: 2px solid #fff;
    border-radius: 9px;
    font-size: 10px;
    line-height: 13px;
  }
}
</style>
