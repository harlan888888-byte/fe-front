import request from '@/utils/request'

export const getGameNoticeList = (params) =>
  request.post('/game_notice/get_game_notice_list', params)

export const getGameNotice = (params) =>
  request.post('/game_notice/get_game_notice', params)

export const getGameNoticeAssets = (params) =>
  request.post('/game_notice/get_game_notice_assets', params)

export const getUpdate = (params) =>
  request.post('/game_notice/get_update', params)

export const searchGameNotice = (params) =>
  request.post('/game_notice/search_game_notice', params)
