import request from '@/utils/request'

// 访客量统计
export const getVisitorCount = (tds) =>
  request.post('/common/gf', { tds })

export const getYearVisitorCount = () =>
  request.post('/common/gfyear', {})

// 今日语录
export const getPhrase = () => request.post('/phrase/get_phrase', {})

// 站内导航（按分区）
export const getNavigation = (nvg_type) =>
  request.post('/common/get_navigation', { nvg_type })

// 记录访客当日访问（访问量/全年访客量的数据来源，后端按 as_id + 日期去重）
export const recordAccessInfo = (params) =>
  request.post('/common/get_info', params)

// 访问日志
export const recordVisit = (params) =>
  request.post('/common/ainfo', params)

// 今日推荐歌曲/语录（sentence 页面用）
export const getSentence = () => request.post('/sentence/get_sentence', {})
