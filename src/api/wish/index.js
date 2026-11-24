import request from '@/utils/request'

export const getWishInfo = () => request.post('/wish/send_wish', {})

// 不传 username：取心愿墙当前展示期数；传 username：取该用户的心愿期数列表
export const getWishPeriod = (username) =>
  request.post('/wish/get_wish_period', username ? { username } : {})

export const getMyWish = (username, wish_period) =>
  request.post('/wish/get_my_wish', { username, wish_period })

// 我的全部心愿记录（需登录，按提交时间倒序）
export const getAllMyWish = () => request.post('/wish/get_my_wish', {})

export const sendWish = (data) => request.post('/wish/send_wish', data)

// 往期获奖记录
export const getWishAwards = () => request.post('/wish/if_select', {})

// 不传 wish_period 时由后端返回最新一期
export const getWishWall = (wish_period) =>
  request.post('/wish/get_wish', wish_period ? { wish_period } : {})
