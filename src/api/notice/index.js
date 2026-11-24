import request from '@/utils/request'

export const getNotice = () => request.post('/notice/get_notice', {})
