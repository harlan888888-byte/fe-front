import request from '@/utils/request'

// 邮箱是否已注册
export const ifRegister = (email) =>
  request.post('/verification/if_register', { email })

// 邮箱是否已存在（找回密码/账号用）
export const ifEmail = (email) =>
  request.post('/account/if_email', { email })

// 检查验证码发送时间限制
export const ifVerificationTime = (email) =>
  request.post('/verification/if_verification_time', { email })

// 初始化验证码记录
export const initVerification = (email, send_time) =>
  request.post('/verification/init_verification', { email, send_time })

// 发送邮箱验证码
export const sendEmail = (data) =>
  request.post('/verification/send_email', data)

// 删除验证码记录
export const deleteVerification = (email) =>
  request.post('/verification/delete_verification', { email })

// 校验验证码（sendType：register / forget_password / forget_username）
export const ifVerification = (email, verificationIpt, sendType = 'register') =>
  request.post('/verification/if_verification', { email, verificationIpt, send_type: sendType })

// 找回密码：校验验证码并换取一次性重置令牌
export const verifyResetCode = (email, verificationIpt) =>
  request.post('/account/verify_reset_code', { email, verificationIpt })

// 登录图形验证码（失败多次后需要）
export const getCaptcha = () =>
  request.post('/verification/captcha', {})

// 校验账号名是否存在
export const ifUsername = (username) =>
  request.post('/create_user/if_username', { username })

// 创建用户
export const createUser = (params) =>
  request.post('/create_user/create_user', params)

// 获取账号名（找回账号）
export const getUsername = (email) =>
  request.post('/account/get_username', { email })

// 更新密码（必须携带重置令牌）
export const updatePassword = (email, password, resetToken) =>
  request.post('/account/update_password', { email, password, reset_token: resetToken })
