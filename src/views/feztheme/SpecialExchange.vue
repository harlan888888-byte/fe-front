<template>
  <div class="main_content_div">
    <ul class="top_tab_div">
      <li
        v-for="tab in tabs"
        :key="tab.id"
        :id="tab.id"
        :class="{ this_li: activeTab === tab.id }"
        @click="activeTab = tab.id"
      >{{ tab.name }}</li>
    </ul>

    <div class="content_div">
      <div class="content_tip">NPC&位置</div>
      <div class="content_children exchange_npc">
        {{ currentTab.npcText }}
      </div>

      <div class="content_tip">证书获得条件</div>
      <div class="content_children how_get">
        {{ currentTab.howGetText }}
      </div>

      <div class="content_tip">可兑换装备</div>
      <div class="content_children exchange_props">
        <div class="weapon_list"></div>
        <div class="title_text">装备预览</div>
        <div class="weapon_item">
          <template v-if="activeTab === 'wczz'">
            <div>下面所有的装备中，只有墨镜和星形眼镜能交易，其他都不能</div>
            <div v-for="(weapon, idx) in wczzWeapons" :key="idx" class="the_weapon">
              <img :src="weapon.img" alt="">
              <p>{{ weapon.name }}</p>
            </div>
          </template>
          <template v-else>
            {{ currentTab.weaponText }}
          </template>
        </div>
      </div>

      <div class="content_bottom"></div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const activeTab = ref('wczz')

const npcText = '各个国家的"特殊交换"NPC位置具体可在"游戏系统"-"NPC分布"中查找'

const tabs = [
  { id: 'wczz', name: '完成之证', npcText, howGetText: '需要新兵点达到2000，然后在首都总管处兑换', weaponText: '' },
  { id: 'lzzz', name: '历战之证', npcText, howGetText: '不详', weaponText: '不详' },
  { id: 'jxzz', name: '继续之证', npcText, howGetText: '不详', weaponText: '不详' },
  { id: 'jdzz', name: '激斗之证', npcText, howGetText: '不详', weaponText: '不详' }
]

const currentTab = computed(() => tabs.find(t => t.id === activeTab.value) || tabs[0])

const wczzWeapons = [
  { img: '/static/img/special_exchange/wczz/gryj.png', name: '工人眼镜' },
  { img: '/static/img/special_exchange/wczz/kzmg.png', name: '口中玫瑰' },
  { img: '/static/img/special_exchange/wczz/mgts.png', name: '玫瑰头饰' },
  { img: '/static/img/special_exchange/wczz/tdgh.png', name: '头戴光环' },
  { img: '/static/img/special_exchange/wczz/mj.png', name: '墨镜' },
  { img: '/static/img/special_exchange/wczz/xxyj.png', name: '星形眼镜' },
  { img: '/static/img/special_exchange/wczz/ysyj.png', name: '音速眼镜' },
  { img: '/static/img/special_exchange/wczz/hyyj.png', name: '狐月眼镜' },
  { img: '/static/img/special_exchange/wczz/qttk.png', name: '晴天头盔' },
  { img: '/static/img/special_exchange/wczz/qttj.png', name: '晴天头巾' },
  { img: '/static/img/special_exchange/wczz/mytk.png', name: '梅雨头盔' },
  { img: '/static/img/special_exchange/wczz/mytj.png', name: '梅雨头巾' },
  { img: '/static/img/special_exchange/wczz/jles.png', name: '精灵耳饰' },
  { img: '/static/img/special_exchange/wczz/hjgm.png', name: '黄金国帽' },
  { img: '/static/img/special_exchange/wczz/gzwg.png', name: '公主王冠' },
  { img: '/static/img/special_exchange/wczz/jrtkh.png', name: '巨人头盔红' },
  { img: '/static/img/special_exchange/wczz/jrtkc.png', name: '巨人头盔苍' },
  { img: '/static/img/special_exchange/wczz/qstkh.png', name: '骑士头盔红' },
  { img: '/static/img/special_exchange/wczz/qstkc.png', name: '骑士头盔苍' },
  { img: '/static/img/special_exchange/wczz/slth.png', name: '死灵头红' },
  { img: '/static/img/special_exchange/wczz/sltc.png', name: '死灵头苍' },
  { img: '/static/img/special_exchange/wczz/dyz.png', name: '单眼罩' }
]
</script>

<style scoped lang="scss">
@import '@/styles/legacy/special_exchange.scss';
</style>
