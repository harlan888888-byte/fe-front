<template>
  <div class="main">
    <div class="main_content_div">
      <ul class="top_tab_div">
        <li class="this_li" id="activity1">活动报名</li>
      </ul>

      <div class="content_body">
        <div class="top_text">活动列表</div>
        <div class="activity_list">
          <div
            v-for="(item, idx) in activityList"
            :key="idx"
            class="the_activity"
            :state="item.activity_state"
          >
            <div class="activity_head">
              <div class="activity_number">
                <p>活动编号:</p>
                <span>{{ item.activity_number }}</span>
              </div>

              <div class="create_time">
                <p>创建时间:</p>
                <span>{{ item.create_time }}</span>
              </div>

              <div class="activity_sponsor">
                <p>活动策划者:</p>
                <span>{{ item.activity_sponsor }}</span>
              </div>

              <div class="activity_details">
                <a :href="`/town_activities?name=${item.activity_href}`">查看活动详情></a>
              </div>
            </div>

            <div class="activity_body">
              <div class="activity_img">
                <img :src="`/static/img/feztheme/${item.activity_img}`" alt="">
              </div>
              <div class="activity_text">
                <div class="activity_title">{{ item.activity_name }} 第{{ item.activity_number }}期</div>
                <div class="activity_place">活动地点：{{ item.place }}</div>
                <div class="activity_group">分组方式：{{ item.group }}</div>
                <div class="activity_start">开始时间：{{ item.start_time }}</div>
                <div class="activity_sign_stop">报名截止时间：{{ item.stop_time }}</div>
                <div class="activity_people_num">报名人数：<span>{{ item.peopleNum }}</span></div>
                <div class="activity_people_min_num">人数下限：{{ item.min_sign_people_num }}</div>
                <div class="activity_people_max_num">人数上限：<span>{{ item.max_sign_people_num }}</span></div>
                <div class="activity_sign_limit">报名规则：{{ item.sign_up_limit }}</div>
              </div>

              <div class="sign_state_div">
                <span
                  class="sign_state"
                  :style="{ color: item.userSigned ? 'black' : 'red' }"
                >{{ item.userSigned ? '已报名' : '未报名' }}</span>
              </div>
              <div class="sign_button_div">
                <button
                  class="sign_button"
                  :id="item.activity_number"
                  @click="handleSign(item)"
                >{{ signButtonText(item) }}</button>
              </div>
            </div>
          </div>
        </div>

        <div v-if="loading" class="loading_box">
          <div class="loading_logo" title="加载中" id="0">
            <el-icon class="is-loading"><Loading /></el-icon>
          </div>
          <div class="loading_text">活动列表加载中...</div>
        </div>

        <div v-if="showMoreBtn" class="more_btn_box">
          <div class="more_btn" @click="loadMore">加载更多</div>
        </div>
      </div>
    </div>

    <div class="foot"></div>

    <el-dialog
      v-model="formVisible"
      title="报名信息"
      width="500px"
      :close-on-click-modal="false"
      append-to-body
      custom-class="sign_form_div"
    >
      <div class="sign_form">
        <div class="form_info">
          <div class="username_div">
            <span>用户名</span>
            <input v-model="form.username" class="username_ipt" type="text" disabled>
          </div>

          <div class="activity_number_div">
            <span>活动编号</span>
            <input v-model="form.activity_number" class="activity_ipt" type="text" disabled>
          </div>

          <div class="activity_start_time_div">
            <span>比赛开始时间</span>
            <input v-model="form.start_time" class="start_time_ipt" type="text" disabled>
          </div>

          <div class="gamename_div">
            <span>游戏角色名字</span>
            <input
              v-model="form.gamename"
              class="gamename_ipt"
              type="text"
              placeholder="请输入参赛的游戏ID"
              @click="toggleGamenameSelect"
            >
            <div v-show="gamenameSelectVisible" class="gamenameSelect">
              <div
                v-for="(g, i) in gamenameList"
                :key="i"
                class="gamename"
                @click="selectGamename(g.gamename)"
              >{{ g.gamename }}</div>
            </div>
          </div>

          <div class="gamejob_div">
            <span>游戏角色职业</span>
            <select v-model="form.gamejob" class="gamejob_ipt">
              <option value="0">请选择参赛职业</option>
              <option value="战士">战士</option>
              <option value="游侠">游侠</option>
              <option value="法师">法师</option>
              <option value="剑士">剑士</option>
              <option value="拳师">拳师</option>
            </select>
          </div>

          <div class="gametip_div">
            报名前请查看<a class="gametip" @click="showTip">《参赛须知》</a>
          </div>

          <div class="foot_button">
            <button class="yes" @click="submitSign">确定报名!</button>
            <button class="no" @click="formVisible = false">我再想想</button>
          </div>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Loading } from '@element-plus/icons-vue'
import {
  getTheActivity,
  getUserState,
  getSignPeopleNum,
  postSignUp,
  updateGamename,
  getGamename
} from '@/api/activity'
import { useUserStore } from '@/stores'
import { useLoginModal } from '@/composables/useLoginModal'
import { getCurrentTime, getCurrentTimeStr } from '@/utils/legacy'

const router = useRouter()
const userStore = useUserStore()
const { open: openLogin } = useLoginModal()

const activityList = ref([])
const loading = ref(false)
const showMoreBtn = ref(false)
const resNumber = ref(0)
const number = ref(8)
const addNumber = 8
const loadedAll = ref(false)

const formVisible = ref(false)
const gamenameSelectVisible = ref(false)
const gamenameList = ref([])

const form = reactive({
  username: '',
  activity_number: '',
  start_time: '',
  gamename: '',
  gamejob: '0'
})

const signButtonText = (item) => {
  if (item.activity_state == 0) {
    return item.userSigned ? '已报名' : '立即报名'
  } else if (item.activity_state == 1) {
    return '停止报名'
  } else if (item.activity_state == 2) {
    return '活动已结束'
  }
  return ''
}

const checkLogin = () => {
  if (!userStore.isLogin) {
    openLogin({
      tip: '请先登录再报名活动',
      onSuccess: () => loadActivity()
    })
    return false
  }
  return true
}

const loadActivity = async () => {
  if (!checkLogin()) return
  loading.value = true
  try {
    const res = await getTheActivity({
      res_number: resNumber.value,
      number: number.value
    })
    const data = res.data
    if (!Array.isArray(data) || data.length === 0) {
      ElMessage.info('已加载所有活动~')
      loadedAll.value = true
      showMoreBtn.value = false
      return
    }

    const enriched = await Promise.all(
      data.map(async (item) => {
        let userSigned = false
        let peopleNum = ''
        try {
          const stateRes = await getUserState(userStore.username, item.activity_number)
          const stateData = stateRes.data
          if (Array.isArray(stateData) && stateData.length) {
            userSigned = stateData[0].activity_number === item.activity_number
          }
        } catch (e) { /* ignore */ }
        try {
          const numRes = await getSignPeopleNum(item.activity_number)
          peopleNum = numRes.data
        } catch (e) { /* ignore */ }
        return { ...item, userSigned, peopleNum }
      })
    )

    activityList.value = [...activityList.value, ...enriched]

    if (data.length < addNumber) {
      loadedAll.value = true
      showMoreBtn.value = false
    } else {
      showMoreBtn.value = true
    }
  } catch (e) {
    ElMessage.error('加载活动失败')
  } finally {
    loading.value = false
  }
}

const loadMore = () => {
  if (loadedAll.value) return
  resNumber.value = number.value
  number.value += addNumber
  loadActivity()
}

const handleSign = (item) => {
  if (!userStore.isLogin) {
    openLogin({
      tip: '请先登录再报名',
      onSuccess: () => handleSign(item)
    })
    return
  }
  const btnText = signButtonText(item)
  if (btnText === '立即报名') {
    if (Number(item.peopleNum) < Number(item.max_sign_people_num)) {
      form.username = userStore.username
      form.activity_number = item.activity_number
      form.start_time = item.start_time
      form.gamename = ''
      form.gamejob = '0'
      formVisible.value = true
      loadGamename()
    } else {
      ElMessage.warning('很抱歉，报名人数已达到上限，下次来早点吧~')
    }
  } else if (btnText === '已报名') {
    ElMessage.info('你已报名~')
  } else if (btnText === '停止报名') {
    ElMessage.info('报名入口已关闭!')
  } else if (btnText === '活动已结束') {
    ElMessage.info('活动已结束~')
  }
}

const loadGamename = async () => {
  try {
    const res = await getGamename(userStore.username)
    const data = res.data
    if (Array.isArray(data)) {
      gamenameList.value = data.slice(0, 6)
    }
  } catch (e) { /* ignore */ }
}

const toggleGamenameSelect = () => {
  gamenameSelectVisible.value = !gamenameSelectVisible.value
  if (gamenameSelectVisible.value) {
    loadGamename()
  }
}

const selectGamename = async (name) => {
  form.gamename = name
  gamenameSelectVisible.value = false
  try {
    await updateGamename({
      username: userStore.username,
      gamename: name,
      update_time: getCurrentTimeStr()
    })
  } catch (e) { /* ignore */ }
}

const showTip = () => {
  ElMessageBox.alert(
    '1. 确定游戏ID和职业后不能更改！\n2. 必须报名并且游戏ID达到奖励要求才能领奖！\n3. 发送奖励通过报名ID邮递，请确保ID无误！\n4. 活动奖励超过一周不领取将自动收回！！\n5. 请提前5-10分钟到比赛地点集合，比赛准时开始，逾期不候！\n6. 最终解释权归樱花小镇所有。\n祝大家玩得开心~谢谢合作！',
    '参赛须知',
    { closeOnClickModal: true }
  )
}

const submitSign = async () => {
  if (!form.gamename) {
    ElMessage.warning('请填写游戏角色名字')
    return
  }
  if (form.gamejob === '0') {
    ElMessage.warning('请选择游戏角色职业')
    return
  }
  const activityPeriodStr = form.activity_number
  const activityPeriod = activityPeriodStr.substr(0, activityPeriodStr.length - 2)
  try {
    await postSignUp({
      username: form.username,
      activity_number: form.activity_number,
      start_time: form.start_time,
      gamename: form.gamename,
      gamejob: form.gamejob,
      sign_up_time: getCurrentTime(),
      activity_period: activityPeriod,
      if_sign_up: 1
    })
    ElMessage.success('报名成功，请于比赛开始前5-10分钟到达活动地点，谢谢参与~')
    formVisible.value = false
    // refresh
    activityList.value = []
    resNumber.value = 0
    number.value = 8
    loadedAll.value = false
    loadActivity()
  } catch (e) {
    ElMessage.error('报名失败，请稍后重试')
  }
}

onMounted(() => {
  loadActivity()
})
</script>

<style scoped lang="scss">
@import '@/styles/legacy/sign_up.scss';
</style>
