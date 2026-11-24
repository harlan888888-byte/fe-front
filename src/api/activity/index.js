import request from '@/utils/request'

export const getActivityState = () =>
  request.post('/activity/sign_up/activity_state', {})

export const getGamename = (username) =>
  request.post('/activity/sign_up/get_gamename', { username })

export const getSignPeopleNum = () =>
  request.post('/activity/sign_up/sign_people_num', {})

export const getTheActivity = () =>
  request.post('/activity/sign_up/the_activity', {})

export const postSignUp = (data) =>
  request.post('/activity/sign_up/post_sign_up', data)

export const updateGamename = (data) =>
  request.post('/activity/sign_up/update_gamename', data)

export const getUserState = (username) =>
  request.post('/activity/sign_up/user_state', { username })

export const getPointRankList = () =>
  request.post('/activity/point_war/get_point_rank_list', {})
