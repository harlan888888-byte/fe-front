import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { get } from '@/utils/request'
import { createChatSocket } from '@/utils/chatSocket'
import { useUserStore } from './user'

/**
 * 站内信息全局状态
 * - 登录后建立（SharedWorker 共享的）全局连接
 * - 维护联系人列表与未读总数，供导航角标与会话页共用
 */
export const useChatStore = defineStore('chat', () => {
  const identity = ref({
    role: 'user',
    is_super: false,
    user_id: 0,
    nickname: '',
    // 聊天管理员：自定义昵称 / 后台分配的默认昵称（管理员N）
    chat_nickname: '',
    chat_default_name: ''
  })
  const contacts = ref([])
  const total = ref(0)
  const page = ref(1)
  const hasMore = ref(false)
  const loadingMore = ref(false)
  const unreadTotal = ref(0)
  const connected = ref(false)
  const ready = ref(false)

  let socket = null
  let bootToken = ''
  const listeners = new Set()

  const isAdminView = computed(() => identity.value.role === 'admin')

  const emit = (data) => {
    for (const callback of listeners) {
      try {
        callback(data)
      } catch (e) {
        // ignore
      }
    }
  }

  const onMessage = (callback) => {
    listeners.add(callback)
    return () => listeners.delete(callback)
  }

  const sortContacts = () => {
    contacts.value = contacts.value.slice().sort((a, b) => {
      const ta = a.last_message_at ? new Date(String(a.last_message_at).replace(/-/g, '/')).getTime() : 0
      const tb = b.last_message_at ? new Date(String(b.last_message_at).replace(/-/g, '/')).getTime() : 0
      if (ta !== tb) return tb - ta
      // 消息时间相同：按昵称首字母（zh 排序规则即拼音序）
      const cmp = String(a.name || '').localeCompare(String(b.name || ''), 'zh-Hans-CN')
      if (cmp !== 0) return cmp
      // peer_id 为加密 token，仅用作稳定排序的兜底
      return String(a.peer_id || '').localeCompare(String(b.peer_id || ''))
    })
  }

  // 联系人列表按页加载（滚动到底部再取下一页）
  const PAGE_SIZE = 100
  // 相同参数 30 秒内复用结果，避免 WS 反复重连时刷接口
  const CONTACT_TTL = 30000
  let contactSeq = 0
  let contactParams = {}
  let cacheKey = ''
  let cacheAt = 0
  let cacheData = null
  let inflight = null

  const fetchContacts = async (params = {}, force = false) => {
    const key = JSON.stringify(params)
    if (!force && cacheKey === key && Date.now() - cacheAt < CONTACT_TTL) {
      return cacheData
    }
    if (inflight && inflight.key === key) {
      return inflight.promise
    }

    const seq = ++contactSeq
    contactParams = { ...params }
    page.value = 1
    hasMore.value = true

    const token = {}
    const promise = (async () => {
      try {
        const res = await get('/user/chat_contacts', { ...params, page: 1, page_size: PAGE_SIZE })
        const body = res.data
        if (!body || body.code !== 0) return null
        if (seq !== contactSeq) return null
        const data = body.data || {}
        identity.value = data.identity || identity.value
        contacts.value = data.contacts || []
        total.value = Number(data.total) || contacts.value.length
        unreadTotal.value = Number(data.unread_total) || 0
        hasMore.value = contacts.value.length < total.value
        ready.value = true
        cacheKey = key
        cacheAt = Date.now()
        cacheData = data
        return data
      } catch (e) {
        return null
      } finally {
        if (inflight && inflight.token === token) inflight = null
      }
    })()
    inflight = { key, token, promise }
    return promise
  }

  /** 加载下一页联系人；同一时刻只发一次请求 */
  const loadMoreContacts = async () => {
    if (loadingMore.value || !hasMore.value) return null
    loadingMore.value = true
    const seq = contactSeq
    try {
      const next = page.value + 1
      const res = await get('/user/chat_contacts', {
        ...contactParams,
        page: next,
        page_size: PAGE_SIZE
      })
      if (seq !== contactSeq) return null
      const body = res.data
      if (!body || body.code !== 0) return null
      const data = body.data || {}
      const list = data.contacts || []
      const seen = new Set(contacts.value.map((item) => String(item.peer_id)))
      const fresh = list.filter((item) => !seen.has(String(item.peer_id)))
      contacts.value = contacts.value.concat(fresh)
      page.value = next
      total.value = Number(data.total) || total.value
      hasMore.value = fresh.length > 0 && contacts.value.length < total.value
      return data
    } catch (e) {
      return null
    } finally {
      loadingMore.value = false
    }
  }

  /**
   * 未知联系人的消息批量到达时合并成一次刷新（2 秒窗口）
   */
  let refreshTimer = null
  const scheduleContactsRefresh = () => {
    if (refreshTimer) return
    refreshTimer = setTimeout(() => {
      refreshTimer = null
      fetchContacts({}, true)
    }, 2000)
  }

  /**
   * 收到实时消息：更新联系人预览与未读，并通知会话页
   */
  const applyIncoming = (data) => {
    const message = data && data.message
    const peerId = data && data.peer_id ? String(data.peer_id) : ''
    if (!message || !peerId) return

    const contact = contacts.value.find((item) => String(item.peer_id) === peerId)
    // 自己在会话里的位置：普通用户/管理员互聊发起方在 user 侧，管理员回复用户时在 admin 侧
    const mySide = contact && contact.side ? contact.side : identity.value.role === 'admin' ? 'admin' : 'user'
    const fromPeer = message.sender_type !== mySide

    if (contact) {
      contact.last_message = message.content
      contact.last_message_at = message.created_at
      if (fromPeer) {
        contact.unread = Number(contact.unread || 0) + 1
        unreadTotal.value += 1
      }
      sortContacts()
    } else {
      // 管理员收到新用户的第一条消息：2 秒合并窗口后重新拉取联系人
      scheduleContactsRefresh()
    }

    emit(data)
  }

  const connect = () => {
    const userStore = useUserStore()
    const token = userStore.accessToken
    if (!token) return
    if (socket && bootToken === token) {
      socket.connect()
      return
    }
    if (socket) {
      socket.close()
      socket = null
    }
    bootToken = token
    socket = createChatSocket({
      getToken: () => useUserStore().accessToken,
      onReady: () => {
        connected.value = true
        fetchContacts()
      },
      onStatus: (ok) => {
        connected.value = ok
      },
      onMessage: applyIncoming
    })
    socket.connect()
  }

  const bootstrap = async () => {
    const userStore = useUserStore()
    if (!userStore.isLogin || !userStore.accessToken) return
    if (!ready.value) {
      await fetchContacts()
    }
    connect()
  }

  /**
   * 清空某个联系人的未读（会话页已读后调用）
   */
  const clearUnread = (peerId) => {
    const contact = contacts.value.find((item) => String(item.peer_id) === String(peerId))
    if (!contact) return
    const count = Number(contact.unread || 0)
    contact.unread = 0
    unreadTotal.value = Math.max(0, unreadTotal.value - count)
  }

  /**
   * 自己发出消息后更新列表预览
   */
  const noteSent = (peerId, message) => {
    const contact = contacts.value.find((item) => String(item.peer_id) === String(peerId))
    if (!contact || !message) return
    contact.last_message = message.content
    contact.last_message_at = message.created_at
    sortContacts()
  }

  const reset = () => {
    if (socket) {
      socket.close()
      socket = null
    }
    if (refreshTimer) {
      clearTimeout(refreshTimer)
      refreshTimer = null
    }
    cacheKey = ''
    cacheAt = 0
    cacheData = null
    inflight = null
    contactSeq++
    bootToken = ''
    identity.value = { role: 'user', is_super: false, user_id: 0, nickname: '' }
    contacts.value = []
    total.value = 0
    unreadTotal.value = 0
    connected.value = false
    ready.value = false
  }

  return {
    identity,
    contacts,
    total,
    page,
    hasMore,
    loadingMore,
    unreadTotal,
    connected,
    ready,
    isAdminView,
    bootstrap,
    fetchContacts,
    loadMoreContacts,
    connect,
    onMessage,
    clearUnread,
    noteSent,
    reset
  }
})
