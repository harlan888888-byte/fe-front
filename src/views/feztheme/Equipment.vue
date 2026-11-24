<template>
  <div class="main_content_div">
    <ul class="top_tab_div">
      <li
        v-for="tab in tabs"
        :key="tab.id"
        :id="tab.id"
        :class="{ this_li: activeTab === tab.id }"
        @click="activeTab = tab.id"
      >{{ tab.label }}</li>
    </ul>

    <div class="content_div">
      <div class="content_tip">重要装备掉落 （数据更新于：2023年3月1日）</div>

      <template v-for="cat in visibleCategories" :key="cat.key">
        <div class="title_text">{{ cat.label }}装备</div>
        <div class="table">
          <table
            width="400"
            border="1"
            cellpadding="0"
            cellspacing="1"
            bordercolor="rgb(254, 154, 65)"
            bgcolor="#ffeddf"
            style="border-color: rgb(254, 154, 65)"
          >
            <tbody>
              <tr>
                <th>装备名称</th>
                <th>可穿戴等级</th>
                <th>可掉落装备的怪物</th>
              </tr>
              <tr v-for="(item, i) in cat.items" :key="i">
                <td>{{ item.name }}</td>
                <td>{{ item.level }}</td>
                <td>{{ item.monster }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </template>

      <div class="content_bottom"></div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const tabs = [
  { id: 'all', label: '装备掉落总览' },
  { id: 'man_common', label: '男通用' },
  { id: 'woman_common', label: '女通用' },
  { id: 'man_warrior', label: '男战士' },
  { id: 'woman_warrior', label: '女战士' },
  { id: 'man_ranger', label: '男游侠' },
  { id: 'woman_ranger', label: '女游侠' },
  { id: 'man_master', label: '男法师' },
  { id: 'woman_master', label: '女法师' }
]

const activeTab = ref('all')

const categories = {
  man_common: {
    label: '男通用',
    items: [
      { name: '领主头冠', level: '21级', monster: '21级妖鬼' },
      { name: '领主上衣', level: '21级', monster: '21级兽人传令兵' },
      { name: '领主宽松裤', level: '21级', monster: '21级兽人巫师' },
      { name: '领主长靴', level: '21级', monster: '21级兽人袭击者' },
      { name: '叛逆头冠', level: '40级', monster: '44级亡魂' },
      { name: '叛逆紧身衣', level: '40级', monster: '44级兽人公爵' },
      { name: '叛逆宽松裤', level: '40级', monster: '44级兽人候爵' },
      { name: '叛逆长靴', level: '40级', monster: '44级兽人伯爵' }
    ]
  },
  woman_common: {
    label: '女通用',
    items: [
      { name: '镶边上衣', level: '21级', monster: '21级兽人传令兵' },
      { name: '镶边短裙', level: '21级', monster: '21级兽人巫师' },
      { name: '珐琅鞋', level: '21级', monster: '21级兽人袭击者' },
      { name: '女佣发饰', level: '40级', monster: '44级亡魂' },
      { name: '女佣上衣', level: '40级', monster: '44级兽人公爵' },
      { name: '女佣短裙', level: '40级', monster: '44级兽人候爵' },
      { name: '女佣长靴', level: '40级', monster: '44级兽人伯爵' }
    ]
  },
  man_warrior: {
    label: '男战士',
    items: [
      { name: '黑之头盔', level: '27级', monster: '27级兽人传令兵' },
      { name: '黑之胸铠', level: '30级', monster: '30级鸟人枪兵' },
      { name: '传奇头盔', level: '30级', monster: '27级鸟人枪兵' },
      { name: '传奇胸铠', level: '32级', monster: '29级鸟人枪兵' },
      { name: '传奇手套', level: '31级', monster: '28级鸟人枪兵' },
      { name: '传奇腰铠', level: '32级', monster: '29级鸟人枪兵' },
      { name: '传奇长靴', level: '34级', monster: '31级鸟人枪兵' },
      { name: '火焰胸铠', level: '34级', monster: '36级男爵、子爵' },
      { name: '豪杰成套', level: '40级', monster: '40级兽人男爵' }
    ]
  },
  woman_warrior: {
    label: '女战士',
    items: [
      { name: '淡紫头盔', level: '25级', monster: '25级兽人传令兵' },
      { name: '古典铠', level: '30级', monster: '30级鸟人枪兵' },
      { name: '猎犬头盔', level: '30级', monster: '27级鸟人枪兵' },
      { name: '猎犬紧身铠', level: '33级', monster: '30级鸟人枪兵' },
      { name: '猎犬手套', level: '31级', monster: '28级鸟人枪兵' },
      { name: '猎犬束腰', level: '32级', monster: '29级鸟人枪兵' },
      { name: '猎犬鞋', level: '34级', monster: '29级鸟人公主' },
      { name: '淑女护甲', level: '36级', monster: '36级男爵、子爵' },
      { name: '女杰成套', level: '40级', monster: '40级兽人子爵' }
    ]
  },
  man_ranger: {
    label: '男游侠',
    items: [
      { name: '皮革头巾', level: '27级', monster: '27级兽人袭击者' },
      { name: '单色头箍', level: '29级', monster: '28级兽人巫师' },
      { name: '皮铠', level: '30级', monster: '30级鸟人游侠' },
      { name: '隐密头盔', level: '30级', monster: '27级鸟人游侠' },
      { name: '隐密胸甲', level: '33级', monster: '30级鸟人游侠' },
      { name: '隐密护手', level: '31级', monster: '28级鸟人游侠' },
      { name: '隐密护腿', level: '32级', monster: '29级鸟人游侠' },
      { name: '隐密鞋', level: '34级', monster: '30、31级鸟人游侠' },
      { name: '弓兵胸铠', level: '36级', monster: '36级男爵、子爵' },
      { name: '忍者成套', level: '40级', monster: '40级兽人伯爵' }
    ]
  },
  woman_ranger: {
    label: '女游侠',
    items: [
      { name: '皮头带', level: '27级', monster: '27级兽人袭击者' },
      { name: '单调头带', level: '29级', monster: '28级兽人巫师' },
      { name: '皮铠', level: '30级', monster: '30级鸟人游侠' },
      { name: '挑战者头盔', level: '30级', monster: '27级鸟人游侠' },
      { name: '挑战者夹克', level: '33级', monster: '30级鸟人游侠' },
      { name: '挑战者手套', level: '31级', monster: '28级鸟人游侠' },
      { name: '挑战者短裤', level: '32级', monster: '29级鸟人游侠' },
      { name: '挑战者长靴', level: '34级', monster: '30、31级鸟人游侠' },
      { name: '游侠上衣', level: '36级', monster: '36级男爵、子爵' },
      { name: '静寂成套', level: '40级', monster: '40级狮鹫掉落' }
    ]
  },
  man_master: {
    label: '男法师',
    items: [
      { name: '贤者伊头罩', level: '30级', monster: '31级山女神' },
      { name: '贤者手套', level: '31级', monster: '31级山女神' },
      { name: '祈祷胸铠', level: '30级', monster: '30级鸟人公主' },
      { name: '邪恶法衣', level: '33级', monster: '30级鸟人公主' },
      { name: '邪恶手套', level: '31级', monster: '28级鸟人枪兵' },
      { name: '邪恶锁甲', level: '31级', monster: '29级鸟人公主' },
      { name: '邪恶鞋', level: '34级', monster: '28级鸟人枪兵' },
      { name: '混沌长袍', level: '36级', monster: '36级鸟人公主' },
      { name: '神圣头罩', level: '40级', monster: '38级兽人男爵' },
      { name: '神圣束腰衣', level: '40级', monster: '32级山女神' },
      { name: '神圣手套', level: '40级', monster: '38级兽人伯爵' },
      { name: '神圣护腿', level: '40级', monster: '32级山女神' },
      { name: '神圣长靴', level: '40级', monster: '32级山女神' }
    ]
  },
  woman_master: {
    label: '女法师',
    items: [
      { name: '黑之长袍', level: '30级', monster: '30级鸟人公主' },
      { name: '主教帽', level: '30级', monster: '32级鸟人公主' },
      { name: '主教束腰衣', level: '33级', monster: '30级鸟人公主' },
      { name: '主教手套', level: '31级', monster: '32级鸟人公主' },
      { name: '主教紧身裤', level: '32级', monster: '29级鸟人公主' },
      { name: '主教长靴', level: '32级', monster: '29级鸟人公主' },
      { name: '德鲁伊披肩', level: '30级', monster: '谜之箱、36级鸟人公主' },
      { name: '大天使手套', level: '40级', monster: '38级兽人伯爵' },
      { name: '大天使帽', level: '40级', monster: '38级兽人男爵' },
      { name: '女神圣套', level: '40级', monster: '33级山女神' }
    ]
  }
}

const visibleCategories = computed(() => {
  if (activeTab.value === 'all') {
    return Object.keys(categories).map((key) => ({ key, ...categories[key] }))
  }
  return [{ key: activeTab.value, ...categories[activeTab.value] }]
})
</script>

<style scoped lang="scss">
@import '@/styles/legacy/equipment.scss';
</style>
