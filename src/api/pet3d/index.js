import axios from 'axios'
import { post } from '@/utils/request'

// 宠物列表（含模型/贴图的签名地址）
export const getPet3dList = () => post('/pet3d/list', {})

// 资源地址带签名与过期时间，必须走接口读取，不能直链
export const getPet3dModel = (url) => axios.get(url, { responseType: 'json', timeout: 60000 })
export const getPet3dTex = (url) => axios.get(url, { responseType: 'blob', timeout: 60000 })
