<template>
  <div class="main_content_div">
    <ul class="top_tab_div">
      <li class="this_li">常规跳点</li>
    </ul>

    <div class="content_div">
      <div class="content_tip">地图信息&视频链接 （持续更新中... 2023/2/10）</div>
      <div class="table_content">
        <table border="1" cellpadding="0" cellspacing="1" bordercolor="#fff8f2" bgcolor="#fe9a41" align="center">
          <tbody>
            <tr align="center">
              <td bordercolor="#ffeddf" bgcolor="#ffeddf">地图名称</td>
              <td bordercolor="#ffeddf" bgcolor="#ffeddf">视频链接</td>
              <td bordercolor="#ffeddf" bgcolor="#ffeddf">更新时间</td>
            </tr>
            <tr v-for="(item, idx) in battlefieldJumpInfo" :key="idx" align="center">
              <td bordercolor="#ffeddf" bgcolor="#ffeddf">{{ item.map_name }}</td>
              <td bordercolor="#ffeddf" bgcolor="#ffeddf">
                <a :href="item.video_link" target="_blank" :title="item.video_link">
                  {{ item.video_link }}
                </a>
              </td>
              <td bordercolor="#ffeddf" bgcolor="#ffeddf">{{ item.update_time }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="content_bottom"></div>
    </div>
  </div>
</template>

<script setup>
const battlefieldJumpInfo = [
  { map_name: '修亚岛古战场遗迹', video_link: 'https://www.bilibili.com/video/BV1tT411m72o?p=1&vd_source=edb833f1b4a01344d38e7557c1902b40', update_time: '2023-01-16' },
  { map_name: '温兹德依古战场遗迹', video_link: 'https://www.bilibili.com/video/BV1tT411m72o?p=2&vd_source=edb833f1b4a01344d38e7557c1902b40', update_time: '2023-01-17' },
  { map_name: '布罗登古战场遗迹', video_link: 'https://www.bilibili.com/video/BV1tT411m72o?p=3&vd_source=edb833f1b4a01344d38e7557c1902b40', update_time: '2023-01-18' },
  { map_name: '地精岔口', video_link: 'https://www.bilibili.com/video/BV1tT411m72o?p=4&vd_source=edb833f1b4a01344d38e7557c1902b40', update_time: '2023-01-19' },
  { map_name: '索恩平原', video_link: 'https://www.bilibili.com/video/BV1tT411m72o?p=5&vd_source=edb833f1b4a01344d38e7557c1902b40', update_time: '2023-01-20' },
  { map_name: '原初的大地', video_link: 'https://www.bilibili.com/video/BV1tT411m72o?p=6&vd_source=edb833f1b4a01344d38e7557c1902b40', update_time: '2023-02-10' }
]
</script>

<style scoped lang="scss">
@import '@/styles/legacy/battlefield_jump.scss';
</style>
