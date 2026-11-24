import request from '@/utils/request'

export const getMonster = (params) =>
  request.post('/monster/get_monster', params)

export const sortMonster = (params) =>
  request.post('/monster/sort', params)
