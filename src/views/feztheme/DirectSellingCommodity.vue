<template>
  <div class="main_content_div">
    <ul class="top_tab_div">
      <li class="this_li">本期直销（{{ currentPeriod }}期)</li>
    </ul>

    <div class="content_div">
      <div class="content_tip">直销商品</div>
      <div class="commodity_show content_children">
        <div class="title_text">装备总览（若下图没有装备，则该国家未开启直销商店）</div>
        <div class="commodity_show_text">
          <div class="the_img">
            <div>
              <img src="/static/img/direct_selling/common/null.png" alt="">
            </div>
            <p>（<span style="color: red;">纳茨瓦国</span>）本期直销装备</p>
          </div>

          <div class="the_img">
            <div>
              <img src="/static/img/direct_selling/20230424/ksdly.png" alt="">
            </div>
            <p>（<span style="color: #46c130;">卡萨多利亚国</span>）本期直销装备</p>
          </div>

          <div class="the_img">
            <div>
              <img src="/static/img/direct_selling/common/null.png" alt="">
            </div>
            <p>（<span style="color: blue;">埃索度国</span>）本期直销装备</p>
          </div>

          <div class="the_img">
            <div>
              <img src="/static/img/direct_selling/common/null.png" alt="">
            </div>
            <p>（<span style="color: #fcc602;">霍尔丁国</span>）本期直销装备</p>
          </div>

          <div class="the_img">
            <div>
              <img src="/static/img/direct_selling/common/null.png" alt="">
            </div>
            <p>（<span style="color: #d100d1;">盖布兰德国</span>）本期直销装备</p>
          </div>
        </div>
      </div>

      <div class="title_text">装备详情</div>
      <div class="table_content content_children">
        <p style="margin-bottom: 15px;display: block;">根据上图国家，从左到右，依次展示；根据装备图从左到右，从上到下依次展示装备信息</p>
        <table class="ds_table" border="1" cellpadding="0" cellspacing="1" bordercolor="#fff8f2" bgcolor="#fe9a41">
          <tbody>
            <tr align="center">
              <td bordercolor="#ffeddf" bgcolor="#ffeddf">装备名称</td>
              <td bordercolor="#ffeddf" bgcolor="#ffeddf">种类</td>
              <td bordercolor="#ffeddf" bgcolor="#ffeddf">装备级别</td>
              <td bordercolor="#ffeddf" bgcolor="#ffeddf">装备职业</td>
              <td bordercolor="#ffeddf" bgcolor="#ffeddf">装备性别</td>
              <td bordercolor="#ffeddf" bgcolor="#ffeddf">能力值</td>
              <td bordercolor="#ffeddf" bgcolor="#ffeddf">能力上限/强化回数</td>
              <td bordercolor="#ffeddf" bgcolor="#ffeddf">强化空间</td>
              <td bordercolor="#ffeddf" bgcolor="#ffeddf">强化空间上限/强化回数</td>
              <td bordercolor="#ffeddf" bgcolor="#ffeddf">商品价格（金币 + 星石）</td>
              <td bordercolor="#ffeddf" bgcolor="#ffeddf">耐久度</td>
              <td bordercolor="#ffeddf" bgcolor="#ffeddf">所属国家</td>
            </tr>
            <tr v-for="(item, idx) in commodityList" :key="idx" align="center">
              <td bordercolor="#ffeddf" bgcolor="#ffeddf">{{ item.commodity_name }}</td>
              <td bordercolor="#ffeddf" bgcolor="#ffeddf">{{ item.commodity_type }}</td>
              <td bordercolor="#ffeddf" bgcolor="#ffeddf">{{ item.commodity_grade }}</td>
              <td bordercolor="#ffeddf" bgcolor="#ffeddf">{{ item.commodity_job }}</td>
              <td bordercolor="#ffeddf" bgcolor="#ffeddf">{{ item.commodity_sex }}</td>
              <td bordercolor="#ffeddf" bgcolor="#ffeddf">{{ item.commodity_state }}</td>
              <td bordercolor="#ffeddf" bgcolor="#ffeddf">{{ item.commodity_state_max }} / {{ item.commodity_state_num }}</td>
              <td bordercolor="#ffeddf" bgcolor="#ffeddf">{{ item.commodity_space }}</td>
              <td bordercolor="#ffeddf" bgcolor="#ffeddf">{{ item.commodity_space_max }} / {{ item.commodity_space_num }}</td>
              <td bordercolor="#ffeddf" bgcolor="#ffeddf">{{ item.commodity_price }}</td>
              <td bordercolor="#ffeddf" bgcolor="#ffeddf">{{ item.commodity_durability }}</td>
              <td bordercolor="#ffeddf" bgcolor="#ffeddf">
                <font :color="getCountryColor(item.commodity_country)">{{ item.commodity_country }}</font>
              </td>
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

const currentPeriod = '20230424'
const commodityList = ref([])

const getCountryColor = (country) => {
  switch (country) {
    case '纳茨瓦': return 'red'
    case '卡萨多利亚': return '#46c130'
    case '埃索度': return 'blue'
    case '霍尔丁': return '#fcc602'
    case '盖布兰德': return '#d100d1'
    default: return 'black'
  }
}

const getCommodityData = async (updateTime) => {
  try {
    const res = await request.post('/direct_selling/get_direct_selling', { update_time: updateTime })
    const data = res.data
    if (Array.isArray(data)) {
      commodityList.value = data
    }
  } catch (e) {
    // ignore
  }
}

onMounted(() => {
  getCommodityData(currentPeriod)
})
</script>

<style scoped lang="scss">
@import '@/styles/legacy/direct_selling_commodity.scss';
</style>
