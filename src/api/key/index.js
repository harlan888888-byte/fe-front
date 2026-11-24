import request from '@/utils/request'
import { storage } from '@/utils/legacy'

export const initInfo = () => request.post('/key/init_info', {})

// 登录态由 access token（Authorization 头）承载，不再在 body 中传 user_id / ct / mct
export const getKb = () => request.post('/key/get_kb', {})

export const getKbShare = (kb_share) =>
  request.post('/key/get_kb_share', { kb_share })

export const keepKb = (data) => request.post('/key/keep_kb', { ...data })

export const updateKbName = (data) =>
  request.post('/key/update_kb_name', { ...data })

export const updateShare = (data) =>
  request.post('/key/update_share', { ...data })

export const keyRes = (data) =>
  request.post('/key/key_res', {
    username: storage.getUsername(),
    as_id: storage.getVisitId(),
    ...data
  })

export const delKb = (data) => request.post('/key/del_kb', { ...data })
