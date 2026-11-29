﻿﻿﻿<template>
  <div class="main_content_div">
    <ul class="top_tab_div">
      <li class="this_li">按键说明</li>
    </ul>

    <div class="content_div">
      <div class="content_tip">
        按键位置(默认)，如需修改键位请点击<a href="/key" style="color: blue;">键位修改</a>
      </div>

      <div class="table">
        <table class="operation_table">
          <thead>
            <tr>
              <th class="col_action">功能</th>
              <th class="col_key">按键</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in keyList" :key="row.action">
              <td class="col_action">{{ row.action }}</td>
              <td class="col_key">{{ row.key }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="content_bottom"></div>
    </div>
  </div>
</template>

<script setup>
const keyList = [
  { action: '前进', key: '[W]' },
  { action: '后退', key: '[S]' },
  { action: '左移动', key: '[A]' },
  { action: '右移动', key: '[D]' },
  { action: '左紧急回避', key: '[Q]' },
  { action: '右紧急回避', key: '[E]' },
  { action: '跳跃', key: '[Space]' },
  { action: '蹲下', key: '[C]' },
  { action: '掉落品拾取', key: '[Z]/右击' },
  { action: '光标切换', key: '[Alt]' },
  { action: '发动技能选择', key: '[1]～[8]（小键盘除外）/鼠标滚轮' },
  { action: '目标菜单', key: '[Z]/点击滚轮' },
  { action: '图标聊天', key: '[左Shift + 1~7]' },
  { action: '技能发动/对话', key: '[右Shift]/左击' },
  { action: '取消', key: '右击' },
  { action: '手形指针移动', key: '[↑][↓][←][→]' },
  { action: '视角操作', key: '[Home][End][Delete][PageDown]' },
  { action: '确定/聊天输入/聊天发言', key: '[Enter]' },
  { action: '聊天频道更换', key: '[右Ctrl]' },
  { action: '快捷方式页面选择', key: '[左Ctrl]' },
  { action: '快捷回复私聊', key: '[Ctrl+T+T]' },
  { action: '重复发言', key: '[Ctrl+↓][Ctrl+↑]' },
  { action: '快捷发言', key: '[F1]～[F5]' },
  { action: '聊天设定', key: '[N]' },
  { action: '窗口关闭', key: '[Esc]' },
  { action: '道具窗口', key: '[I]' },
  { action: '装备/使用', key: '双击图标/拖动到窗口外放开' },
  { action: '丢弃', key: '右击后从窗口选择' },
  { action: '技能窗口', key: '[K]' },
  { action: '装备/卸下', key: '双击图标' },
  { action: '状态窗口', key: '[U]' },
  { action: '部队列表', key: '[0]' },
  { action: '好友列表', key: '[L]' },
  { action: '表情窗口', key: '[J]' },
  { action: '黑名单', key: '[B]' },
  { action: '系统设置', key: '[V]' },
  { action: '快捷发言设定', key: '[Y]' },
  { action: '操作帮助', key: '[H]' },
  { action: '离开区域', key: '[BackSpace]' },
  { action: '允许交易', key: '[T]' },
  { action: '同意组队', key: '[P]' },
  { action: '加入部队', key: '[O]' },
  { action: '左物品袋', key: '[F]' },
  { action: '右物品袋', key: '[G]' },
  { action: '小地图切换', key: '[M]' },
  { action: '自动奔跑', key: '[R]' },
  { action: '装备/卸装武器', key: '[F9]' },
  { action: '大陆地图', key: '[F10]' },
  { action: '拉进镜头', key: '[F11]' },
  { action: '拉远镜头', key: '[F12]' },
  { action: '搜索', key: '[/]' },
  { action: '任务', key: '[.]' }
]
</script>

<style scoped lang="scss">
@import '@/styles/legacy/country.scss';

/* 提示条：与道具合成页一致（背景 + 文字色） */
.content_tip {
  background: linear-gradient(120deg, #fde7ef 0%, #f3e8ff 55%, #e6f4ff 100%);
  color: #b23a68;
}

/* 按键说明表格：卡片 + 粉色表头，与专题区其他列表保持同一套视觉 */
.table {
  max-width: 550px;
  margin: 0 auto;
  padding: 10px;
  background: #fff;
  border: 1px solid #f2eef1;
  border-radius: 12px;
  box-shadow: 0 2px 14px rgba(0, 0, 0, 0.06);
  overflow: hidden;
}

.operation_table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  font-size: 14px;
  color: #4a4f57;

  /* 渐变放在整行上，避免每个 th 各自渐变导致颜色断层 */
  thead tr {
    background: linear-gradient(120deg, #fde7ef 0%, #f3e8ff 55%, #e6f4ff 100%);
  }

  th {
    padding: 12px 20px;
    background: transparent;
    color: #b23a68;
    font-weight: 600;
    text-align: left;
    white-space: nowrap;
    border-bottom: 1px solid #eab9cf;
  }

  td {
    padding: 10px 20px;
    border-bottom: 1px solid #e2e6ec;
    vertical-align: middle;
  }

  tbody tr {
    transition: background-color 0.18s;

    &:nth-child(even) td {
      background: #fcfcfd;
    }

    &:hover td {
      background: #fff5f9;
    }

    &:last-child td {
      border-bottom: none;
    }
  }

  .col_action {
    width: 42%;
    font-weight: 600;
    color: #2f3338;
  }

  .col_key {
    color: #d6336c;
  }
}

@media (max-width: 768px) {
  .table {
    padding: 6px;
    border-radius: 10px;
  }

  .operation_table {
    font-size: 12px;

    th,
    td {
      padding: 8px 12px;
    }
  }
}
</style>
