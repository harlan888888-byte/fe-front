import request from '@/utils/request'

export const getEquip = (params) =>
  request.post('/equip/get_equip', params)

export const getEquipTime = () =>
  request.post('/equip/get_equip_time', {})
