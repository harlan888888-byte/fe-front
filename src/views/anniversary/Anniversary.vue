﻿﻿﻿﻿﻿<template>
  <div class="main anniv_main">
    <div class="Hearder">
      <div class="top_content">
        <div class="top_nav">
          <div class="top_logo_nav" @click="goHome">
            <img src="/static/img/tool/index/logo.png" alt="">
          </div>
          <div class="top_left_nav">
            <ul class="top_menu">
              <li class="tool">
                <a>十七周年了，你还记得初次与幻想大陆见面的那天吗？</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>

    <div class="au_banner">
      <div class="au_banner_cont">
        <div class="au_banner_btn" @click="goHome">前往官网首页</div>
      </div>
    </div>

    <div class="au_tab" :class="{ 'fixed-nav': isTabFixed }">
      <div class="au_tab_cont" :style="tabContStyle">
        <ul id="navBox">
          <li
            v-for="tab in tabs"
            :key="tab.id"
            :id="'navtit_' + tab.id"
            :class="{ 'au_tab_c': activeTab === tab.id }"
            @click="scrollToTab(tab.id)"
          >{{ tab.title }}</li>
        </ul>
      </div>
    </div>

    <div id="nav_1" class="au_conditions_study">
      <div class="study_title">
        <h2>十七周年快乐</h2> <span>FEZ 17th Anniversary Happy</span>
      </div>
      <div class="au_conditions_study_main">
        <div class="au_introduce">
          时光荏苒，转眼间我们的游戏已经迎来了十七周年庆。这是一个值得纪念的时刻，也是一个展望未来的契机。<br />
          从游戏上线至今，我们一路走来，历经风雨，收获了无数欢笑与感动...<br />
          在这一年里，我们见证了国服的复苏，随着服务器的改善，回归和新加入的FEer也渐渐多了起来。<br />
          借此周年庆，樱花小镇将继续组织玩家们举行大合照留念活动。<br />
          希望在周年庆当天各位玩家都能抽空上线拍照留念！<br />
          【活动详情请继续往下浏览↓↓↓】<br />
        </div>
      </div>
    </div>

    <div id="nav_2" class="au_study_fee">
      <div class="study_title">
        <h2>活动详情</h2>
        <span>Event Details</span>
      </div>
      <div class="au_study_fee_main">
        <div class="au_detailed_introduce">
          <div class="au_detailed_title">
            <div class="au_detailed_title_text">活动安排(Event arrangement)</div>
          </div>
          <div class="au_detailed_arrange_text">
            1、本次合照活动主要分两大部分：一、全体大合照；二、各国家大合照；<br />
            2、时间：全体大合照将于2024年4月23日 20:00 周二晚上（北京时间）开始进行，各国家的大合照将于全体大合照之后，依次按顺序（ 纳茨瓦 -> 埃索度 -> 霍尔丁 -> 盖布兰德 ->
            卡萨多利亚 ）进行拍照，届时将会通过游戏喇叭和群内通知大家。<br />
            3、地点如下：<br />
            全体大合照 → 鲁 · 维尔萨竞技场 [D, 5] (竞技场台阶)；<br />
            纳茨瓦 → 首都商业区 [D, 5] (首都大桥)；<br />
            埃索度 → 首都研究学区 [D, 4] (图书馆门前)；<br />
            霍尔丁 → 首都中心街 [E, 5] (女王雕像前面的台阶)；<br />
            盖布兰德 → 首都高级市街 [D, 7] (死灵的正前方)；<br />
            卡萨多利亚 → 首都王城区 [C, 6] (城堡门前)；<br />
            （关于以上的所有地点的详情以及如何前往，请接着往下浏览。如有不懂，请及时在群内提问。<br />为了节省大家的拍照时间，请玩家们在拍照时间前，提前查找对应地点，避免活动当天出现找不到地点等情况）
          </div>

          <div class="au_location_part">
            <div class="au_location_route">
              <div class="au_location_title">快捷交通工具</div>
              <div class="au_location_tip">关于前往各国各区的位置，建议直接坐飞鸟前往，各国飞鸟在进入首都的位置附近都能找到，对话飞鸟旁的npc就能传送到指定的区。下面以埃索度国为例子：</div>
              <div class="au_location_tip_img">
                <img class="au_location_tip_img_one" src="/static/img/anniversary/common/route_tip1.png" alt="" title="查看大图" @click="openImage('/static/img/anniversary/common/route_tip1.png')">
                <img class="au_location_tip_img_one" src="/static/img/anniversary/common/route_tip2.png" alt="" title="查看大图" @click="openImage('/static/img/anniversary/common/route_tip2.png')">
              </div>
            </div>

            <div class="au_location_lens">
              <div class="au_location_lens_title">镜头位置(Photography location)</div>
              <div class="au_country_location_lens">
                <div class="au_country_nav">
                  <div class="au_country_title">全体大合照机位</div>
                  <div class="au_country_location_text">鲁 · 维尔萨竞技场 [D, 5] (竞技场台阶)</div>
                  <div class="au_lens_box">
                    <div class="au_lens_img">
                      <img src="/static/img/anniversary/lens/20240423_all.png" alt="" @click="openImage('/static/img/anniversary/lens/20240423_all.png')">
                    </div>
                  </div>
                </div>

                <div class="au_country_nav">
                  <div class="au_country_title">纳瓦茨机位</div>
                  <div class="au_country_location_text">首都商业区 [D, 5] (首都大桥)</div>
                  <div class="au_lens_box">
                    <div class="au_lens_img">
                      <img src="/static/img/anniversary/lens/20240423_sz.png" alt="" @click="openImage('/static/img/anniversary/lens/20240423_sz.png')">
                    </div>
                  </div>
                </div>

                <div class="au_country_nav">
                  <div class="au_country_title">埃索度机位</div>
                  <div class="au_country_location_text">首都研究学区 [D, 4] (图书馆门前)</div>
                  <div class="au_lens_box">
                    <div class="au_lens_img">
                      <img src="/static/img/anniversary/lens/20240423_lt.png" alt="" @click="openImage('/static/img/anniversary/lens/20240423_lt.png')">
                    </div>
                  </div>
                </div>

                <div class="au_country_nav">
                  <div class="au_country_title">霍尔丁机位</div>
                  <div class="au_country_location_text">首都研究学区 [D, 4] (图书馆门前)</div>
                  <div class="au_lens_box">
                    <div class="au_lens_img">
                      <img src="/static/img/anniversary/lens/20240423_nw.png" alt="" @click="openImage('/static/img/anniversary/lens/20240423_nw.png')">
                    </div>
                  </div>
                </div>

                <div class="au_country_nav">
                  <div class="au_country_title">盖布兰德机位</div>
                  <div class="au_country_location_text">首都高级市街 [D, 7] (死灵的正前方)</div>
                  <div class="au_lens_box">
                    <div class="au_lens_img">
                      <img src="/static/img/anniversary/lens/20240423_pz.png" alt="" @click="openImage('/static/img/anniversary/lens/20240423_pz.png')">
                    </div>
                  </div>
                </div>

                <div class="au_country_nav">
                  <div class="au_country_title">卡萨多利亚机位</div>
                  <div class="au_country_location_text">首都王城区 [C, 6] (城堡门前)</div>
                  <div class="au_lens_box">
                    <div class="au_lens_img">
                      <img src="/static/img/anniversary/lens/20240423_loli.png" alt="" @click="openImage('/static/img/anniversary/lens/20240423_loli.png')">
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div id="nav_3" class="au_office_team">
      <div class="study_title">
        <h2 class="bac_w">关于素材</h2>
        <span class="bac_w bac_w_tip">可以通过以下三个渠道回顾本次活动的素材</span>
      </div>
      <div class="office_team_main_conts active">
        <a class="office_team_main_cont" href="https://space.bilibili.com/356109761" target="_blank" title="前往哔哩哔哩">
          <div class="cont_pic">
            <img src="/static/img/anniversary/common/bili.png" alt="">
          </div>
          <div class="cont_intr">
            <div class="intr_title">哔哩哔哩</div>
            <div class="intr_text">B站关注@<span style="color:#00aeec">樱花小镇团队</span></div>
          </div>
        </a>

        <a class="office_team_main_cont" href="https://qm.qq.com/q/oMz0tNyZry" target="_blank" title="前往腾讯QQ">
          <div class="cont_pic">
            <img src="/static/img/anniversary/common/qq.png" alt="">
          </div>
          <div class="cont_intr">
            <div class="intr_title" style="color:blue">腾讯QQ</div>
            <div class="intr_text">QQ群:<span style="color:blue">160573232</span></div>
          </div>
        </a>

        <a class="office_team_main_cont" href="https://tieba.baidu.com/home/main?id=tb.1.d5d1acbc.vngbKS5HlHhAK66_p_YwdA&ie=utf-8&fr=pb" target="_blank" title="前往百度贴吧">
          <div class="cont_pic">
            <img src="/static/img/anniversary/common/baidu.png" alt="">
          </div>
          <div class="cont_intr">
            <div class="intr_title" style="color: #5243b8">百度贴吧</div>
            <div class="intr_text">贴吧关注@<span style="color:#5243b8">Mr.校长</span></div>
          </div>
        </a>
      </div>
    </div>

    <div id="nav_4" class="au_player_blessing">
      <div class="au_player_blessing_box">
        <div class="study_title">
          <h2>玩家祝福</h2>
          <span>FEZer Blessing</span>
        </div>

        <div class="au_player_blessing_main">
          <div class="blessing_box">
            <p v-for="(bless, idx) in blessingList" :key="idx" class="blessing_item">{{ bless.bless }}</p>
          </div>
        </div>

        <div class="write_blessing">
          <div class="bless_ipt_box">
            <input v-model="blessInput" class="write_blessing_ipt" type="text" placeholder="一起来祝FEZ十七岁生日快乐吧！" @keyup.enter="sendBless">
            <div class="write_blessing_btn" @click="sendBless">发送</div>
          </div>
        </div>
      </div>
    </div>

    <div id="nav_5" class="au_clearansecre">
      <div class="study_title">
        <h2>活动解释</h2>
        <span>Activity Explanation</span>
      </div>
      <div class="au_clearansecre_main">
        <div class="au_clearansecre_cont_b">
          <div class="au_clearansecre_cont_b_l">
            <div class="clearansecre_cont_b_l_t border_b pb3">
              <p>1、本次活动的目的是给所有FEZ玩家拍照留念，严禁任何人借此活动引起其他不和谐的行为和言论！活动最终解释权归小镇团队所有。</p>
              <p>2、游戏名字和角色截图应符合法律法规、政策规范，不得出现含有政治倾向、政治敏感、宗教、色情低俗、赌博、性别歧视、种族歧视、暴力血腥、恐怖内容等违反公序良俗或其他不适宜出现的内容;若出现以上内容，将不会通过审核。</p>
              <p>3、该网页如果后续有更新也会在群里和站内发布公告，对于本次活动有任何建议或意见欢迎私聊群主或群里提出。</p>
              <p>4、樱花小镇团队不会主动向您询问任何个人信息，请谨慎上当受骗！</p>
              <p>5、本次活动欢迎任何人参与，期待大家都能踊跃参与~感谢每一位热爱FE的FEZer！更感激能在小镇里遇到每一个有趣的你们~</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div class="foot"></div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { getBlessList, sendBless as sendBlessApi } from '@/api/anniversary'
import { getCurrentTime, storage } from '@/utils/legacy'

const router = useRouter()

const tabs = [
  { id: 1, title: '周年快乐' },
  { id: 2, title: '活动详情' },
  { id: 3, title: '关于素材' },
  { id: 4, title: '玩家祝福' },
  { id: 5, title: '活动解释' }
]

const activeTab = ref(1)
const isTabFixed = ref(false)
const blessingList = ref([])
const blessInput = ref('')
const tabContStyle = ref({})

const goHome = () => router.push('/tool')

const openImage = (src) => {
  window.open(src)
}

const scrollToTab = (id) => {
  activeTab.value = id
  const el = document.getElementById('nav_' + id)
  if (el) {
    const top = el.offsetTop - 80
    window.scrollTo({ top, behavior: 'smooth' })
  }
}

const handleScroll = () => {
  const tabEl = document.querySelector('.au_tab')
  if (!tabEl) return
  const tabOffsetTop = tabEl.offsetTop
  const scroH = window.scrollY

  isTabFixed.value = scroH >= tabOffsetTop

  const navs = tabs.map((t) => {
    const el = document.getElementById('nav_' + t.id)
    return el ? el.offsetTop - (t.id === 1 ? 0 : 100) : 0
  })

  if (scroH >= 0 && scroH < navs[1]) {
    activeTab.value = 1
  } else if (scroH >= navs[1] && scroH < navs[2]) {
    activeTab.value = 2
  } else if (scroH >= navs[2] && scroH < navs[3]) {
    activeTab.value = 3
  } else if (scroH >= navs[3] && scroH < navs[4]) {
    activeTab.value = 4
  } else if (scroH >= navs[4]) {
    activeTab.value = 5
  }
}

const loadBlessList = async () => {
  try {
    const res = await getBlessList('2024')
    const data = res.data
    if (Array.isArray(data)) {
      blessingList.value = data
    }
  } catch (e) { /* ignore */ }
}

const sendBless = async () => {
  const bless = blessInput.value.trim()
  if (!bless) {
    ElMessage.warning('亲，您还没输入内容！')
    return
  }
  if (bless.length > 50) {
    ElMessage.warning('亲，最多只能输入50个字哦！')
    return
  }
  try {
    const res = await sendBlessApi({
      ud: storage.getVisitId() || storage.ensureVisitId(),
      send_time: getCurrentTime(),
      bless,
      year: '2024'
    })
    if (res.data === 'yes') {
      blessInput.value = ''
      loadBlessList()
      ElMessage.success('祝福已送上，感谢您的陪伴~')
    } else {
      ElMessage.error('发送失败，请稍后再试！')
    }
  } catch (e) {
    ElMessage.error('发送失败，请稍后再试！')
  }
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
  if (/Mobi|Android|iPhone/i.test(navigator.userAgent)) {
    tabContStyle.value = { width: 'auto' }
  }
  loadBlessList()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped lang="scss">
@import '@/styles/legacy/anniversary.scss';

/* 移动端：全局 legacy 的 .main{display:none} 会隐藏周年页，这里显式恢复 */
@media screen and (max-width: 800px) {
  .main.anniv_main {
    display: block !important;
    overflow: visible !important;
    min-width: 0 !important;
  }
}
</style>
