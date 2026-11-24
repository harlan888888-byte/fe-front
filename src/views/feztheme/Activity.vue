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
      <!-- 兔年活动 -->
      <div v-if="activeTab === 'activity1'">
        <div class="content_tip">活动时间</div>
        <div class="content_children activity_time">
          活动开始时间：2023年1月10日<br /><br />
          活动结束时间：已结束
        </div>

        <div class="content_tip">NPC&amp;位置</div>
        <div class="content_children activity_npc">
          <div class="npc_list">
            <div class="the_npc">
              <img src="/static/img/activity/tunian_230110/npc_1.png" alt="" />
              <p>NPC：节日兑换员</p>
              <p>位置：格鲁姆游技场[D:5]</p>
            </div>
            <div class="the_npc">
              <img src="/static/img/activity/tunian_230110/npc_2.png" alt="" />
              <p>NPC：节日特别训练师</p>
              <p>位置：格鲁姆游技场[D:5]</p>
            </div>
          </div>
        </div>

        <div class="content_tip">活动内容</div>
        <div class="content_children activity_introduction">
          <div class="title_text">活动介绍</div>
          <div class="introduction">
            兔年武器制作活动重新开启<br /><br />
            玩家可以在维纳尔岛的格鲁姆游技场找到节日特别训练员及节日兑换员(坐标D5)<br /><br />
            通过道具店购买的兔子娃娃以及特别活动训练员任务得到的萝卜萝卜<br /><br />
            可以在节日兑换员处交换兔子系列的武器,集齐所有类型的武器还可以获得"兔豪"称号<br /><br />
          </div>

          <div class="prop_list">
            <div class="title_text">主要道具</div>
            <div class="the_prop">
              <img src="/static/img/activity/tunian_230110/prop_1.png" alt="" />
              <h5>兔子娃娃</h5>
              <div>活动材料，在道具店用1000宝珠购买获得</div>
            </div>
            <div class="the_prop">
              <img src="/static/img/activity/tunian_230110/prop_2.png" alt="" />
              <h5>萝卜萝卜</h5>
              <div>活动材料，完成&lt;节日特别训练师&gt;交给的任务后有机会获得</div>
            </div>
          </div>

          <div class="get_weapon">
            <div class="title_text">装备制作</div>
            <p>
              晶心兔（单手槌）：需要 1个"萝卜萝卜" 和 7个"兔子娃娃"。<br /><br />
              胡萝卜盾（盾）：需要 1个"萝卜萝卜" 和 7个"兔子娃娃"。<br /><br />
              大脸兔（双手槌）：需要 1个"萝卜萝卜" 和 8个"兔子娃娃"。<br /><br />
              白萝卜一根（大剑）：需要 1个"萝卜萝卜" 和 8个"兔子娃娃"。<br /><br />
              绒剑兔（短剑）：需要 1个"萝卜萝卜" 和 7个"兔子娃娃"。<br /><br />
              抱弓兔（弓）：需要 1个"萝卜萝卜" 和 8个"兔子娃娃"。<br /><br />
              大萝卜火枪兔（火枪）：需要 1个"萝卜萝卜" 和 7个"兔子娃娃"。<br /><br />
              小萝卜法杖兔（杖）：需要 1个"萝卜萝卜" 和 7个"兔子娃娃"。<br /><br />
              环球兔（魔导具）：需要 1个"萝卜萝卜" 和 7个"兔子娃娃"。<br /><br />
              星剑兔（刺剑）：需要 1个"萝卜萝卜" 和 7个"兔子娃娃"。<br /><br />
              铁拳兔（拳套）：需要 1个"萝卜萝卜" 和 7个"兔子娃娃"。<br /><br />
              集齐以上所有类型的武器（共11把）还可以获得"兔豪"称号
            </p>
          </div>

          <div class="weapon_list">
            <div class="title_text">装备预览</div>
            <div class="weapon_item">
              <div v-for="w in tunianWeapons" :key="w.name" class="the_weapon">
                <img :src="'/static/img/activity/tunian_230110/' + w.img" alt="" />
                <p>{{ w.name }}</p>
              </div>
            </div>
          </div>
        </div>

        <div class="content_bottom"></div>
      </div>

      <!-- 每日签到任务 -->
      <div v-if="activeTab === 'activity2'">
        <div class="content_tip">活动时间</div>
        <div class="content_children activity_time">
          活动开始时间：不详<br /><br />
          活动结束时间：待定
        </div>

        <div class="content_tip">NPC&amp;位置</div>
        <div class="content_children activity_npc">
          <div class="npc_list">
            <div class="the_npc">
              <img src="/static/img/activity/sign_in_20220901/npc_1.png" alt="" style="height: 380px" />
              <p>NPC：&lt;签到任务&gt;肯</p>
              <p>位置：格鲁姆游技场[E:6]</p>
            </div>
            <div class="the_npc">
              <img src="/static/img/activity/sign_in_20220901/npc_2.png" alt="" style="height: 380px" />
              <p>NPC：&lt;签到任务兑换&gt;赛特</p>
              <p>位置：格鲁姆游技场[E:6]</p>
            </div>
          </div>
        </div>

        <div class="content_tip">活动内容</div>
        <div class="content_children activity_introduction">
          <div class="title_text">活动介绍</div>
          <div class="introduction">
            玩家每天可以到处"&lt;签到任务&gt;肯"领取一次任务，任务是到战场击杀一名敌人，任务完成后需要再回到任务NPC处结束任务，然后获得奖励并记为1次任务完成，
            <br />每天（现实时间24小时）可完成一次任务，每完成7次任务记为1点签到点数，
            <br />当累积达到2点签到点数时，可到任务NPC旁边的"&lt;签到点数兑换&gt;赛特"处选择1把蝴蝶系列武器（每个职业的都有，都是满攻满强化满耐久，其中单手槌和盾算作1把武器），
            <br />每领取1把武器后将消耗2点签到点数。
            <br />签到任务和蝴蝶武器可重复完成和领取。
            <br />随着任务完成次数的增加，任务奖励会按照第一次到第七次的顺序循环变化，奖励如下：
            <br />第一次完成奖励：巨龙奶酪
            <br />第二次完成奖励：15颗星石
            <br />第三次完成奖励：特殊攻击增益晶球
            <br />第四次完成奖励：10个极速再生药
            <br />第五次完成奖励：攻击推进晶球
            <br />第六次完成奖励：特殊银行特殊合同
            <br />第七次完成奖励：签到点数1点
          </div>
        </div>

        <div class="prop_list">
          <div class="title_text">道具列表</div>
          <div class="the_prop">
            <img src="/static/img/activity/sign_in_20220901/prop_1.png" alt="" />
            <h5>可兑换武器的列表1</h5>
            <div>注：战士剑盾为单手槌和盾</div>
          </div>
          <div class="the_prop">
            <img src="/static/img/activity/sign_in_20220901/prop_2.png" alt="" />
            <h5>可兑换武器的列表2</h5>
          </div>
        </div>

        <div class="get_weapon">
          <div class="title_text">装备信息（武器名字和武器类型）</div>
          <p>
            提示：以下所有蝴蝶系列的武器的穿戴级别都是20级，并且都是满攻满耐满强化<br /><br />
            蝶纹精雕小太刀（战士-单手槌）<br /><br />
            胧月华（战士-盾）<br /><br />
            返魂蝶（战士-双手槌）<br /><br />
            紫衣蝶太刀（战士-大剑）<br /><br />
            金蝶双扇（游侠-短剑）<br /><br />
            蝶影弓（游侠-弓）<br /><br />
            花蝶滑膛枪（游侠-火枪）<br /><br />
            斑斓军配（法师-杖）<br /><br />
            蝶舞（法师-魔导具）<br /><br />
            蝶隐十手（剑士-刺剑）<br /><br />
            幻蝶双刺（拳师-拳套）<br /><br />
          </p>
        </div>

        <div class="weapon_list">
          <div class="title_text">装备预览</div>
          <div class="weapon_item">
            <div v-for="w in signInWeapons" :key="w.name" class="the_weapon">
              <img :src="'/static/img/activity/sign_in_20220901/' + w.img" alt="" style="width: 580px; height: 600px" />
              <p>{{ w.name }}</p>
            </div>
          </div>
        </div>

        <div class="content_bottom"></div>
      </div>

      <!-- 七草粥活动 -->
      <div v-if="activeTab === 'activity3'">
        <div class="content_tip">活动时间</div>
        <div class="content_children activity_time">
          活动重启时间：2023年1月17日<br /><br />
          活动结束时间：已结束
        </div>

        <div class="content_tip">NPC&amp;位置</div>
        <div class="content_children activity_npc">
          <div class="npc_list">
            <div class="the_npc">
              <img src="/static/img/activity/seven_grass_20230117/npc_1.png" alt="" />
              <p>NPC：魔法料理师</p>
              <p>位置：格鲁姆游技场[D:6]</p>
            </div>
          </div>
        </div>

        <div class="content_tip">活动内容</div>
        <div class="content_children activity_introduction">
          <div class="title_text">活动介绍</div>
          <div class="introduction">
            重新开放七草粥活动的兑换NPC<br /><br />
            大家还有菜的抓紧时间兑换道具啦
          </div>
        </div>

        <div class="prop_list">
          <div class="title_text">道具列表</div>
          <div class="the_prop">
            <img src="/static/img/activity/seven_grass_20230117/prop_1.png" alt="" />
            <h5>可兑换道具的列表</h5>
            <div>点击活动NPC选择兑换报酬就能看到列表啦<br />注意：《攻击推进晶球x10》 需要30P，共有50个攻击推进晶球，但只能兑换一次，其他道具不限兑换次数</div>
          </div>
          <div class="the_prop">
            <img src="/static/img/activity/seven_grass_20230117/prop_2.png" alt="" />
            <h5>七种草药</h5>
            <div>
              活动材料，每场战场结束后随机活动其中一种，但现在草药已不掉落<br />
              七种草药（如上图，从左到右，从上到下）分别是：白萝卜、大头菜、稻槎菜、繁缕、鼠曲草、荠菜、芹菜
            </div>
          </div>
          <div class="the_prop">
            <img src="/static/img/activity/seven_grass_20230117/prop_3.png" alt="" />
            <h5>可口的粥</h5>
            <div>
              活动消耗品，用任意三种不同的草药可以找活动NPC兑换，兑换后获得5P<br />
              可口的粥：每4秒恢复一次体力，战场消耗量：4，不可交易
            </div>
          </div>
          <div class="the_prop">
            <img src="/static/img/activity/seven_grass_20230117/prop_4.png" alt="" />
            <h5>美味的粥</h5>
            <div>
              活动消耗品，用任意五种不同的草药可以找活动NPC兑换，兑换后获得10P<br />
              美味的粥：每4秒恢复大量体力，战场消耗量：5，不可交易
            </div>
          </div>
          <div class="the_prop">
            <img src="/static/img/activity/seven_grass_20230117/prop_5.png" alt="" />
            <h5>刺激的粥</h5>
            <div>
              活动消耗品，用任意七种不同的草药可以找活动NPC兑换，兑换后获得15P<br />
              刺激的粥：每4秒恢复大量体力，战场消耗量：4，不可交易
            </div>
          </div>
        </div>

        <div class="content_bottom"></div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const tabs = [
  { id: 'activity1', label: '兔年活动 new!' },
  { id: 'activity2', label: '每日签到任务（日常）' },
  { id: 'activity3', label: '七草粥活动' }
]

const activeTab = ref('activity1')

const tunianWeapons = [
  { img: 'weapon_1.png', name: '晶心兔&&胡萝卜盾' },
  { img: 'weapon_2.png', name: '大脸兔' },
  { img: 'weapon_3.png', name: '白萝卜一根' },
  { img: 'weapon_4.png', name: '绒剑兔' },
  { img: 'weapon_5.png', name: '抱弓兔' },
  { img: 'weapon_6.png', name: '大萝卜火枪兔' },
  { img: 'weapon_7.png', name: '小萝卜法杖兔' },
  { img: 'weapon_8.png', name: '环球兔' },
  { img: 'weapon_9.png', name: '星剑兔' },
  { img: 'weapon_10.png', name: '铁拳兔' }
]

const signInWeapons = [
  { img: 'warrior_1.png', name: '战士剑盾' },
  { img: 'warrior_2.png', name: '战士双手' },
  { img: 'warrior_3.png', name: '战士大剑' },
  { img: 'ranger_1.png', name: '游侠短剑' },
  { img: 'ranger_2.png', name: '游侠弓' },
  { img: 'ranger_3.png', name: '游侠火枪' },
  { img: 'master_1.png', name: '法师杖' },
  { img: 'master_2.png', name: '法师魔导器' },
  { img: 'swordsman_1.png', name: '剑士刺剑' },
  { img: 'boxer_1.png', name: '拳师拳套' }
]
</script>

<style scoped lang="scss">
@import '@/styles/legacy/activity.scss';
</style>
