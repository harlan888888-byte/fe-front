import request from '@/utils/request'

export const sendMessage = (data) =>
  request.post('/message/send_message', data)
