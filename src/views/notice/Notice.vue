<template>
  <div class="notice_page">
    <div class="notice_wrap">
      <!-- 头部 -->
      <div class="notice_hero">
        <div class="notice_hero_logo" title="返回首页" @click="goHome">
          <img src="/static/img/index/fe_logo1.ico" alt="FE">
        </div>
        <div class="notice_hero_text">
          <h1>小镇公告</h1>
          <p>来自樱花小镇的最新通知，请查收。</p>
        </div>
      </div>

      <!-- 公告卡片 -->
      <div class="notice_card">
        <div class="notice_card_head">
          <span class="notice_card_title">温馨提示</span>
          <span v-if="messageTime" class="notice_card_time">{{ messageTime }}</span>
        </div>

        <div class="notice_text" v-html="messageContent"></div>

        <a v-if="website" class="notice_link" :href="website" target="_blank">
          👉 {{ websiteName }} 🔥
        </a>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import request from '@/utils/request'

const router = useRouter()
const messageContent = ref('')
const websiteName = ref('')
const website = ref('')
const messageTime = ref('')

const goHome = () => router.push('/tool')

// 站内绝对地址归一化为相对路径：去掉旧站 .html 后缀与 /fez 前缀，便于 SPA 路由跳转
const normalizeWebsite = (url) => {
  if (!url) return ''
  if (/^(\/|#|\?)/.test(url)) return url
  try {
    const u = new URL(url)
    const internalHosts = ['fe.ntotl.cn', '127.0.0.1', 'localhost']
    if (u.hostname === window.location.hostname || internalHosts.includes(u.hostname)) {
      let path = u.pathname
        .replace(/^\/fez(?=\/|$)/i, '')
        .replace(/\.html?$/i, '')
      if (!path) path = '/'
      return path + u.search + u.hash
    }
    return url
  } catch (e) {
    return url
  }
}

const loadNotice = async () => {
  try {
    const res = await request.post('/notice/get_notice', {})
    const data = res.data
    if (data) {
      messageContent.value = data.message_content || ''
      websiteName.value = data.website_name || ''
      website.value = normalizeWebsite(data.website || '')
      messageTime.value = data.message_time || ''
    }
  } catch (e) {
    // ignore
  }
}

onMounted(() => {
  loadNotice()
})
</script>

<style scoped lang="scss">
.notice_page {
  min-height: 100vh;
  /* 顶部留出固定导航栏高度（60px）+ 间距 */
  padding: 92px 20px 60px;
}

.notice_wrap {
  max-width: 860px;
  margin: 0 auto;
}

/* ---------- 头部 ---------- */
.notice_hero {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 22px 24px;
  margin-bottom: 18px;
  background: #fff;
  border-radius: 14px;
  border-left: 4px solid #fb7299;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.06);
}

.notice_hero_logo {
  flex: none;
  width: 52px;
  height: 52px;
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
  background: #fff6f8;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.2s;

  &:hover {
    transform: scale(1.05);
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
}

.notice_hero_text {
  min-width: 0;

  h1 {
    margin: 0 0 6px;
    font-size: 20px;
    font-weight: 600;
    color: #18191c;
    line-height: 1.3;
  }

  p {
    margin: 0;
    font-size: 13px;
    color: #9499a0;
    line-height: 1.6;
  }
}

/* ---------- 公告卡片 ---------- */
.notice_card {
  padding: 22px 24px 26px;
  background: #fff;
  border-radius: 14px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.06);
}

.notice_card_head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 16px;
  padding-bottom: 14px;
  border-bottom: 1px dashed #eceef1;
}

.notice_card_title {
  position: relative;
  padding-left: 11px;
  font-size: 15px;
  font-weight: 600;
  color: #18191c;

  &::before {
    content: '';
    position: absolute;
    left: 0;
    top: 50%;
    width: 3px;
    height: 14px;
    border-radius: 2px;
    background: #fb7299;
    transform: translateY(-50%);
  }
}

.notice_card_time {
  font-size: 12px;
  color: #9499a0;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}

.notice_text {
  font-size: 14px;
  line-height: 1.9;
  color: #3d3f42;
  word-break: break-word;

  :deep(p) {
    margin: 0 0 10px;

    &:last-child {
      margin-bottom: 0;
    }
  }

  :deep(img) {
    max-width: 100%;
    height: auto;
    border-radius: 8px;
    display: block;
    margin: 10px 0;
  }

  :deep(a) {
    color: #fb7299;
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }

  :deep(br) {
    line-height: 1.9;
  }
}

.notice_link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin-top: 20px;
  padding: 10px 18px;
  font-size: 14px;
  color: #fff !important;
  background: linear-gradient(135deg, #fb7299, #ff9db8);
  border-radius: 10px;
  text-decoration: none;
  box-shadow: 0 4px 12px rgba(251, 114, 153, 0.28);
  transition: all 0.2s;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 6px 16px rgba(251, 114, 153, 0.36);
  }
}

/* ---------- 移动端 ---------- */
/* 移动端 .top_nav_bar 自身占 3rem 文档流高度，这里只需少量留白，避免叠加出大空白 */
@media (max-width: 800px) {
  .notice_page {
    padding: 12px 12px 32px;
  }

  .notice_hero {
    gap: 12px;
    padding: 16px;
    margin-bottom: 12px;
    border-radius: 12px;
  }

  .notice_hero_logo {
    width: 42px;
    height: 42px;
    border-radius: 10px;
  }

  .notice_hero_text {
    h1 {
      font-size: 17px;
      margin-bottom: 4px;
    }

    p {
      font-size: 12px;
      line-height: 1.55;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
  }

  .notice_card {
    padding: 16px;
    border-radius: 12px;
  }

  .notice_card_head {
    margin-bottom: 12px;
    padding-bottom: 12px;
  }

  .notice_text {
    font-size: 13.5px;
    line-height: 1.85;
  }

  .notice_link {
    display: flex;
    justify-content: center;
    margin-top: 16px;
    padding: 11px 16px;
  }
}
</style>
