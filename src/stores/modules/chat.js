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
  const identity = ref({ role: 'user', is_super: false, user_id: 0, nickname: '' })
  const contacts = ref([])
  const total = ref(0)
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
      if (ta === tb) return Number(b.peer_id) - Number(a.peer_id)
      return tb - ta
    })
  }

  const fetchContacts = async (params = {}) => {
    try {
      const res = await get('/user/chat_contacts', params)
      const body = res.data
      if (!body || body.code !== 0) return null
      const data = body.data || {}
      identity.value = data.identity || identity.value
      contacts.value = data.contacts || []
      total.value = Number(data.total) || contacts.value.length
      unreadTotal.value = Number(data.unread_total) || 0
      ready.value = true
      return data
    } catch (e) {
      return null
    }
  }

  /**
   * 收到实时消息：更新联系人预览与未读，并通知会话页
   */
  const applyIncoming = (data) => {
    const message = data && data.message
    const peerId = Number(data && data.peer_id)
    if (!message || !peerId) return

    const contact = contacts.value.find((item) => Number(item.peer_id) === peerId)
    const fromPeer =
      identity.value.role === 'user'
        ? message.sender_type === 'admin'
        : message.sender_type === 'user'

    if (contact) {
      contact.last_message = message.content
      contact.last_message_at = message.created_at
      if (fromPeer) {
        contact.unread = Number(contact.unread || 0) + 1
        unreadTotal.value += 1
      }
      sortContacts()
    } else {
      // 管理员收到新用户的第一条消息：重新拉取联系人
      fetchContacts()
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
    const contact = contacts.value.find((item) => Number(item.peer_id) === Number(peerId))
    if (!contact) return
    const count = Number(contact.unread || 0)
    contact.unread = 0
    unreadTotal.value = Math.max(0, unreadTotal.value - count)
  }

  /**
   * 自己发出消息后更新列表预览
   */
  const noteSent = (peerId, message) => {
    const contact = contacts.value.find((item) => Number(item.peer_id) === Number(peerId))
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
    unreadTotal,
    connected,
    ready,
    isAdminView,
    bootstrap,
    fetchContacts,
    connect,
    onMessage,
    clearUnread,
    noteSent,
    reset
  }
})
