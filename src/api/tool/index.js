import request from '@/utils/request'

// 首页轮播图
export const getRotation = (rotation_name) =>
  request.post('/rotation/get_rotation', { rotation_name })

// 首页栏目
export const getColumn = () => request.post('/tool/get_column', {})

// 首页背景图
export const getIndexImg = () => request.post('/tool/get_index_img', {})

// 热门信息
export const getHot = () => request.post('/tool/get_hot', {})

// 首页 QQ 群
export const getQun = () => request.post('/tool/get_qun', {})

// 日志版本号
export const getLogVersion = () => request.get('/tool/get_log_version')
