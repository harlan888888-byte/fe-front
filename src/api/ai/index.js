import { post } from '@/utils/request'

// AI 助手今日剩余次数
export const getAiQuota = () => post('/ai/quota', {})

// AI 助手历史对话（before_id 为游标，0 表示最新一页）
export const getAiHistory = (data) => post('/ai/history', data)

// AI 对话反馈（点赞 / 踩）
export const sendAiFeedback = (data) => post('/ai/feedback', data)
