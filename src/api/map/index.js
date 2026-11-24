import request from '@/utils/request'

export const getMap = () => request.post('/map/get_map', {})
