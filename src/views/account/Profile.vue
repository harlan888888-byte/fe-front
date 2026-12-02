<template>
  <main class="profile_page">
    <div class="profile_glow profile_glow_a"></div>
    <div class="profile_glow profile_glow_b"></div>

    <div class="profile_wrap" v-loading="loading">
      <!-- 未登录 -->
      <section v-if="!userStore.isLogin" class="profile_guest">
        <div class="guest_icon">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
          >
            <rect x="4" y="10" width="16" height="10" rx="2" />
            <path d="M8 10V7a4 4 0 0 1 8 0v3" />
          </svg>
        </div>
        <h2>登录后查看个人中心</h2>
        <p>在这里管理你的昵称、头像与登录密码</p>
        <el-button
          type="primary"
          @click="
            openLogin({ tip: '登录后即可管理个人账号', onSuccess: loadProfile })
          "
        >
          去登录
        </el-button>
      </section>

      <template v-else>
        <!-- 资料头卡 -->
        <section class="profile_hero">
          <div class="hero_left">
            <div
              class="avatar_box"
              :class="{ has_image: !!headUrl, is_uploading: uploading }"
              @click="triggerPick"
            >
              <img
                v-if="headUrl"
                :src="headUrl"
                :alt="profile.nickname || profile.username"
                @error="onAvatarError"
              />
              <span v-else class="avatar_initial">{{ initial }}</span>
              <div class="avatar_mask" title="头像支持 png / jpg / webp，2MB 以内">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                >
                  <path d="M4 8h3l1.5-2h7L17 8h3v11H4z" />
                  <circle cx="12" cy="13" r="3.2" />
                </svg>
                <span>{{ uploading ? '上传中' : '更换头像' }}</span>
              </div>
            </div>
            <input
              ref="fileInput"
              type="file"
              accept="image/png,image/jpeg,image/webp"
              class="avatar_input"
              @change="onPickAvatar"
            />
            <div class="hero_info">
              <h1>{{ profile.nickname || profile.username }}</h1>
              <!-- 个性签名：就地编辑，空状态显示编辑图标 + 浅色引导文案 -->
              <div class="hero_sign_row">
                <button
                  v-if="!signEditing"
                  type="button"
                  class="hero_sign_trigger"
                  title="点击修改个性签名"
                  @click="startEditSign"
                >
                  <svg
                    v-if="!profile.signature"
                    class="sign_edit_icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.7"
                  >
                    <path d="M4 20h4l10-10a2.5 2.5 0 0 0-3.5-3.5L4.5 16.5z" />
                    <path d="M13.5 6.5l4 4" />
                  </svg>
                  <span v-if="profile.signature" class="hero_sign_text">{{
                    profile.signature
                  }}</span>
                  <span v-else class="hero_sign_placeholder"
                    >写下个签，展示我的个性</span
                  >
                </button>
                <el-input
                  v-else
                  ref="signInputRef"
                  v-model="signDraft"
                  size="small"
                  maxlength="30"
                  show-word-limit
                  placeholder="写下个签，展示我的个性"
                  @keyup.enter="saveSign"
                  @keyup.esc="cancelSign"
                  @blur="saveSign"
                />
              </div>
              <div class="hero_tags">
                <span class="hero_tag">{{ sexText }}</span>
                <span class="hero_tag" v-if="profile.age > 0"
                  >{{ profile.age }} 岁</span
                >
              </div>
            </div>
          </div>
          <button class="btn_ghost" @click="handleLogout">退出登录</button>
        </section>

        <div class="profile_grid">
          <!-- 基本资料 -->
          <section class="profile_card">
            <header class="card_head">
              <h3>基本资料</h3>
              <p>昵称会展示在站内各处，修改后立即生效</p>
            </header>
            <el-form label-position="top" class="profile_form" @submit.prevent>
              <el-form-item label="用户名">
                <el-input :model-value="profile.username" disabled />
                <p class="field_tip">用户名是登录账号，暂不支持修改</p>
              </el-form-item>
              <el-form-item label="昵称">
                <el-input
                  v-model="form.nickname"
                  maxlength="10"
                  show-word-limit
                  placeholder="1-10 个字符"
                />
              </el-form-item>
              <div class="form_row">
                <el-form-item label="性别">
                  <el-radio-group v-model="form.sex">
                    <el-radio-button label="m">男</el-radio-button>
                    <el-radio-button label="w">女</el-radio-button>
                    <el-radio-button label="">保密</el-radio-button>
                  </el-radio-group>
                </el-form-item>
                <el-form-item label="年龄">
                  <el-input-number
                    v-model="form.age"
                    :min="0"
                    :max="120"
                    controls-position="right"
                  />
                </el-form-item>
              </div>
              <el-form-item label="邮箱">
                <el-input :model-value="maskedEmail" disabled />
                <p class="field_tip">
                  邮箱用于找回密码，如需更换请通过找回密码流程验证
                </p>
              </el-form-item>
            </el-form>
            <footer class="card_foot">
              <el-button
                type="primary"
                :loading="savingProfile"
                @click="saveProfile"
                >保存修改</el-button
              >
            </footer>
          </section>

          <!-- 修改密码 -->
          <section class="profile_card">
            <header class="card_head">
              <h3>修改密码</h3>
              <p>建议使用字母与数字组合，定期更换更安全</p>
            </header>
            <div class="safe_tip">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.7"
              >
                <path d="M12 3l7 3v6c0 4.2-2.9 7.6-7 9-4.1-1.4-7-4.8-7-9V6z" />
                <path d="M9.5 12.2l1.8 1.8 3.4-3.6" />
              </svg>
              <span
                >修改成功后，其它设备会被自动退出登录，当前设备保持在线。</span
              >
            </div>
            <el-form label-position="top" class="profile_form" @submit.prevent>
              <el-form-item label="原密码">
                <el-input
                  v-model="pwd.old"
                  type="password"
                  show-password
                  placeholder="请输入当前密码"
                  autocomplete="current-password"
                />
              </el-form-item>
              <el-form-item label="新密码">
                <el-input
                  v-model="pwd.new"
                  type="password"
                  show-password
                  placeholder="6-20 位数字或英文字母"
                  autocomplete="new-password"
                />
              </el-form-item>
              <el-form-item label="确认新密码">
                <el-input
                  v-model="pwd.confirm"
                  type="password"
                  show-password
                  placeholder="再次输入新密码"
                  autocomplete="new-password"
                />
              </el-form-item>
            </el-form>
            <footer class="card_foot">
              <el-button
                type="primary"
                :loading="savingPwd"
                @click="savePassword"
                >确认修改</el-button
              >
            </footer>
          </section>
        </div>
      </template>
    </div>

    <!-- 移动端头像预览：点击头像进入，底部按钮重新上传 -->
    <Teleport to="body">
      <Transition name="avatar-fade">
        <div
          v-if="previewVisible"
          class="avatar_preview"
          @click.self="previewVisible = false"
        >
          <div class="avatar_preview_body" :class="{ has_image: !!headUrl }">
            <img v-if="headUrl" :src="headUrl" alt="头像预览">
            <span v-else class="avatar_preview_initial">{{ initial }}</span>
          </div>
          <div class="avatar_preview_actions">
            <el-button type="primary" :loading="uploading" @click="openFilePicker">
              上传头像
            </el-button>
          </div>
        </div>
      </Transition>
    </Teleport>
  </main>
</template>

<script setup>
import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  reactive,
  ref,
  watch
} from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { useUserStore } from '@/stores'
import {
  getUserInfo,
  updateProfile,
  uploadAvatar,
  changePassword
} from '@/api/user'
import { useLoginModal } from '@/composables/useLoginModal'

defineOptions({ name: 'Profile' })

const router = useRouter()
const userStore = useUserStore()
const { open: openLogin } = useLoginModal()

const loading = ref(false)
const savingProfile = ref(false)
const savingPwd = ref(false)
const uploading = ref(false)
const fileInput = ref(null)
// 移动端头像预览层
const previewVisible = ref(false)
const isMobileView = ref(false)
// 个性签名就地编辑
const signEditing = ref(false)
const signDraft = ref('')
const savingSign = ref(false)
const signSkipSave = ref(false)
const signInputRef = ref(null)

const profile = reactive({
  user_id: '',
  username: '',
  nickname: '',
  email: '',
  sex: '',
  age: 0,
  head_image: '',
  signature: ''
})

const form = reactive({ nickname: '', sex: '', age: 0, signature: '' })
const pwd = reactive({ old: '', new: '', confirm: '' })

const headUrl = computed(() =>
  profile.head_image ? '/static/' + profile.head_image : ''
)
const initial = computed(() => {
  const name = profile.nickname || profile.username || ''
  return name ? name.charAt(0).toUpperCase() : '?'
})
const sexText = computed(() => {
  if (profile.sex === 'm') return '男'
  if (profile.sex === 'w') return '女'
  return '性别保密'
})
// 邮箱由后端脱敏后返回，前端直接展示
const maskedEmail = computed(() => profile.email || '未绑定')

const loadProfile = async () => {
  if (!userStore.isLogin) return
  loading.value = true
  try {
    const res = await getUserInfo()
    const body = res.data
    if (body.code === 0 && body.data) {
      Object.assign(profile, body.data)
      form.nickname = body.data.nickname || ''
      // 只认 m / w，空值与历史中文值统一按「保密」处理
      form.sex = body.data.sex === 'm' || body.data.sex === 'w' ? body.data.sex : ''
      form.age = Number(body.data.age) || 0
      form.signature = body.data.signature || ''
      userStore.setProfile({
        nickname: body.data.nickname,
        head_image: body.data.head_image
      })
    }
  } catch (e) {
    // 拦截器已提示
  } finally {
    loading.value = false
  }
}

const saveProfile = async () => {
  const nickname = form.nickname.trim()
  if (!nickname) {
    ElMessage.warning('请填写昵称')
    return
  }
  savingProfile.value = true
  try {
    const res = await updateProfile({
      nickname,
      sex: form.sex || '',
      age: Number(form.age) || 0,
      signature: (form.signature || '').trim()
    })
    const body = res.data
    if (body.code === 0) {
      profile.nickname = nickname
      profile.sex = form.sex || ''
      profile.age = Number(form.age) || 0
      profile.signature = body.data.signature || ''
      userStore.setProfile({ nickname })
      ElMessage.success(body.message || '资料已保存')
    } else {
      ElMessage.error(body.message || '保存失败')
    }
  } catch (e) {
    // 拦截器已提示
  } finally {
    savingProfile.value = false
  }
}

// 进入签名编辑：清空则显示占位文案
const startEditSign = () => {
  if (!userStore.isLogin) {
    openLogin({ tip: '登录后即可设置个性签名', onSuccess: loadProfile })
    return
  }
  signDraft.value = profile.signature || ''
  signEditing.value = true
  nextTick(() => {
    signInputRef.value?.focus()
  })
}

// Esc 退出编辑，不做保存
const cancelSign = () => {
  signSkipSave.value = true
  signEditing.value = false
  signDraft.value = profile.signature || ''
}

const saveSign = async () => {
  // Esc 触发关闭时，blur 也会跟着触发一次，这里吞掉
  if (signSkipSave.value) {
    signSkipSave.value = false
    return
  }
  if (!signEditing.value || savingSign.value) return
  const value = signDraft.value.trim()
  if (value === (profile.signature || '')) {
    signEditing.value = false
    return
  }

  savingSign.value = true
  try {
    // 只改签名，昵称/性别/年龄用已保存的值，避免带上表单里未保存的改动
    const res = await updateProfile({
      nickname: profile.nickname,
      sex: profile.sex || '',
      age: Number(profile.age) || 0,
      signature: value
    })
    const body = res.data
    if (body.code === 0) {
      profile.signature = body.data.signature || ''
      form.signature = profile.signature
      signEditing.value = false
      ElMessage.success(value ? '个性签名已更新' : '个性签名已清空')
    } else {
      ElMessage.error(body.message || '保存失败')
      nextTick(() => signInputRef.value?.focus())
    }
  } catch (e) {
    // 拦截器已提示，保留编辑态方便重试
    nextTick(() => signInputRef.value?.focus())
  } finally {
    savingSign.value = false
  }
}

const openFilePicker = () => {
  if (fileInput.value) {
    fileInput.value.click()
  }
}

const triggerPick = () => {
  if (!userStore.isLogin) {
    openLogin({ tip: '登录后即可上传头像', onSuccess: loadProfile })
    return
  }
  // 移动端没有 hover，先打开头像预览，在预览底部提供上传入口
  if (isMobileView.value) {
    previewVisible.value = true
    return
  }
  openFilePicker()
}

const onPickAvatar = async (event) => {
  const file = event.target.files && event.target.files[0]
  event.target.value = ''
  if (!file) return
  if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) {
    ElMessage.warning('头像仅支持 png / jpg / webp 图片')
    return
  }
  if (file.size > 2 * 1024 * 1024) {
    ElMessage.warning('头像大小不能超过 2MB')
    return
  }

  uploading.value = true
  previewVisible.value = false
  try {
    const fd = new FormData()
    fd.append('file', file)
    const res = await uploadAvatar(fd)
    const body = res.data
    if (body.code === 0) {
      profile.head_image = body.data.head_image
      userStore.setProfile({ head_image: body.data.head_image })
      ElMessage.success('头像已更新')
    } else {
      ElMessage.error(body.message || '头像上传失败')
    }
  } catch (e) {
    // 网络/业务错误由拦截器提示，这里只兜底本地异常（如接口方法不存在）
    if (!e || !e.response) {
      ElMessage.error('头像上传失败，请稍后重试')
    }
  } finally {
    uploading.value = false
  }
}

const onAvatarError = () => {
  profile.head_image = ''
}

const savePassword = async () => {
  if (!pwd.old) {
    ElMessage.warning('请输入原密码')
    return
  }
  if (!/^[A-Za-z0-9]{6,20}$/.test(pwd.new)) {
    ElMessage.warning('新密码需为 6-20 位数字或英文字母')
    return
  }
  if (pwd.new !== pwd.confirm) {
    ElMessage.warning('两次输入的新密码不一致')
    return
  }
  savingPwd.value = true
  try {
    const res = await changePassword(pwd.old, pwd.new)
    const body = res.data
    if (body.code === 0) {
      ElMessage.success(body.message || '密码修改成功')
      pwd.old = ''
      pwd.new = ''
      pwd.confirm = ''
    } else {
      ElMessage.error(body.message || '密码修改失败')
    }
  } catch (e) {
    // 拦截器已提示
  } finally {
    savingPwd.value = false
  }
}

const handleLogout = async () => {
  try {
    await ElMessageBox.confirm('确定要退出登录吗？', '提示', {
      confirmButtonText: '退出',
      cancelButtonText: '取消',
      type: 'warning'
    })
  } catch (e) {
    return
  }
  await userStore.logout()
  ElMessage.success('已退出登录')
  router.push('/tool')
}

watch(
  () => userStore.isLogin,
  (v) => {
    if (v) loadProfile()
  }
)

const syncIsMobile = () => {
  isMobileView.value = window.innerWidth <= 800
}

onMounted(async () => {
  syncIsMobile()
  window.addEventListener('resize', syncIsMobile)
  await userStore.bootstrap()
  if (!userStore.isLogin) {
    openLogin({ tip: '登录后即可管理个人账号', onSuccess: loadProfile })
    return
  }
  loadProfile()
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', syncIsMobile)
})
</script>

<style scoped lang="scss">
.profile_page {
  position: relative;
  min-height: calc(100vh - 160px);
  /* 顶部固定导航约 60px，额外留出间距避免内容被遮挡 */
  padding: 88px 20px 56px;
  background: linear-gradient(180deg, #fff6f8 0%, #f5f7fa 340px);
  overflow: hidden;
}

.profile_glow {
  position: absolute;
  border-radius: 50%;
  filter: blur(60px);
  opacity: 0.5;
  pointer-events: none;
}

.profile_glow_a {
  width: 320px;
  height: 320px;
  top: -80px;
  left: -60px;
  background: rgba(244, 156, 195, 0.45);
}

.profile_glow_b {
  width: 260px;
  height: 260px;
  top: 120px;
  right: -60px;
  background: rgba(212, 122, 168, 0.28);
}

.profile_wrap {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 1040px;
  margin: 0 auto;
}

/* 未登录 */
.profile_guest {
  padding: 70px 24px;
  text-align: center;
  background: #fff;
  border-radius: 20px;
  box-shadow: 0 14px 40px rgba(212, 122, 168, 0.12);

  h2 {
    margin: 18px 0 8px;
    font-size: 20px;
    color: #333;
  }

  p {
    margin: 0 0 22px;
    font-size: 14px;
    color: #999;
  }
}

.guest_icon {
  width: 64px;
  height: 64px;
  margin: 0 auto;
  color: var(--primary-color);
  background: var(--primary-light);
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;

  svg {
    width: 32px;
    height: 32px;
  }
}

/* 头卡 */
.profile_hero {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding: 28px 30px;
  background: #fff;
  border-radius: 20px;
  box-shadow: 0 14px 40px rgba(212, 122, 168, 0.12);
  animation: rise 0.4s ease both;
}

.hero_left {
  display: flex;
  align-items: center;
  gap: 22px;
  min-width: 0;
}

.avatar_box {
  position: relative;
  width: 96px;
  height: 96px;
  flex: 0 0 96px;
  border-radius: 50%;
  overflow: hidden;
  cursor: pointer;
  background: var(--bg-gradient);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 10px 24px rgba(212, 122, 168, 0.35);
  border: 3px solid #fff;
  outline: 2px solid rgba(244, 156, 195, 0.35);
  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  &.has_image {
    background: #fff;
  }

  &:hover {
    box-shadow: 0 14px 30px rgba(212, 122, 168, 0.45);

    .avatar_mask {
      opacity: 1;
    }
  }

  &.is_uploading {
    cursor: wait;

    .avatar_mask {
      opacity: 1;
    }
  }
}

.avatar_initial {
  font-size: 38px;
  font-weight: 600;
  letter-spacing: 1px;
}

.avatar_mask {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  background: rgba(0, 0, 0, 0.45);
  color: #fff;
  font-size: 12px;
  opacity: 0;
  transition: opacity 0.2s ease;

  svg {
    width: 22px;
    height: 22px;
  }
}

.avatar_input {
  display: none;
}

/* 移动端头像预览层 */
.avatar_preview {
  position: fixed;
  inset: 0;
  z-index: 100000;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 30px;
  padding: 60px 24px calc(40px + env(safe-area-inset-bottom));
  background: rgba(0, 0, 0, 0.86);
}

.avatar_preview_body {
  width: min(72vw, 300px);
  height: min(72vw, 300px);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background: var(--bg-gradient);
  border-radius: 20px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  &.has_image {
    background: #fff;
  }
}

.avatar_preview_initial {
  font-size: 72px;
  font-weight: 600;
  color: #fff;
}

.avatar_preview_actions {
  display: flex;
  gap: 12px;

  :deep(.el-button) {
    height: auto;
    padding: 11px 28px;
    border-radius: 999px;
    font-size: 14px;
  }

  :deep(.el-button--primary) {
    border: none;
    background: var(--bg-gradient);
    box-shadow: 0 10px 24px rgba(212, 122, 168, 0.4);
  }
}

.avatar-fade-enter-active,
.avatar-fade-leave-active {
  transition: opacity 0.2s ease;
}

.avatar-fade-enter-from,
.avatar-fade-leave-to {
  opacity: 0;
}

.hero_info {
  min-width: 0;

  h1 {
    margin: 0;
    font-size: 24px;
    font-weight: 600;
    color: #333;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
}

/* 个性签名：图标 + 文字，点击就地编辑 */
.hero_sign_row {
  margin: 6px 0 10px;
  max-width: 360px;

  :deep(.el-input) {
    width: 100%;
  }
}

.hero_sign_trigger {
  display: flex;
  align-items: center;
  gap: 6px;
  max-width: 100%;
  padding: 0;
  font-size: 13px;
  line-height: 1.6;
  text-align: left;
  color: #8a7f86;
  background: none;
  border: none;
  cursor: pointer;
  transition: color 0.2s ease;

  .sign_edit_icon {
    width: 14px;
    height: 14px;
    flex: 0 0 14px;
    color: #c9bcc4;
    transition: color 0.2s ease;
  }

  &:hover {
    color: var(--primary-dark);

    .sign_edit_icon {
      color: var(--primary-color);
    }
  }
}

.hero_sign_text {
  word-break: break-word;
}

.hero_sign_placeholder {
  color: #bcb0b7;
}

.hero_tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.hero_tag {
  padding: 3px 10px;
  font-size: 12px;
  line-height: 18px;
  color: var(--primary-dark);
  background: var(--primary-light);
  border-radius: 999px;
}

.btn_ghost {
  flex: 0 0 auto;
  padding: 8px 18px;
  font-size: 13px;
  color: #888;
  background: #fff;
  border: 1px solid #eee;
  border-radius: 999px;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    color: var(--primary-dark);
    border-color: var(--primary-color);
    background: var(--primary-light);
  }
}

/* 卡片 */
.profile_grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
  margin-top: 20px;
}

.profile_card {
  display: flex;
  flex-direction: column;
  padding: 26px 28px;
  background: #fff;
  border-radius: 20px;
  box-shadow: 0 14px 40px rgba(212, 122, 168, 0.1);
  animation: rise 0.45s ease both;

  &:nth-child(2) {
    animation-delay: 0.05s;
  }
}

.card_head {
  margin-bottom: 18px;
  padding-bottom: 14px;
  border-bottom: 1px solid #f5f5f5;

  h3 {
    margin: 0 0 6px;
    font-size: 16px;
    font-weight: 600;
    color: #333;
  }

  p {
    margin: 0;
    font-size: 12px;
    color: #999;
  }
}

.profile_form {
  flex: 1;

  :deep(.el-form-item) {
    margin-bottom: 16px;
  }

  :deep(.el-form-item__label) {
    padding-bottom: 4px;
    font-size: 13px;
    color: #666;
  }

  :deep(.el-input__wrapper.is-focus) {
    box-shadow: 0 0 0 1px var(--primary-color) inset;
  }
}

.form_row {
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  gap: 14px;
}

.field_tip {
  margin: 6px 0 0;
  font-size: 12px;
  line-height: 1.5;
  color: #bbb;
}

.safe_tip {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin-bottom: 16px;
  padding: 10px 12px;
  font-size: 12px;
  line-height: 1.6;
  color: #a0666f;
  background: #fff6f8;
  border-radius: 10px;

  svg {
    width: 16px;
    height: 16px;
    flex: 0 0 16px;
    margin-top: 1px;
    color: var(--primary-dark);
  }
}

.card_foot {
  display: flex;
  justify-content: flex-end;
  margin-top: 8px;

  :deep(.el-button--primary) {
    padding: 10px 26px;
    border: none;
    background: var(--bg-gradient);
    box-shadow: 0 8px 18px rgba(212, 122, 168, 0.28);

    &:hover {
      opacity: 0.92;
    }
  }
}

@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(10px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 800px) {
  .profile_page {
    padding: 20px 12px 40px;
  }

  /* 移动端：头像 / 信息块 / 退出按钮直接参与 hero 的网格布局 */
  .profile_hero {
    position: relative;
    display: grid;
    grid-template-columns: 72px minmax(0, 1fr);
    align-items: center;
    column-gap: 14px;
    row-gap: 0;
    padding: 18px;
  }

  .hero_left {
    display: contents;
  }

  .avatar_box {
    grid-column: 1;
    grid-row: 1;
    width: 72px;
    height: 72px;
    border-width: 2px;
  }

  .avatar_initial {
    font-size: 28px;
  }

  .hero_info {
    grid-column: 2;
    grid-row: 1;
    min-width: 0;
    padding-right: 0;

    h1 {
      font-size: 19px;
      /* 给同一行的退出按钮留位置，签名仍占满整行宽度 */
      padding-right: 80px;
    }
  }

  .hero_sign_row {
    margin: 4px 0 8px;
    max-width: 100%;
  }

  .hero_tags {
    gap: 6px;
  }

  .hero_tag {
    padding: 2px 8px;
    font-size: 11px;
  }

  .btn_ghost {
    position: static;
    grid-column: 2;
    grid-row: 1;
    justify-self: end;
    align-self: start;
    margin-top: -2px;
    padding: 6px 14px;
    font-size: 12px;
  }

  .profile_grid {
    grid-template-columns: 1fr;
  }

  .form_row {
    grid-template-columns: 1fr;
    gap: 0;
  }
}
</style>
