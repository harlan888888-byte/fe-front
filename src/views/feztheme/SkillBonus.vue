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
        <table class="skill_table">
          <thead>
            <tr>
              <th>职业名称</th>
              <th>技能名称</th>
              <th>伤害加成</th>
              <th>备注</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(item, idx) in skillBonusList" :key="idx">
              <td>{{ item.job_name }}</td>
              <td>{{ item.skill_name }}</td>
              <td>{{ item.skill_damage }}</td>
              <td>{{ item.skill_notes }}</td>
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
