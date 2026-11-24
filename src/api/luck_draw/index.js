import request from '@/utils/request'

export const getLuckInfo = () => request.post('/luck_draw/get_luck_info', {})
