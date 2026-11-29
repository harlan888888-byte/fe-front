import request, { upload } from '@/utils/request'

// 登录：返回 { code, message, data: { access_token, expires_in, user } }
// refresh token 由后端写入 HttpOnly Cookie，前端不可见
export const login = (username, password, captcha = {}) =>
  request.post('/user/login', {
    username,
    password,
    captcha_token: captcha.token || '',
    captcha_code: captcha.code || ''
  })

// 获取当前登录用户信息（需 access token）
export const getUserInfo = () =>
  request.post('/user/info', {})

// 按用户名查询昵称（公开）
export const getNickname = (username, user_id) =>
  request.post('/account/get_nickname', { username, user_id })

// 退出登录（后端删除 refresh 会话并清除 Cookie）
export const logout = () =>
  request.post('/user/logout', {})

// 个人中心：修改昵称/性别/年龄
export const updateProfile = (data) =>
  request.post('/user/profile_update', data)

// 个人中心：上传头像（FormData）
export const uploadAvatar = (formData) =>
  upload('/user/avatar_upload', formData)

// 个人中心：修改密码
export const changePassword = (oldPassword, newPassword) =>
  request.post('/user/password_change', {
    old_password: oldPassword,
    new_password: newPassword
  })
