﻿<template>
  <div class="main activity_main">
    <div class="main_content_div">
      <ul class="top_tab_div">
        <li
          v-for="tab in tabs"
          :key="tab.id"
          :id="tab.id"
          :class="{ this_li: activeTab === tab.id }"
          @click="switchTab(tab.id)"
        >{{ tab.name }}</li>
      </ul>

      <div class="content_div" v-html="currentContent"></div>
    </div>

    <div class="foot"></div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const tabs = [
  { id: 'activity1', name: '队长死亡竞技2' },
  { id: 'activity2', name: '夺旗1' },
  { id: 'activity3', name: '常规战场' },
  { id: 'activity4', name: '竞技大会' },
  { id: 'activity5', name: '积分战场' }
]

const activeTab = ref('activity1')

const contents = {
  activity1: `
    <div class="content_tip">活动时间</div>
    <div class="content_children activity_time">
        活动开始时间：常规时间每周六日 晚上8点-8点30分 （具体时间请留意群内或网站内信息）<br><br>
        活动结束时间：--
    </div>

    <div class="content_tip">活动位置</div>
    <div class="content_children activity_npc">
        <div class="npc_list">
            <div class="the_npc">
                <img src="/static/img/town_activity/common/jjc_img.png" alt="">
                <p>位置：鲁·维尔萨竞技场[E,4]（竞技场大厅内）</p>
                <p></p>
            </div>
        </div>
    </div>

    <div class="content_tip">活动内容</div>
    <div class="content_children activity_introduction">
        <div class="title_text">游戏规则&玩法</div>
        <div class="introduction">
            （获胜方式）：参赛双方的城堡总血量为3条，击杀敌方首领会掉1条血，非首领会掉少量血，所以尽可能击杀首领会让本方更快获得胜利。优先摧毁敌方城堡血条为之获胜。<br><br>
            （首领）：首领是系统随机分配到某一位玩家，参赛双方各一个首领，首领死后会随机传给下一位玩家，本方玩家可以看到本方首领玩家，<br>
            在敌方首领没有受伤前是看不到敌方谁是首领的，需要对敌方首领造成一定的伤害系统才会提示敌方首领信息。<br><br>
            （分组方式）：根据参加的人数和职业进行随机分组，优先按职业平衡原则分组。<br><br>
            （参赛人数）：在每一场游戏中，参赛双方总人数最少要6个，最多20个。若少于6人本期活动默认取消。<br><br>
            （参赛方式）：到竞技场大厅找<竞技场>NPC，消耗一张门票即可参赛，具体房间到时候开启活动时会提示。<br><br>
            （战斗限制）：武器装备：只允许使用常规性武器和装备，不得使用黑武器（攻击力比平常要高的武器）；<br>
            &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;消耗类：只允许使用【再生药】（中红）、【精力剂】（中蓝）、【培根】；<br>
            &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;强化类：不能强化武器；<br>
            &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&nbsp;（违反以上规则者当场无法获得任何活动奖励，故意违反两次及以上将永久禁止参加活动)
            <br><br><br>
        </div>

        <div class="title_text">活动奖励</div>
        <div class="reward">
            <p>所有玩家：</p>
            击倒数全场第一可获得：一个磨刀；<br>
            人物伤害全场第一可获得：一个磨刀；<br>
            （若双第一只能算选择其中一种奖励方式）<br><br>
            <p>胜利方：</p>
            30万金币或者36个星石强化石（2星石一个的那种星石，种类不限制，总数为36个）<br>
            <br><br>
            <p>失败方：</p>
            5万金币或者12个星石强化石（2星石一个的那种星石，种类不限制，总数为12个）<br>
            <br><br><br>
        </div>

        <div class="title_text">报名方式</div>
        <div class="sign_up">
            <p>报名详情：（点击下方链接）</p>
            <a href="/sign_up" target="_blank">/sign_up</a>
        </div>
    </div>

    <div class="content_bottom"></div>
  `,
  activity2: `
    <div class="content_tip">活动时间</div>
    <div class="content_children activity_time">
        活动开始时间：常规时间每周六日 晚上8点-8点30分 （具体时间请留意群内或网站内信息）<br><br>
        活动结束时间：--
    </div>

    <div class="content_tip">活动位置</div>
    <div class="content_children activity_npc">
        <div class="npc_list">
            <div class="the_npc">
                <img src="/static/img/town_activity/common/jjc_img.png" alt="">
                <p>位置：鲁·维尔萨竞技场[E,4]（竞技场大厅内）</p>
                <p></p>
            </div>
        </div>
    </div>

    <div class="content_tip">活动内容</div>
    <div class="content_children activity_introduction">
        <div class="title_text">游戏规则&玩法</div>
        <div class="introduction">
            （获胜方式）：参赛双方的城堡总血量为3条，将旗子送到已方方尖塔敌方城堡就会掉一条血，规定时间内先运完3面旗子就算胜利。<br><br>
            （什么是旗子）：旗子在游戏里是以跳台为模型，每一轮都会指定刷新在地图中心位置，哪个玩家先碰到跳台，就等于旗子被哪位玩家夺取，并且旗手玩家血量瞬间回满。<br>
            夺得旗子的玩家移动速度将会大幅度减缓，并且无法使用任何技能，只能移动和小跳。如果旗手死亡，那么旗子会在原地掉落，此时任何一位玩家又可以重新抢夺。<br><br>
            （什么是方尖塔）：方尖塔是双方各有一个，分别处于不同的地方，也是作为运送旗子的最后终点，旗手需要拿着旗子并跑到方尖塔附近才算完成1次运输成功。<br>
            每当有一面旗子运送完成，旗手恢复正常状态，可以使用技能和恢复正常移速，新的旗子会重新刷新在地图的中央地方。<br><br>
            （分组方式）：根据参加的人数和职业进行随机分组，优先按职业平衡原则分组。<br><br>
            （参赛人数）：在每一场游戏中，参赛双方总人数最少要6个，最多14个。若少于6人本期活动默认取消。<br><br>
            （参赛方式）：到竞技场大厅找<竞技场>NPC，消耗一张门票即可参赛，具体房间到时候开启活动时会提示。<br><br>
            （战斗限制）：武器装备：只允许使用常规性武器和装备，不得使用国器、黑武器（攻击力上限比常规要高的武器）；<br>
            &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;消耗类：不限；<br>
            &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;强化类：不能强化武器；<br>
            &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&nbsp;（违反以上规则者当场无法获得任何活动奖励，故意违反两次及以上将永久禁止参加活动)
            <br><br><br>
            （胜负判断）：哪一方的城堡血量在结束前较多则哪方算赢，反之为负。如果双方血量一致，则算双方为负。
            <br><br><br>
        </div>

        <div class="title_text">活动奖励</div>
        <div class="reward">
            <p>所有玩家：</p>
            击倒数全场第一可获得：一个磨刀；<br>
            人物伤害全场第一可获得：一个磨刀；<br>
            运送旗子数量全场最多的可获得：一个磨刀；（如有并列，则算无人获得）<br>
            运送成功为2次或以上次数的可获得：一个磨刀；<br>
            <br><br>
            <p>胜利方：</p>
            10万金币<br>
            <br><br>
            <p>失败方：</p>
            5万金币<br>
            <br><br><br>
        </div>

        <div class="title_text">报名方式</div>
        <div class="sign_up">
            <p>报名详情：（点击下方链接）</p>
            <a href="/sign_up" target="_blank">/sign_up</a>
        </div>
    </div>

    <div class="content_bottom"></div>
  `,
  activity3: `
    <div class="content_tip">活动时间</div>
    <div class="content_children activity_time">
        活动开始时间：常规时间每周六日 晚上8点-8点30分 （具体时间请留意群内或网站内信息）<br><br>
        活动结束时间：--
    </div>

    <div class="content_tip">活动位置</div>
    <div class="content_children activity_npc">
        <div class="npc_list">
            <div class="the_npc">
                <img src="/static/img/town_activity/common/mainland.png" alt="">
                <p>位置：大陆战场（晚上8点后的第一场开始）</p>
                <p></p>
            </div>
        </div>
    </div>

    <div class="content_tip">活动内容</div>
    <div class="content_children activity_introduction">
        <div class="title_text">游戏规则&玩法</div>
        <div class="introduction">
            正常战场玩法，不作详细解释。
            <br><br><br>
        </div>

        <div class="title_text">活动奖励</div>
        <div class="reward">
            <p>所有玩家：（仅限在报名活动中的玩家）</p>
            击倒数全场第前十并且在报名名单中前三可获得：1MD；<br>
            人物伤害全场第前十并且在报名名单中前三可获得：1MD；<br>
            （以上2种奖励可以叠加）<br>
            <br><br><br>
        </div>

        <div class="title_text">报名方式</div>
        <div class="sign_up">
            <p>报名详情：（点击下方链接）</p>
            <a href="/sign_up" target="_blank">/sign_up</a>
        </div>
    </div>

    <div class="content_bottom"></div>
  `,
  activity4: `
    <div class="content_tip">活动时间</div>
    <div class="content_children activity_time">
        活动开始时间：常规时间每周六日 晚上8点-8点30分 （具体时间请留意群内或网站内信息）<br><br>
        活动结束时间：--
    </div>

    <div class="content_tip">活动位置</div>
    <div class="content_children activity_npc">
        <div class="npc_list">
            <div class="the_npc">
                <img src="/static/img/town_activity/common/jjc_img.png" alt="">
                <p>位置：鲁·维尔萨竞技场[E,4]（竞技场大厅内）</p>
                <p></p>
            </div>
        </div>
    </div>

    <div class="content_tip">活动内容</div>
    <div class="content_children activity_introduction">
        <div class="title_text">游戏规则&玩法</div>
        <div class="introduction">
            （获胜方式）：参赛双方的城堡总血量为3条，击杀敌方玩家会让敌方城堡掉一定的血量。优先摧毁敌方城堡血条，或到了指定时间已方城堡剩余血量较多，为之获胜。<br><br>
            （分组方式）：根据参加的人数和职业进行随机抽奖分组，优先按职业平衡原则分组。<br><br>
            （参赛人数）：在每一场游戏中，参赛双方总人数最少要6个，最多14个。若少于6人本期活动默认取消。<br><br>
            （参赛方式）：到竞技场大厅找<竞技场>NPC，消耗一张门票即可参赛，具体房间到时候开启活动时会提示。<br><br>
            （战斗限制）：武器装备：只允许使用常规性武器和装备，不得使用黑武器（攻击力比平常要高的武器）；<br>
            &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;消耗类：不限；<br>
            &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;强化类：不能强化武器；<br>
            &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&nbsp;（违反以上规则者当场无法获得任何活动奖励，故意违反两次及以上将永久禁止参加活动)
            <br><br><br>
        </div>

        <div class="title_text">活动奖励</div>
        <div class="reward">
            <p>所有玩家：</p>
            击倒数全场第一可获得：一个磨刀；<br>
            人物伤害全场第一可获得：一个磨刀；<br>
            （若双第一只能算选择其中一种奖励方式）<br><br>
            <p>胜利方：</p>
            10万金币<br>
            <br><br>
            <p>失败方：</p>
            5万金币<br>
            <br><br><br>
        </div>

        <div class="title_text">报名方式</div>
        <div class="sign_up">
            <p>报名详情：（点击下方链接）</p>
            <a href="/sign_up" target="_blank">/sign_up</a>
        </div>
    </div>

    <div class="content_bottom"></div>
  `,
  activity5: `
    <div class="content_tip">活动时间</div>
    <div class="content_children activity_time">
        活动开始时间：每周期活动开始时间以群公告为准，开始后连续维持一个月，每周五、六、日晚上举行<br><br>
        活动结束时间：--
    </div>

    <div class="content_tip">活动位置</div>
    <div class="content_children activity_npc">
        <div class="npc_list">
            <div class="the_npc">
                <img src="/static/img/town_activity/common/mainland.png" alt="">
                <p>位置：大陆战场（指定具体时间后的第一场开始）</p>
                <p></p>
            </div>
        </div>
    </div>

    <div class="content_tip">活动内容</div>
    <div class="content_children activity_introduction">
        <div class="title_text">游戏规则&玩法</div>
        <div class="introduction">
            （玩法）：常规战场玩法，任何职业均可报名参与。<br><br>
            （地图）：中央大陆中的任意地图，如出现多地图则以校长当时喇叭确定优先或以人数最多的地图为准。<br><br>
            （赛制）：本次活动为周期积分活动，每周期大概持续一个月时间，初定每周五、六、日晚上举行，一天一场(每周期总共12场)，每场比赛达到相应目标会获得相应的积分，关于积分的说明请看下方的《积分说明》。<br><br>
            （活动时间）：活动开始时间为具体时间后的第一场开始，比如指定的具体时间为20:00，那么该期活动为以20:00后开始宣战的第一场战场为开始（该时间前宣战的都不算）。<br><br>
            （报名说明）：每次的报名开放时间为当天早上10:00-12:00期间，具体时间看小镇团队何时开放，开放后直到报名截止时间前皆可报名。<br>
            &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;活动报名截止时间为活动开始时间的前15分钟，报名后的ID不可更改，最终战场结算以报名ID为准，不一致则不会算入积分。<br><br>
            （积分说明）：每场活动最终结算的杀敌数排名或人物伤害排名前五名皆可获得积分；<br>
            &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;第一名：3分；<br>
            &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;第二名：2分；<br>
            &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;第三名：2分；<br>
            &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;第四名：1分；<br>
            &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;第五名：1分；<br>
            &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;若出现排名并列的情况，【杀敌数】排名优先级：人物伤害>死亡数（越少者优先）>战斗贡献；【人物伤害】排名优先级：杀敌数>死亡数（越少者优先）>战斗贡献。<br>
            &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;若杀敌数和人物伤害都进入前五，则取更高的排名为准，不会叠加积分。
            <br><br><br>
        </div>

        <div class="title_text">活动奖励</div>
        <div class="reward">
            <p>每周期活动结束后：</p>
            总积分榜第一名：5040A（自选任以同等价值的道具）<br>
            总积分榜第二名：2500A（自选任以同等价值的道具）<br>
            总积分榜第三名：1250A（自选任以同等价值的道具）<br>
            若出现积分相同、排名并列的情况，则按先达到该积分的玩家优先<br><br>
            <p>每场活动结束后：</p>
            杀敌数全场第一可获得：一个磨刀石；<br>
            人物伤害全场第一可获得：一个磨刀石；<br>
            所有参与本场活动的玩家中抽取两名玩家各获得一个磨刀石；<br>
            （需要参加活动才有奖励，奖励可叠加，若排名出现并列则优先级按上面"积分说明"一致）
            <br><br><br>
        </div>

        <div class="title_text">活动说明&须知</div>
        <div class="introduction">
            1.所有报名者应如实报名参与，不可冒用他人战绩，如发现则清空本周期所有比赛积分，并以后禁止参加活动。<br>
            2.每次的报名ID请确保无误，避免奖励发送失败。<br>
            3.所有活动奖励在发出后超过三天（3 x 24小时）不领取将自动收回！<br>
            4.游戏名字和心愿内容应符合法律法规、政策规范，不得出现含有政治倾向、政治敏感、宗教、色情低俗、赌博、性别歧视、种族歧视、暴力血腥、恐怖内容等违反公序良俗或其他不适宜出现的内容;若出现以上内容，将不会通过审核。<br>
            5.本次活动所有解释权归小镇团队所有。
            <br><br><br>
        </div>

        <div class="title_text">报名方式</div>
        <div class="sign_up">
            <p>报名详情：（点击下方链接）</p>
            <a href="/sign_up" target="_blank">/sign_up</a>
        </div>
    </div>

    <div class="content_tip">活动记录</div>
    <div class="content_children game_rank">
        <div class="title_text">往期比赛排名记录</div>
        <div class="rank_link">
            <a href="/sign_up" target="_blank">/sign_up</a>
        </div>
    </div>

    <div class="content_bottom"></div>
  `
}

const currentContent = computed(() => contents[activeTab.value] || '')

const switchTab = (id) => {
  activeTab.value = id
  router.replace({ query: { name: id } })
}

onMounted(() => {
  const name = route.query.name
  if (name && tabs.find((t) => t.id === name)) {
    activeTab.value = name
  }
})

watch(
  () => route.query.name,
  (name) => {
    if (name && tabs.find((t) => t.id === name)) {
      activeTab.value = name
    }
  }
)
</script>

<style scoped lang="scss">
@import '@/styles/legacy/town_activities.scss';

/* 移动端：全局 legacy 的 .main{display:none} 会隐藏本页，这里显式恢复并改为流式布局 */
@media screen and (max-width: 800px) {
  .main.activity_main {
    display: block !important;
    overflow: visible !important;
    min-width: 0 !important;
    margin-top: 0;
    /* 覆盖全局 index.scss 的 .main { padding: 8px !important } */
    padding: 12px 16px 24px !important;
  }

  .main_content_div {
    min-width: 0;
  }

  /* 顶部 tabs 改为可横向滑动的普通行，不再 fixed 压住内容 */
  .top_tab_div {
    position: sticky;
    top: 0;
    left: auto;
    width: 100%;
    height: auto;
    margin: 0;
    padding: 8px 0;
    display: flex;
    align-items: center;
    gap: 8px;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    white-space: nowrap;
    font-size: 14px;
    box-sizing: border-box;
  }

  .top_tab_div li {
    flex: none;
    padding: 6px 10px;
    border-radius: 16px;
    background: #f5f6f7;
  }

  .top_tab_div li.this_li {
    color: #fff;
    background: #fb7299;
  }

  /* 正文从绝对定位改为正常流 */
  .content_div {
    position: static;
    top: auto;
    left: auto;
    bottom: auto;
    width: 100%;
    margin: 8px 0 0;
    box-sizing: border-box;
    word-break: break-word;
  }

  .content_div img {
    max-width: 100%;
    height: auto;
  }

  .foot {
    display: none;
  }
}
</style>
