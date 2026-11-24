import request from '@/utils/request'

export const getSentence = () => request.post('/sentence/get_sentence', {})
