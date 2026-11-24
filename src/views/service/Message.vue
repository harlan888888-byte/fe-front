<template>
  <div class="msg_page">
    <div class="msg_wrap">
      <!-- 头部 -->
      <div class="msg_hero">
        <div class="msg_hero_logo" title="返回首页" @click="goHome">
          <img src="/static/img/index/fe_logo.ico" alt="FE">
        </div>
        <div class="msg_hero_text">
          <h1>联系校长</h1>
          <p>有想法、有建议、发现了 BUG？给校长留句话吧，每一条留言校长都会认真看！</p>
        </div>
      </div>

      <!-- 留言卡片 -->
      <div class="msg_card">
        <div class="msg_card_head">
          <span class="msg_card_title">留言墙</span>
          <span class="msg_card_count">{{ message.length }} / 300</span>
        </div>

        <el-input
          v-model="message"
          type="textarea"
          :rows="7"
          :maxlength="300"
          resize="none"
          placeholder="点击此区域就可以留言哦~ 例如：希望小镇增加更多活动…"
        />

        <div class="msg_actions">
          <el-button class="msg_btn_ghost" plain @click="clearMessage">清空</el-button>
          <el-button
            class="msg_btn_primary"
            type="primary"
            :loading="sending"
            @click="sendMessage"
          >
            {{ sending ? '发送中…' : '发送留言' }}
          </el-button>
        </div>
      </div>

      <!-- 补充信息 -->
      <div class="msg_tips">
        <div class="msg_tips_row">
          <div class="msg_tips_item">
            <span class="msg_tips_label">QQ群</span>
            <span class="msg_tips_value">160573232</span>
          </div>
          <div class="msg_tips_item">
            <span class="msg_tips_label">邮箱</span>
            <span class="msg_tips_value">1227393412@qq.com</span>
          </div>
        </div>
        <div class="msg_tips_item">
          <span class="msg_tips_label">小提示</span>
          <span class="msg_tips_value">方便的话可以在文末留个联系方式，以便校长回复哦，感谢!!</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import request from '@/utils/request'
import { useUserStore } from '@/stores'
import { getCurrentTime } from '@/utils/legacy'

const router = useRouter()
const userStore = useUserStore()

const message = ref('')
const sending = ref(false)

const goHome = () => router.push('/tool')

const clearMessage = () => {
  message.value = ''
}

const sendMessage = async () => {
  const text = message.value.trim()
  if (!text) {
    ElMessage.warning('亲，您还没有输入内容哦~请输入您想对作者说的话吧~')
    return
  }
  if (sending.value) return
  sending.value = true
  try {
    const data = {
      username: userStore.username,
      message: text,
      send_time: getCurrentTime(),
      ipinfo_ip: '',
      ipinfo_region: ''
    }
    await request.post('/message/send_message', data)
    ElMessage.success('发送成功，感谢您的留言~')
    clearMessage()
  } catch (e) {
    ElMessage.error('发送失败，请稍后重试')
  } finally {
    sending.value = false
  }
}
</script>

<style scoped lang="scss">
.msg_page {
  min-height: 100vh;
  /* 顶部留出固定导航栏高度（60px）+ 间距，避免被遮挡 */
  padding: 92px 20px 60px;
  background: linear-gradient(180deg, #fff6f8 0%, #f5f7fa 320px);
}

.msg_wrap {
  max-width: 860px;
  margin: 0 auto;
}

/* ---------- 头部 ---------- */
.msg_hero {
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

.msg_hero_logo {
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

.msg_hero_text {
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

/* ---------- 留言卡片 ---------- */
.msg_card {
  padding: 22px 24px;
  background: #fff;
  border-radius: 14px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.06);

  :deep(.el-textarea__inner) {
    padding: 14px;
    font-size: 14px;
    line-height: 1.75;
    border-radius: 10px;
    color: #18191c;
    background: #fafbfc;
    box-shadow: 0 0 0 1px #e7e9ec inset;
    transition: box-shadow 0.2s;

    &:focus {
      background: #fff;
      box-shadow: 0 0 0 1px #fb7299 inset, 0 0 0 4px rgba(251, 114, 153, 0.12);
    }

    &::placeholder {
      color: #b9bec6;
    }
  }
}

.msg_card_head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.msg_card_title {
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

.msg_card_count {
  font-size: 12px;
  color: #9499a0;
  font-variant-numeric: tabular-nums;
}

.msg_actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 16px;

  :deep(.el-button) {
    min-width: 96px;
    height: 38px;
    border-radius: 8px;
    font-size: 14px;
  }

  :deep(.el-button.msg_btn_primary) {
    background: #fb7299;
    border-color: #fb7299;

    &:hover,
    &:focus {
      background: #e85c86;
      border-color: #e85c86;
    }
  }

  :deep(.el-button.msg_btn_ghost) {
    color: #61666d;
    border-color: #e7e9ec;
    background: #fff;

    &:hover {
      color: #fb7299;
      border-color: #ffc2d6;
      background: #fff6f8;
    }
  }
}

/* ---------- 提示区 ---------- */
.msg_tips {
  margin-top: 16px;
  padding: 16px 20px;
  background: #fff;
  border-radius: 14px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.04);
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.msg_tips_row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px 28px;
}

.msg_tips_item {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  line-height: 1.6;
}

.msg_tips_label {
  flex: none;
  padding: 2px 8px;
  font-size: 12px;
  color: #fb7299;
  background: #fff0f5;
  border-radius: 4px;
}

.msg_tips_value {
  color: #61666d;
  word-break: break-all;
}

/* ---------- 移动端 ---------- */
/* 移动端 .top_nav_bar 自身占 3rem 文档流高度，这里只需少量留白，避免叠加出大空白 */
@media (max-width: 800px) {
  .msg_page {
    padding: 12px 12px 32px;
    background: linear-gradient(180deg, #fff6f8 0%, #f5f7fa 240px);
  }

  .msg_hero {
    gap: 12px;
    padding: 16px;
    margin-bottom: 12px;
    border-radius: 12px;
  }

  .msg_hero_logo {
    width: 42px;
    height: 42px;
    border-radius: 10px;
  }

  .msg_hero_text {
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

  .msg_card {
    padding: 16px;
    border-radius: 12px;

    :deep(.el-textarea__inner) {
      padding: 12px;
      font-size: 14px;
    }
  }

  .msg_actions {
    gap: 10px;
    margin-top: 14px;

    :deep(.el-button) {
      flex: 1;
      min-width: 0;
      height: 42px;
    }
  }

  .msg_tips {
    margin-top: 12px;
    padding: 14px 16px;
    border-radius: 12px;
    gap: 8px;
  }

  .msg_tips_item {
    font-size: 12px;
  }
}
</style>
