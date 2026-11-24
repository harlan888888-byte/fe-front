import request from '@/utils/request'

export const getLive = () => request.post('/live/get_live', {})
