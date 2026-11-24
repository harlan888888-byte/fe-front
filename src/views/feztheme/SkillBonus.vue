<template>
  <div class="main_content_div">
    <ul class="top_tab_div">
      <li class="this_li">技能伤害加成</li>
    </ul>

    <div class="content_div">
      <div class="content_tip">技能伤害加成数据 （持续更新中... 2026/1/5）</div>
      <div class="content_notes">以下数据均为校长亲测，若数据有误或者有知道其他技能加成的靓仔靓女也可以给校长留言噢~感谢大家！</div>
      <div class="content_skill_notes">（PS：以下伤害为满级技能对单目标的加成，如果命中多个目标则（单个技能加成x目标数量）<br>加成伤害属于隐性数据，在战场结束后才能查看伤害总量）</div>
      <div class="table_content">
        <table border="1" cellpadding="0" cellspacing="1" bordercolor="#fff8f2" bgcolor="#fe9a41" align="center">
          <tbody>
            <tr align="center">
              <td bordercolor="#ffeddf" bgcolor="#ffeddf">职业名称</td>
              <td bordercolor="#ffeddf" bgcolor="#ffeddf">技能名称</td>
              <td bordercolor="#ffeddf" bgcolor="#ffeddf">伤害加成</td>
              <td bordercolor="#ffeddf" bgcolor="#ffeddf">备注</td>
            </tr>
            <tr v-for="(item, idx) in skillBonusList" :key="idx" align="center">
              <td bordercolor="#ffeddf" bgcolor="#ffeddf">{{ item.job_name }}</td>
              <td bordercolor="#ffeddf" bgcolor="#ffeddf">{{ item.skill_name }}</td>
              <td bordercolor="#ffeddf" bgcolor="#ffeddf">{{ item.skill_damage }}</td>
              <td bordercolor="#ffeddf" bgcolor="#ffeddf">{{ item.skill_notes }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="content_bottom"></div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import request from '@/utils/request'

const skillBonusList = ref([])

const getSkillBonus = async () => {
  try {
    const res = await request.post('/skill_bonus/get_skill_bonus', {})
    const data = res.data
    if (Array.isArray(data)) {
      skillBonusList.value = data
    }
  } catch (e) {
    // ignore
  }
}

onMounted(() => {
  getSkillBonus()
})
</script>

<style scoped lang="scss">
@import '@/styles/legacy/skill_bonus.scss';
</style>
