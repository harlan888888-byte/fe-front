<template>
  <div class="main_content_div">
    <ul class="top_tab_div">
      <li
        v-for="monster in monsters"
        :key="monster.id"
        :id="monster.id"
        :class="{ this_li: activeMonster === monster.id }"
        @click="activeMonster = monster.id"
      >{{ monster.tabName }}</li>
    </ul>

    <div class="content_div">
      <div class="content_tip">怪物图鉴 - {{ currentMonster.tabName }}</div>

      <template v-if="currentMonster.type === 'normal'">
        <div class="monster_card">
          <div class="monster_row">
            <div class="monster_label">{{ currentMonster.name }}</div>
            <div class="monster_media">
              <el-image
                class="monster_img"
                :src="currentMonster.img"
                :preview-src-list="[currentMonster.img]"
                preview-teleported
                hide-on-click-modal
                fit="contain"
              />
            </div>
          </div>
          <div class="monster_row">
            <div class="monster_label">掉落品</div>
            <div class="monster_value">{{ currentMonster.drops }}</div>
          </div>
          <div class="monster_row">
            <div class="monster_label">系列怪物</div>
            <div class="monster_value">{{ currentMonster.series.filter(Boolean).join(' / ') }}</div>
          </div>
        </div>
      </template>

      <template v-else>
        <div class="boss_hint">BOSS数据持续更新ing...</div>
        <div v-for="(boss, idx) in currentMonster.bosses" :key="idx" class="monster_card boss_card">
          <div class="boss_title">{{ boss.name }}</div>
          <div class="boss_media">
            <el-image
              class="boss_img"
              :src="boss.img"
              :preview-src-list="[boss.img]"
              preview-teleported
              hide-on-click-modal
              fit="contain"
            />
          </div>
          <div class="boss_text">
            <span v-for="(line, lineIdx) in boss.lines" :key="lineIdx">
              {{ line }}<br v-if="lineIdx < boss.lines.length - 1">
            </span>
          </div>
        </div>
      </template>

      <div class="content_bottom"></div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const activeMonster = ref('zhizhu')

const monsters = [
  {
    id: 'zhizhu',
    tabName: '蜘蛛',
    type: 'normal',
    name: '蜘蛛',
    img: '/static/img/monster_atlas/zhizhu.png',
    drops: '香草/肉片/三叶草',
    series: ['毒蜘蛛', '大毒蜘蛛', '粘液毒蜘蛛', '毒蜘蛛王']
  },
  {
    id: 'dijing',
    tabName: '地精/侏儒',
    type: 'normal',
    name: '地精/侏儒',
    img: '/static/img/monster_atlas/dijing.png',
    drops: '肉片/炼金的秘法/面包/低效精力剂/地精之书',
    series: ['地精新兵', '地精盗贼', '地精守卫', '地精法师', '地精首领', '', '侏儒', '侏儒游侠', '侏儒战士', '侏儒法师', '侏儒领主']
  },
  {
    id: 'niaoren',
    tabName: '鸟人',
    type: 'normal',
    name: '鸟人',
    img: '/static/img/monster_atlas/niaoren.png',
    drops: '鸟人的羽毛/迷之箱/低效精力剂/蜂蜜',
    series: ['鸟人新兵', '鸟人', '鸟人游侠', '鸟人枪兵', '鸟人驭手', '鸟人公主']
  },
  {
    id: 'shouren',
    tabName: '兽人',
    type: 'normal',
    name: '兽人',
    img: '/static/img/monster_atlas/shouren.png',
    drops: '培根/奶酪',
    series: ['兽人传令兵', '兽人步兵', '兽人袭击者', '兽人巫师', '兽人酋长']
  },
  {
    id: 'baishouren',
    tabName: '白兽人',
    type: 'normal',
    name: '白兽人',
    img: '/static/img/monster_atlas/baishouren.png',
    drops: '培根/奶酪',
    series: ['兽人男爵', '兽人子爵', '兽人伯爵', '兽人侯爵', '兽人公爵']
  },
  {
    id: 'yaojing',
    tabName: '妖精',
    type: 'normal',
    name: '妖精',
    img: '/static/img/monster_atlas/yaojing.png',
    drops: '苹果/低速再生药',
    series: ['树妖', '泉女神', '河女神', '山女神', '海女神']
  },
  {
    id: 'busizu',
    tabName: '不死族',
    type: 'normal',
    name: '不死族',
    img: '/static/img/monster_atlas/busizu.png',
    drops: '龙之魂/苹果',
    series: [
      '僵尸', '骷髅士兵', '骷髅战士', '骷髅领主', '食尸鬼', '',
      '骸骨士兵', '骸骨盗贼', '骸骨猎人', '骸骨战士', '骸骨领主', '',
      '妖鬼', '幽灵士兵', '幽灵盗贼', '幽灵猎人', '幽灵战士', '幽灵领主', '',
      '尸妖', '亡灵士兵', '亡灵盗贼', '亡灵猎人', '亡灵战士', '亡灵领主', '',
      '亡魂', '巫妖'
    ]
  },
  {
    id: 'xiyi',
    tabName: '蜥蜴',
    type: 'normal',
    name: '蜥蜴',
    img: '/static/img/monster_atlas/xiyi.png',
    drops: '牛排/培根/迷之箱',
    series: ['冰蜥蜴', '火蜥蜴', '沙罗曼蛇', '雷蜥蜴', '石化蜥蜴']
  },
  {
    id: 'quan',
    tabName: '犬',
    type: 'normal',
    name: '犬',
    img: '/static/img/monster_atlas/quan.png',
    drops: '野兽之血/肉片',
    series: ['鸟人诈骗者', '暗黑野兽', '地域犬', '冥犬']
  },
  {
    id: 'shijiu',
    tabName: '狮鹫',
    type: 'normal',
    name: '狮鹫',
    img: '/static/img/monster_atlas/shijiu.png',
    drops: '牛排',
    series: ['狮鹫', '狮鹫王']
  },
  {
    id: 'boss',
    tabName: 'BOSS',
    type: 'boss',
    bosses: [
      {
        name: '巫妖王',
        img: '/static/img/monster_atlas/wyw.png',
        lines: [
          '出现时间（游戏内的时间）：20时-04时',
          '',
          '分布位置：亚克吐鲁斯陨石遗迹[B,3]、[B,7]、[G,7]这三块区域随机出现1-3只。',
          '',
          '寻找技巧：每块区域最多存在5只巫妖（包括巫妖王），若该区域达到5只巫妖并且也没出现巫妖王，即可前往下一个区域寻找，寻找巫妖王的过程中往往会遇到很多高级的野怪，所以尽量贴着边边的墙进行寻找。',
          '',
          '击杀奖励：固定获得金币和经验各6万左右，还有机会获得龙之魂或苹果。',
          '',
          '（新兵升级好伙伴）'
        ]
      },
      {
        name: '一亿年前的正太',
        img: '/static/img/monster_atlas/yynqdzt.png',
        lines: [
          '出现时间（游戏内的时间）：08时-16时',
          '',
          '分布位置：原初的大地，该地图的中心位置附近。',
          '',
          '战斗机巧：单刷：可用弓把boss吸引到城堡附近，然后一直普攻、上毒、上火等异常状态，然后一直绕着城堡秦皇绕柱，一边拉一边打，大概一个小时左右能搞定，建议多带蓝药；群殴：干就完了！',
          '',
          '击杀奖励：校长暂时打过两次，一次含泪拿了10w经验然后没别的，另一次则是含泪拿了5金币+一个野兽之血（我比较脸黑），但一般人能出地精头！',
          '',
          '（让我看看谁还没出过地精头，噢！原来是我自己- -、）'
        ]
      },
      {
        name: '正太之眼',
        img: '/static/img/monster_atlas/ztzy.png',
        lines: [
          '出现时间（游戏内的时间）：20时-04时',
          '',
          '分布位置：原初的大地，该地图的中心位置附近。',
          '',
          '战斗机巧：打法跟打"一亿年前的正太"一样，不过正太之眼的移动速度比一亿年前的正太要快，所以难度稍微大一点。',
          '',
          '击杀奖励：一般都是出武器，国器等等',
          '',
          '（冲冲冲）'
        ]
      },
      {
        name: '重生冰龙',
        img: '/static/img/monster_atlas/csbl.png',
        lines: [
          '出现时间（游戏内的时间）：08时-16时',
          '',
          '分布位置：原初的大地，该地图的中心位置附近。',
          '',
          '战斗机巧：用弓拖到水晶附近，然后卡着水晶就能无伤打冰龙',
          '',
          '击杀奖励：奇异的碎片、龙之魂等等（用来首都找知识使者兑换称号"原初的守护者"）',
          '',
          '（快来成为下一个原初守护者吧！）'
        ]
      },
      {
        name: '龙之骨',
        img: '/static/img/monster_atlas/lzg.png',
        lines: [
          '出现时间（游戏内的时间）：20时-04时',
          '',
          '分布位置：原初的大地，该地图的中心位置附近。',
          '',
          '战斗机巧：就是硬刚，因为龙之骨不会移动（校长暂时还没打过）',
          '',
          '击杀奖励：不详',
          '',
          '（知道关于龙之骨的老板们可以留言告诉我呀~）'
        ]
      }
    ]
  }
]

const currentMonster = computed(() => monsters.find(m => m.id === activeMonster.value) || monsters[0])
</script>

<style scoped lang="scss">
@import '@/styles/legacy/monster_atlas.scss';
</style>
