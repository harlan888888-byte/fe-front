import request from '@/utils/request'

export const getLog = () => request.post('/log/get_log', {})
