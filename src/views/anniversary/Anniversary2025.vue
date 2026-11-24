<template>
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
                <a>十八周年了，一起见证幻想大陆的“成人礼”吧！</a>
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

    <!-- 周年快乐 -->
    <div id="nav_1" class="au_conditions_study">
      <div class="study_title">
        <h2>十八周年快乐</h2> <span>FEZ 18th Anniversary Happy</span>
      </div>
      <div class="au_conditions_study_main">
        <div class="au_introduce">
          时光荏苒，转眼间我们的游戏已经迎来了十八周年庆。这是一个值得纪念的时刻，也是一个展望未来的契机。<br />
          从游戏上线至今，我们一路走来，历经风雨，收获了无数欢笑与感动...<br />
          在这一年里，我们见证了国服的复苏，随着服务器的改善，回归和新加入的FEer也渐渐多了起来。<br />
          借此周年庆，樱花小镇将继续组织玩家们举行大合照留念活动。<br />
          希望在周年庆当天各位玩家都能抽空上线拍照留念！<br />
          【活动详情请继续往下浏览↓↓↓】<br />
        </div>
      </div>
    </div>

    <!-- 活动详情 -->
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
            本次合照活动主要分两大部分：一、全体大合照；二、玩家个人角色照征集【新】；<br />
            一、全体大合照部分：<br />
            1、时间：全体大合照将于2025年4月23日 20:00 周三晚上（北京时间）开始进行，届时将会通过游戏喇叭和群内通知大家。<br />
            2、地点如下：<br />
            全体大合照 → 鲁 · 维尔萨竞技场 [D, 5] (竞技场台阶)
            （关于以上的所有地点的详情以及如何前往，请接着往下浏览。如有不懂，请及时在群内提问。<br />为了节省大家的拍照时间，请玩家们在拍照时间前，提前查找对应地点，避免活动当天出现找不到地点等情况）<br /><br />
            二、个人照征集部分：<br />
            1、说明：个人照征集是收集玩家角色图片素材，用于周年庆视频里展示（形式类似于照片墙），每人最多提交4个角色（最终视频上展示可能为小于4个，视总收集角色数量而定），
            所以建议提交大号角色或者常用的角色，在提交多个角色时需说明哪个角色为主角色，并且注意游戏名字的准确性（如果提交时没说明则默认第一个上传的角色为主角色。
            游戏名字不知道如何复制的，可以在群里询问或私聊群主），此次活动允许代朋友上传素材。展示顺序以上传素材时间而定。<br />
            2、征集时间：2025年4月21日 - 2025年4月30日（初定，具体时间持续到周年庆视频播出）<br />
            3、上传格式：“服务器-角色所属国家-游戏名字”例如：“序曲-卡萨多利亚-Mr丶校长”，然后加上一张【角色正面图】 和
            一张【游戏全屏截图】（全屏截图需要截取到右下方角色名字，详情截图请继续往下浏览示例图，或私信群主）；<br />
            4、上传方式：1、邮箱【1227393412@qq.com】 &nbsp;&nbsp;&nbsp;&nbsp;2、QQ【1227393412】
            &nbsp;&nbsp;&nbsp;&nbsp;3、QQ群【160573232】<br />
            5、对于活动任何疑问，请联系我们，联系方式同上。<br /><br />

            本次活动欢迎任何人参与，期待大家都能踊跃参与~感谢每一位热爱FE的FEer！更感激能在小镇里遇到每一个有趣的你们~愿你们所得皆所愿，所遇皆所求！
          </div>

          <div class="au_location_part">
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
              </div>
            </div>
          </div>

          <div class="au_location_part">
            <div class="au_location_lens">
              <div class="au_location_lens_title">个人角色照征集(Game character images)</div>
              <div class="au_such">一、命名格式：【服务器-角色所属国家-游戏名字】<br />&nbsp;&nbsp;&nbsp;例如：【序曲-卡萨多利亚-Mr丶校长】</div>
              <div class="au_such">二、 ↓ 图片样式 ↓</div>
              <div class="au_country_location_lens_box">
                <div class="au_country_location_lens">
                  <div class="au_country_nav">
                    <div class="au_country_title">1.角色正面照片</div>
                    <div class="au_country_location_text"></div>
                    <div class="au_lens_box">
                      <div class="au_lens_img">
                        <img src="/static/img/anniversary/lens/part.png" alt="" @click="openImage('/static/img/anniversary/lens/part.png')">
                      </div>
                    </div>
                  </div>
                </div>

                <div class="au_country_location_lens">
                  <div class="au_country_nav">
                    <div class="au_country_title">2.游戏全屏截图(需看到右下角名字)</div>
                    <div class="au_country_location_text"></div>
                    <div class="au_lens_box">
                      <div class="au_lens_img">
                        <img src="/static/img/anniversary/lens/entire.png" alt="" @click="openImage('/static/img/anniversary/lens/entire.png')">
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 关于素材 -->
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

    <!-- 玩家祝福 -->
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
            <input v-model="blessInput" class="write_blessing_ipt" type="text" placeholder="一起来祝FEZ十八岁生日快乐吧！" @keyup.enter="sendBless">
            <div class="write_blessing_btn" @click="sendBless">发送</div>
          </div>
        </div>
      </div>
    </div>

    <!-- 活动解释 -->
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
    const res = await getBlessList('2025')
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
      year: '2025'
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
