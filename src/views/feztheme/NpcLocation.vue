<template>
  <div class="main_content_div">
    <ul class="top_tab_div">
      <li class="this_li">NPC分布</li>
    </ul>

    <div class="content_div">
      <div class="content_tip">NPC位置 （数据更新于：2023年2月18日）</div>

      <table
        border="1"
        cellspacing="1"
        bordercolor="black"
        cellpadding="2"
        width="530"
        bgcolor="#ffeddf"
        align="center"
        class="npc_dist_table"
      >
        <tbody>
          <tr align="center">
            <th width="60">NPC</th>
            <td min-width="85" class="shizi_npc">贝因瓦特<img src="/static/img/feztheme/shizi_logo.png" /></td>
            <td min-width="85" class="loli_npc">亚兹鲁乌多<img src="/static/img/feztheme/loli_logo.png" /></td>
            <td min-width="85" class="laotou_npc">里贝尔巴古<img src="/static/img/feztheme/laotou_logo.png" /></td>
            <td min-width="85" class="nvwang_npc">纳茨倍利<img src="/static/img/feztheme/nvwang_logo.png" /></td>
            <td min-width="85" class="pizi_npc">
              伦瓦尔<img src="/static/img/feztheme/pizi_logo.png" style="width: 15px; height: 15px" />
            </td>
          </tr>

          <tr v-for="row in npcList" :key="row.npc">
            <td>{{ row.npc }}</td>
            <td v-for="(col, idx) in row.cols" :key="idx" :class="colCls[idx]">
              <template v-for="(line, i) in col.lines" :key="i">
                {{ line }}<br v-if="i < col.lines.length - 1" />
              </template>
            </td>
          </tr>

          <tr>
            <td colspan="6">以上数据更新于：2023年2月18日</td>
          </tr>
        </tbody>
      </table>

      <div class="content_bottom"></div>
    </div>
  </div>
</template>

<script setup>
const colCls = ['shizi_npc', 'loli_npc', 'laotou_npc', 'nvwang_npc', 'pizi_npc']

const npcList = [
  { npc: '总管', cols: [
    { lines: ['商业区[E:4]'] },
    { lines: ['商业街[E:4]'] },
    { lines: ['中心街[C:3]'] },
    { lines: ['中心街[F:5]'] },
    { lines: ['高级市街[D:7]'] }
  ] },
  { npc: '新手培训', cols: [
    { lines: ['商业区[E:4]'] },
    { lines: ['商业街[E:4]'] },
    { lines: ['中心街[C:3]'] },
    { lines: ['中心街[F:5]'] },
    { lines: ['高级市街[D:7]'] }
  ] },
  { npc: '罗伊任务', cols: [
    { lines: ['商业区[E:4]'] },
    { lines: ['商业街[E:4]'] },
    { lines: ['中心街[E:4]'] },
    { lines: ['中心街[F:5]'] },
    { lines: ['高级市街[D:7]'] }
  ] },
  { npc: '飞鸟', cols: [
    { lines: ['商业区[E:4]', '军管街[E:7]', '市民街[E:6]', '王城区[C:5]'] },
    { lines: ['商业街[E:4]', '军管街[B:3]', '居住区[E:6]'] },
    { lines: ['中心街[C:4]', '军管街[B:3]', '市民街[D:5]', '研究学区[D:4]'] },
    { lines: ['中心街[F:5]', '军管区[D:6]', '市民街[E:3]', '王城区[D:4]'] },
    { lines: ['高级市街[D:7]', '平民街[G:5]', '商业街[A:6]', '王城区[D:5]'] }
  ] },
  { npc: '职业', cols: [
    { lines: ['商业区[E:4]'] },
    { lines: ['商业街[E:4]'] },
    { lines: ['中心街[C:4]'] },
    { lines: ['中心街[F:5]'] },
    { lines: ['高级市街[D:6]'] }
  ] },
  { npc: '技能', cols: [
    { lines: ['商业区[E:4]'] },
    { lines: ['商业街[E:4]'] },
    { lines: ['中心街[C:4]'] },
    { lines: ['中心街[F:5]'] },
    { lines: ['高级市街[D:6]'] }
  ] },
  { npc: '饰品栏', cols: [
    { lines: ['商业区[E:4]'] },
    { lines: ['商业街[E:4]'] },
    { lines: ['中心街[C:4]'] },
    { lines: ['中心街[F:5]'] },
    { lines: ['高级市街[D:6]'] }
  ] },
  { npc: '直销', cols: [
    { lines: ['商业区[F:4]'] },
    { lines: ['商业街[E:4]'] },
    { lines: ['中心街[C:4]'] },
    { lines: ['中心街[F:5]'] },
    { lines: ['高级市街[D:6]'] }
  ] },
  { npc: '快递发件', cols: [
    { lines: ['商业区[F:4]'] },
    { lines: ['商业街[E:4]'] },
    { lines: ['中心街[C:4]'] },
    { lines: ['中心街[F:5]'] },
    { lines: ['高级市街[D:6]'] }
  ] },
  { npc: '快递收件', cols: [
    { lines: ['商业区[F:4]'] },
    { lines: ['商业街[E:4]'] },
    { lines: ['中心街[C:4]'] },
    { lines: ['中心街[F:5]'] },
    { lines: ['高级市街[D:6]'] }
  ] },
  { npc: '银行', cols: [
    { lines: ['商业区[F:4]'] },
    { lines: ['商业街[E:4]'] },
    { lines: ['中心街[C:4]'] },
    { lines: ['中心街[F:5]'] },
    { lines: ['高级市街[D:6]'] }
  ] },
  { npc: '道具店', cols: [
    { lines: ['商业区[F:4]'] },
    { lines: ['商业街[E:4]'] },
    { lines: ['中心街[B:5]'] },
    { lines: ['中心街[E:5]'] },
    { lines: ['高级市街[D:6]'] }
  ] },
  { npc: '特效专家', cols: [
    { lines: ['商业区[B:5]'] },
    { lines: ['商业街[E:4]'] },
    { lines: ['中心街[B:5]'] },
    { lines: ['中心街[E:5]'] },
    { lines: ['高级市街[D:6]'] }
  ] },
  { npc: '合成兽合成 QML', cols: [
    { lines: ['商业区[E:4]-安'] },
    { lines: ['商业街[E:5]-德尼斯'] },
    { lines: ['中心街[D:4]-穆伦'] },
    { lines: ['中心街[F:5]-琳达'] },
    { lines: ['高级市街[D:6]-巴妮'] }
  ] },
  { npc: '迷之箱 开箱', cols: [
    { lines: ['市民街[F:6]-塞西莉亚'] },
    { lines: ['居住区[D:6]-优梅'] },
    { lines: ['市民街[D:6]-菲利尔'] },
    { lines: ['市民街[E:3]-杰尼斯'] },
    { lines: ['商业区[A:6]-玛利娜'] }
  ] },
  { npc: '锻冶炼金店 炼金师', cols: [
    { lines: ['商业区[F:4]'] },
    { lines: ['居住区[E:6]'] },
    { lines: ['军管街[B:3]'] },
    { lines: ['市民街[E:4]'] },
    { lines: ['高级市街[D:6]'] }
  ] },
  { npc: '回收', cols: [
    { lines: ['商业区[F:4]'] },
    { lines: ['居住区[D:7]'] },
    { lines: ['中心街[C:5]'] },
    { lines: ['中心街[E:5]'] },
    { lines: ['商业街[A:6]'] }
  ] },
  { npc: '告示板', cols: [
    { lines: ['商业区[E:4]'] },
    { lines: ['商业街[E:4]'] },
    { lines: ['中心街[E:4]'] },
    { lines: ['中心街[D:5]'] },
    { lines: ['高级市街[D:7]'] }
  ] },
  { npc: '壶任务', cols: [
    { lines: ['商业区[E:4]-贾贝特'] },
    { lines: ['商业街[C:4]-贾阿德'] },
    { lines: ['中心街[C:4]-贾利格'] },
    { lines: ['中心街[F:5]-贾纳'] },
    { lines: ['高级市街[D:7]-贾儿'] }
  ] },
  { npc: '知识之使者', cols: [
    { lines: ['商业区[E:4]'] },
    { lines: ['商业街[E:4]'] },
    { lines: ['中心街[D:4]'] },
    { lines: ['中心街[F:5]'] },
    { lines: ['高级市街[D:7]'] }
  ] },
  { npc: '旅馆', cols: [
    { lines: ['商业区[F:4]'] },
    { lines: ['商业街[F:3]'] },
    { lines: ['中心街[D:4]'] },
    { lines: ['中心街[F:5]'] },
    { lines: ['高级市街[D:6]'] }
  ] },
  { npc: '回放', cols: [
    { lines: ['商业区[F:4]'] },
    { lines: ['商业街[E:5]'] },
    { lines: ['中心街[D:4]'] },
    { lines: ['中心街[D:4]'] },
    { lines: ['高级市街[C:5]'] }
  ] },
  { npc: '军需官', cols: [
    { lines: ['商业区[F:4]'] },
    { lines: ['商业街[E:4]'] },
    { lines: ['中心街[D:4]'] },
    { lines: ['中心街[D:4]'] },
    { lines: ['高级市街[D:7]'] }
  ] },
  { npc: '陶艺', cols: [
    { lines: ['商业区[E:3]'] },
    { lines: ['商业街[D:5]'] },
    { lines: ['中心街[D:5]'] },
    { lines: ['中心街[F:5]'] },
    { lines: ['高级市街[D:7]'] }
  ] },
  { npc: '部队', cols: [
    { lines: ['军管街[E:7]'] },
    { lines: ['军管区[C:5]'] },
    { lines: ['军管街[D:3]'] },
    { lines: ['军管区[D:6]'] },
    { lines: ['王城区[D:3]'] }
  ] },
  { npc: '称号', cols: [
    { lines: ['王城区[C:5]'] },
    { lines: ['军管区[C:4]'] },
    { lines: ['军管街[D:3]'] },
    { lines: ['军管区[D:6]'] },
    { lines: ['王城区[D:3]'] }
  ] },
  { npc: '大剑训练师-坡坡', cols: [
    { lines: ['军管街[E:7]'] },
    { lines: ['军管区[C:5]'] },
    { lines: ['军管街[B:3]'] },
    { lines: ['军管区[C:6]'] },
    { lines: ['平民街[F:5]'] }
  ] },
  { npc: '枪手训练师-阿奈特', cols: [
    { lines: ['军管街[E:7]'] },
    { lines: ['军管区[C:5]'] },
    { lines: ['军管街[C:3]'] },
    { lines: ['军管区[E:7]'] },
    { lines: ['平民街[F:5]'] }
  ] },
  { npc: '剑士训练师-克努特', cols: [
    { lines: ['军管街[E:7]'] },
    { lines: ['军管区[D:5]'] },
    { lines: ['军管街[C:3]'] },
    { lines: ['军管区[D:6]'] },
    { lines: ['平民街[G:5]'] }
  ] },
  { npc: '魔导器训练师-提奥奈拉', cols: [
    { lines: ['军管街[E:7]'] },
    { lines: ['军管区[C:5]'] },
    { lines: ['军管街[C:3]'] },
    { lines: ['军管区[E:7]'] },
    { lines: ['平民街[G:6]'] }
  ] },
  { npc: '拳师训练师-波尔克斯', cols: [
    { lines: ['军管街[E:7]'] },
    { lines: ['军管区[C:4]'] },
    { lines: ['军管街[B:3]'] },
    { lines: ['军管区[D:6]'] },
    { lines: ['平民街[F:5]'] }
  ] },
  { npc: '训练员', cols: [
    { lines: ['军管街[E:7]'] },
    { lines: ['军管区[C:4]'] },
    { lines: ['军管街[B:3]'] },
    { lines: ['军管区[D:6]'] },
    { lines: ['平民街[F:5]'] }
  ] },
  { npc: '房间', cols: [
    { lines: ['军管街[E:7]'] },
    { lines: ['军管区[C:4]'] },
    { lines: ['军管街[C:3]'] },
    { lines: ['军管区[D:6]'] },
    { lines: ['平民街[F:5]'] }
  ] },
  { npc: '特殊交换(完成之证等)', cols: [
    { lines: ['王城区[C:5]'] },
    { lines: ['王城区[C:6]'] },
    { lines: ['研究学区[D:4]'] },
    { lines: ['王城区[D:5]'] },
    { lines: ['王城区[D:4]'] }
  ] },
  { npc: '序列号', cols: [
    { lines: ['王城区[C:5]'] },
    { lines: ['王城区[C:6]'] },
    { lines: ['研究学区[D:4]'] },
    { lines: ['王城区[D:5]'] },
    { lines: ['王城区[D:4]'] }
  ] },
  { npc: '介绍信受理处', cols: [
    { lines: ['王城区[C:5]'] },
    { lines: ['王城区[C:6]'] },
    { lines: ['研究学区[D:4]'] },
    { lines: ['王城区[D:5]'] },
    { lines: ['王城区[D:4]'] }
  ] }
]
</script>

<style scoped lang="scss">
@import '@/styles/legacy/npclocation.scss';
</style>
