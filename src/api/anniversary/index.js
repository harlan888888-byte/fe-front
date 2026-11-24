import request from '@/utils/request'

export const getBlessList = (year) =>
  request.post('/anniversary/get_bless', { year })

export const sendBless = (data) =>
  request.post('/anniversary/send_bless', data)
