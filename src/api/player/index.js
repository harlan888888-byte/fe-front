import request from '@/utils/request'

export const getPlayer = () => request.post('/player/get_player', {})
