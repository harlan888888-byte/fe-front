<template>
  <div class="grouping_app">
    <div class="language-selector">
      <el-select v-model="lang" class="lang-select">
        <el-option label="中文" value="zh" />
        <el-option label="English" value="en" />
        <el-option label="日本語" value="ja" />
      </el-select>
    </div>

    <div class="container">
      <h1>{{ t('web-title') }}</h1>

      <div class="input-section">
        <h2>{{ t('player-input') }}</h2>
        <el-input
          v-model="playerInput"
          type="textarea"
          :rows="6"
          :placeholder="t('player-placeholder')"
        />
        <div class="config-row">
          <span>{{ t('team-count') }}:</span>
          <el-input-number v-model="teamCount" :min="2" :max="10" />
        </div>
        <el-button type="primary" @click="groupPlayers">{{ t('group-btn') }}</el-button>
        <el-button @click="resetAll">{{ t('reset-btn') }}</el-button>
      </div>

      <div class="result-section" v-if="teams.length">
        <h2>{{ t('result') }}</h2>
        <div class="teams">
          <div v-for="(team, idx) in teams" :key="idx" class="team-box">
            <h3>{{ t('team') }} {{ idx + 1 }}</h3>
            <ul>
              <li v-for="(p, i) in team" :key="i">{{ p }}</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { ElMessage } from 'element-plus'

const lang = ref('zh')
const playerInput = ref('')
const teamCount = ref(2)
const teams = ref([])

const i18n = {
  zh: {
    'web-title': 'FE分队工具',
    'player-input': '玩家列表',
    'player-placeholder': '请输入玩家名称，每行一个或用逗号分隔',
    'team-count': '分队数量',
    'group-btn': '开始分队',
    'reset-btn': '重置',
    'result': '分队结果',
    'team': '队伍'
  },
  en: {
    'web-title': 'FE Team Grouping Tool',
    'player-input': 'Player List',
    'player-placeholder': 'Enter player names, one per line or comma-separated',
    'team-count': 'Teams',
    'group-btn': 'Group',
    'reset-btn': 'Reset',
    'result': 'Result',
    'team': 'Team'
  },
  ja: {
    'web-title': 'FEチーム分けツール',
    'player-input': 'プレイヤーリスト',
    'player-placeholder': 'プレイヤー名を入力（1行1人またはカンマ区切り）',
    'team-count': 'チーム数',
    'group-btn': 'チーム分け',
    'reset-btn': 'リセット',
    'result': '結果',
    'team': 'チーム'
  }
}

const t = (key) => i18n[lang.value]?.[key] || key

const groupPlayers = () => {
  const players = playerInput.value
    .split(/[\n,，]/)
    .map((p) => p.trim())
    .filter(Boolean)
  if (players.length < teamCount.value) {
    ElMessage.warning(i18n[lang.value]['player-placeholder'])
    return
  }
  const shuffled = [...players].sort(() => Math.random() - 0.5)
  const result = Array.from({ length: teamCount.value }, () => [])
  shuffled.forEach((p, i) => {
    result[i % teamCount.value].push(p)
  })
  teams.value = result
}

const resetAll = () => {
  playerInput.value = ''
  teams.value = []
}
</script>

<style lang="scss" scoped>
.grouping_app {
  max-width: 900px;
  margin: 0 auto;
  padding: 20px;
  min-height: 100vh;
}

.language-selector {
  text-align: right;
  margin-bottom: 16px;
}

.lang-select {
  width: 120px;
}

.container {
  h1 {
    text-align: center;
    color: var(--primary-color, #f49cc3);
  }
}

.input-section {
  background: #fafafa;
  padding: 20px;
  border-radius: 8px;
  margin-bottom: 20px;
}

.config-row {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 16px 0;
}

.result-section {
  .teams {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 16px;
  }
  .team-box {
    background: #fff;
    border: 1px solid #eee;
    border-radius: 8px;
    padding: 16px;
    ul {
      list-style: none;
      padding: 0;
    }
  }
}
</style>
