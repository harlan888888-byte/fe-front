﻿﻿﻿<template>
  <div class="main qa_main">
    <div class="center_content">
      <div class="m_content">
        <div class="top_title">猜你想问</div>
        <div class="btn_tags">
          <div
            v-for="tag in tags"
            :key="tag.key"
            class="tag_item"
            :class="{ tag_active: activeTag === tag.key }"
            :id="tag.key"
            @click="activeTag = tag.key"
          >{{ tag.label }}</div>
        </div>

        <div class="question_list">
          <div
            v-for="(item, idx) in currentList"
            :key="idx"
            class="question_child"
          >
            <div class="question" @click="toggle(idx)">
              <p>
                <span class="circle"></span>
                {{ item.question_title }}
              </p>
              <img
                src="/static/img/question_answer/arrow.png"
                alt=""
                :style="{ transform: isOpen(idx) ? 'rotate(-180deg)' : 'rotate(0deg)' }"
              >
            </div>
            <div
              class="answer"
              :ref="el => answerRefs[idx] = el"
            >
              <p>{{ item.answer_content }}</p>
              <a href="" target="_blank"></a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, nextTick, onMounted, watch } from 'vue'

const tags = [
  { key: 'about_game', label: '关于游戏' },
  { key: 'about_account', label: '账号相关' },
  { key: 'about_resources', label: '资源相关' },
  { key: 'about_web', label: '关于网站' }
]

const questionListData = {
  about_game: [
    { question_title: '热门跳山点总结', answer_content: '热门跳山点总结已经以视频的形式进行展示，点击fe专区【战场系统】->【战场跳点】，里面有跳点视频链接。由于校长是第一次录游戏视频，所以可能有很多不足的地方，小伙伴们也可以随时给校长建议哦~目前跳点视频还在继续更新中，感谢大家的关注与支持，敬请期待~' },
    { question_title: '战士、游侠、法师的技能数据有误？', answer_content: '战士、游侠、法师的技能描述是参考老版数据进行开发的，但技能点是正确的，对于有误的技能数据，后期也都会进行修改哦~' },
    { question_title: '建议增加战场称号获得条件以及招式伤害加成', answer_content: '关于战场称号和技能伤害加成的问题，因为很多称号校长暂时还没获得过，所以很多信息校长都不太清楚，不过后期我会把知道的称号先开发出来，然后小伙伴们知道的而校长刚好又不知道的称号，可以留言告诉校长哦~而对于技能伤害加成，校长其实也一直不太清楚具体的数值，所以也不太方便开发，不过校长会尽最大的努力收集数据，若收集好就立马开发~最好，十分感谢大家给校长提提建议，毕竟很多时候，有很多功能校长是会疏忽掉的，所以对网站有疑问或者建议就可以立马告诉我（工具人）哦~感谢大家的关注与支持！' },
    { question_title: '为什么现在无法删除角色？同一账号下最多能创建几个角色？', answer_content: '删除角色的功能在几年前已经被官方移除，主要是为了避免有人盗号、删号的情况。现在同一账号下最多能创建6个角色，如果不够位置的话可以到官网创建子账号或者重新注册账号哦~' },
    { question_title: '登录游戏时提示“未定义的错误”怎么办？', answer_content: '原因就是该账号未进行实名认证（很多回归玩家都遇到类似的问题），解决方案就是到易玩通官网进行实名认证，最重要的是你得记得当初该账号注册时用到的身份证号和对应的姓名，假如知道身份证，也知道账号的密保，那就可以在官网上直接认证。假如忘记了密保，那就需要联系客服，告知他身份证号和姓名，就能人工认证，如果你忘记了身份证号，那这个账号基本无法登录了。（校长的大号就是忘记了身份证，导致无了- -、）' },
    { question_title: '为什么我登录游戏的时候选择完人物之后加载一直黑屏?', answer_content: '这种情况大概率是网络不好导致，我是通过游戏加速器更换代理才能登录，或者用手机开热点，然后电脑连手机热点解决。' },
    { question_title: '为什么游戏更新的时候提示“无法下载更新文件，重试3次失败”?', answer_content: '这种情况大概率是网络不好导致，建议换一个网络后重新更新试试，可以蹭别人家wifi或者连手机热点后重新更新=v=' }
  ],
  about_account: [
    { question_title: '为什么要注册账号', answer_content: '由于后续部分功能，例如社区功能，站内活动等等需要账号信息功能，所以校长建议大家注册账号。若有疑问，可联系我们。官方唯一QQ群：160573232。' },
    { question_title: '账号安全问题', answer_content: '请注意，樱花小镇官方不会以任何形式索要你的账号密码等等个人信息，任何冒充官方人员索要您账号密码等个人信息的邮件均为诈骗，如官方确实需要向您核实注册身份信息，会使用1227393412@qq.com向您发送信息，请大家注意辨别！官方仅使用1227393412@qq.com邮箱地址向您发送邮件，其余邮件均不可信，如有任何疑问，请私聊群内任意管理询问，官方唯一QQ群：160573232，请您提高警惕，切勿上当受骗！' },
    { question_title: '账号名是什么？', answer_content: '账号名具有唯一性，而且一旦创建就不能再更改，遵循“先到先得”的原则。' },
    { question_title: '账号名忘记了怎么办？', answer_content: '若账号名丢失，个人账号可以通过绑定的邮箱，验证信息后查看。' },
    { question_title: '昵称是什么？', answer_content: '是您对外展示的身份标识，可随时更改。昵称命名格式：只能由1-10位中文、数字或英文字母组成。' },
    { question_title: '昵称规则', answer_content: '昵称取名应符合法律法规、政策规范，不得出现含有政治倾向、政治敏感、宗教、色情低俗、赌博、性别歧视、种族歧视、暴力血腥、恐怖内容等违反公序良俗或其他不适宜出现的内容；若出现以上内容，官方有必要对昵称进行强行修改并警告，多次不改将可能面临停禁或封号等处理。' },
    { question_title: '邮箱为什么收不到验证码等信息？', answer_content: '邮件发送具有一定的延迟请等待一段时间后再次查询；检查邮件垃圾箱中是否有邮件信息；若长时间无法获取邮件，可联系客服。' },
    { question_title: '为什么我的账号被永久封停？', answer_content: '凡是ID（用户名)/昵称，头像等使用国家相关部门和相关人物及其他严重违规情况将被立即永久封停。' },
    { question_title: '不小心泄露了账号信息,使账号丢失怎么办？', answer_content: '请妥善保管自己的账号信息，勿泄露给其他人。【樱花小镇网】不支持账号交易等行为，请自行承担任何由账号泄露或被盗（包括账号交易）引发的损失。如果您发现账号信息泄露，请及时更改密码，同时检查邮箱有效性，以减少可能的损失。' },
    { question_title: '密码忘记了怎么办？', answer_content: '若密码丢失，个人账号可以通过绑定的邮箱，验证信息后重置密码。' }
  ],
  about_resources: [
    { question_title: '要不要在网站上放一个下载游戏的链接？', answer_content: '由于本网站服务器的宽带速度并不是快，所以在本网站下载资源可能会有点慢，建议大家进入一下QQ群：160573232，里面有易玩通平台和幻想大陆游戏等等的文件供大家下载，安全又快速。若有不便，敬请原谅~' },
    { question_title: '为什么要加群？如何加群？', answer_content: '最初开发专题站的时候校长其实也没想过要建QQ群，因为我也不是一个很爱看QQ信息的人，而且考虑到大家进多一个群又得花精力去留意群信息，这样对大家也麻烦，但随着网站逐渐的开发，内容也越来越多，我也看到很多大家的留言，但是校长也没办法立刻回复，因为校长也不知道留言者是谁，所以暂时的方案就是要么开发一个用户系统，但部分功能可能需要大家登录；要么就是进QQ群了，我相信大家平时一般都用QQ或者微信聊天，所以进群可能会更方便校长来解答大家的疑问或建议，暂时只有QQ群，如果大家觉得平时更习惯用微信，也可以留言给校长，我也视人数来决定是否开个微信群。最后比较重要的就是，本网站的服务器大概在3月份左右就到期了，所以校长到时候很大可能需要更换一个时间更长的服务器、注册域名等等、所以这个服务器大概率是要舍弃的，也导致网站的网址会有所更改，因此还是希望大家能进群就进群，也方便到时候把重要通知第一时间告诉大家。不便之处，敬请原谅。最后附上QQ群：160573232' },
    { question_title: '关于网站文字、图片、视频问题', answer_content: '网站使用的大部分图片均出自幻想大陆官方网站或来自于网络，图片使用仅用作推广幻想大陆游戏使用，不做任商业用途或获取金钱，版权归属原作者，如涉侵权，请联系删除，联系方式QQ：1227393412' }
  ],
  about_web: [
    { question_title: '本网站多长时间更新一次？', answer_content: '现在还没有定一个具体的时间，校长暂时是每天一更或两天一更哦~' },
    { question_title: '为什么有时候无法访问网站？', answer_content: '有可能是刚好遇到校长在更新网站，此时需要重启服务器，网站就会出现短时间的崩溃，从而导致大家无法访问，但这种情况往往不会持续很久。也有可能是因为服务器崩溃，这种情况就会出现长时间无法访问网站，此时大家可以主动联系校长，校长会第一时间处理。联系方式：QQ群：160573232' }
  ]
}

const activeTag = ref('about_game')
const openMap = ref({}) // { 0: true, 2: true }
const answerRefs = ref({})

const currentList = computed(() => questionListData[activeTag.value] || [])

// 切换标签时全部关闭（瞬间收起，不要 transition 动画）
watch(activeTag, () => {
  openMap.value = {}
  nextTick(() => {
    Object.values(answerRefs.value).forEach(el => {
      if (el) {
        el.style.transition = 'none'       // 关掉动画
        el.style.height = '0px'
        void el.offsetHeight               // 强制 reflow
        el.style.transition = ''           // 恢复动画
      }
    })
  })
})

const isOpen = (idx) => !!openMap.value[idx]

const toggle = async (idx) => {
  const el = answerRefs.value[idx]
  if (!el) return

  if (openMap.value[idx]) {
    // 关闭：从当前像素高度 → 0px（transition 生效）
    el.style.height = el.scrollHeight + 'px'
    void el.offsetHeight // 强制 reflow
    el.style.height = '0px'
    delete openMap.value[idx]
    openMap.value = { ...openMap.value }
  } else {
    // 打开：设 auto 读出高度 → 从 0 → 像素（transition 生效）
    openMap.value[idx] = true
    openMap.value = { ...openMap.value }
    await nextTick()
    el.style.height = 'auto'
    const h = el.scrollHeight + 'px'
    el.style.height = '0px'
    void el.offsetHeight
    el.style.height = h
  }
}

// 初始化：所有答案元素先设 0px（瞬间，不要 transition）
onMounted(() => {
  Object.values(answerRefs.value).forEach(el => {
    if (el) {
      el.style.transition = 'none'
      el.style.height = '0px'
      void el.offsetHeight
      el.style.transition = ''
    }
  })
})
</script>

<style scoped lang="scss">
@import '@/styles/legacy/question_answer.scss';

/* 移动端：全局 legacy 的 .main{display:none} 会隐藏本页，这里显式恢复并适配窄屏 */
@media screen and (max-width: 800px) {
  .main.qa_main {
    display: block !important;
    overflow: visible !important;
    min-width: 0 !important;
    margin-top: 0;
    /* 覆盖全局 index.scss 的 .main { padding: 8px !important } */
    padding: 12px 24px 24px !important;
  }

  .qa_main .center_content {
    min-width: 0 !important;
    max-width: 100% !important;
  }

  .m_content {
    padding-top: 0;
  }

  .top_title {
    margin: 8px 0 14px;
    font-size: 19px;
    line-height: 1.4;
  }

  .btn_tags {
    flex-wrap: wrap;
    gap: 8px;
    margin-bottom: 10px;
  }

  .tag_item {
    margin-right: 0;
    padding: 5px 10px;
    font-size: 13px;
    line-height: 20px;
  }

  .question {
    height: auto;
    min-height: 52px;
    padding: 10px 0;
    /* 左右图标与问题文字顶部对齐，而不是垂直居中 */
    align-items: flex-start;
  }

  .question p {
    font-size: 14px;
    line-height: 1.6;
    padding-right: 8px;
    align-items: flex-start;
  }

  /* 蓝点与第一行文字居中对齐；禁止被长文本压缩成椭圆 */
  .circle {
    flex: 0 0 6px;
    margin-top: 8px;
  }

  /* 展开箭头与第一行文字居中对齐 */
  .question img {
    margin-top: 2px;
  }

  .question_list {
    padding-bottom: 40px;
  }

  .answer p {
    margin-bottom: 14px;
    font-size: 13.5px;
    line-height: 1.8;
  }
}
</style>
