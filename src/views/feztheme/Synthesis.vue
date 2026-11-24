<template>
  <div class="main_content_div synthesis_page">
    <ul class="top_tab_div">
      <li class="this_li">道具合成</li>
    </ul>

    <div class="content_div">
      <div class="content_tip">道具合成表 （数据更新于：2024年3月13日）</div>

      <table border="1" cellspacing="1" bordercolor="black" cellpadding="2" width="1100" bgcolor="#ffeddf" align="center">
        <tbody>
          <tr align="center">
            <th width="60" class="t_type">类别</th>
            <th min-width="100" class="t_before">所需道具</th>
            <th min-width="100" class="t_after">产出道具</th>
            <th min-width="100" class="t_notes">道具说明</th>
            <th min-width="100" class="t_npc">NPC</th>
          </tr>
          <tr v-for="(item, idx) in synthesisList" :key="idx">
            <td class="t_type">{{ item.type }}</td>
            <td class="t_before">{{ item.before }}</td>
            <td class="t_after">{{ item.after }}</td>
            <td class="t_notes">{{ item.notes }}</td>
            <td class="t_npc">{{ item.npc }}</td>
          </tr>
        </tbody>
      </table>

      <div class="table_notes">"莫尔塔的银剪"、"诺娜的银线"、"卡沛拉的水"以及各种"强化石"均可在首都道具店购买。</div>

      <div class="content_tip">其他合成 （数据更新于：2024年3月13日）</div>

      <div class="qml_div">
        <div class="q_tips">QML合成</div>
        <div class="q_notes">首次合成需要把《炼金的秘法》交给女仆NPC，
          然后再把合成道具（ 野兽之血 x 1 + 卡沛拉的水 x 1 ）给她，对话后将会获得"合成兽之血"。<br>
          背包里携带着"合成兽之血"即可在战场上召唤QML，召唤后会消耗一个"合成兽之血"。<br>
          每人同时最多只能拥有一个"合成兽之血"（包括背包和仓库），在上一个使用完之前，不可再合成。<br>
          PS：《炼金的秘法》刷"侏儒"系怪物有概率爆出，
          建议刷35级以上的怪会更容易出，"侏儒"系怪物所在位置可在<a href="/monster" target="_blank">野怪分布</a>中搜索；<br>
          各国女仆npc的名字和所在位置，请查看<a href="/npclocation" target="_blank">NPC分布</a>；<br>
          "野兽之血"可通过 刷"犬"系怪物爆出、在首都"总管"处用新兵点兑换、与其他玩家交易等方式获得。
        </div>
      </div>

      <div class="content_bottom"></div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import request from '@/utils/request'

const synthesisList = ref([])

const getSynthesis = async () => {
  try {
    const res = await request.post('/synthesis/get_synthesis', {})
    const data = res.data
    if (Array.isArray(data)) {
      synthesisList.value = data
    }
  } catch (e) {
    // ignore
  }
}

onMounted(() => {
  getSynthesis()
})
</script>

<style scoped lang="scss">
@import '@/styles/legacy/synthesis.scss';
</style>
