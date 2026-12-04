<template>
  <div class="main_content_div">
    <ul class="top_tab_div">
      <li
        id="key_change"
        :class="{ this_li: activeTab === 'key_change' }"
        @click="activeTab = 'key_change'"
      >键位修改</li>
      <li
        id="key_code"
        :class="{ this_li: activeTab === 'key_code' }"
        @click="activeTab = 'key_code'"
      >键位代码表</li>
    </ul>

    <div class="content_div">
      <!-- 键位修改页 -->
      <template v-if="activeTab === 'key_change'">
        <div class="top_tip">
          提醒：建议使用PC端访问本页面，修改按键时有任何问题请进QQ群：160573232<br />
          注意：修改按键前建议先备份原键位文件，或下载原键位文件提示版<a href="/static/file/key/Inputdef.ini" download="Inputdef.ini">Inputdef.ini</a><br />
          修改键位只需把下载的&ldquo;Inputdef.ini&rdquo;文件覆盖到游戏根目录里的【Data】文件夹里即可（详情请看<a href="/static/file/key/key_file_position.png" target="_blank">步骤图</a>）<br />
          改键教学视频：<a href="https://www.bilibili.com/video/BV1KDUqY5Emg" target="_blank">https://www.bilibili.com/video/BV1KDUqY5Emg</a><br />
          ※改键文件生效的两种方法：<br />
          1、修改Inputdef.ini文件后重启游戏<br />
          2、在游戏界面里点击右下角的【系统→按键设置→按键设置→关闭按键设置弹窗】 键位即刻生效（前提游戏必须为窗口模式，如果是全屏模式则需要通过方法1实现）<br />
          ※提醒：怎么看当前是窗口还是全屏模式？在易玩通登录器输入账密时，打开右下角的“游戏设置”，点“屏幕大小”项，查看“全屏显示”是否勾上，没勾就是窗口模式，勾了就是全屏模式。<br />
          改键功能更新于：2024年11月23日，后续还会不断开放更多键位修改。<br />
          (近期更新：新增了快捷键F1-F5)
        </div>

        <div class="content_tip">键位设置</div>
        <div class="content_box">
          <div class="cb_tip">
            提示：鼠标左键点击键位可对其修改，右键点击键位可对其清空。<br />
            提醒：多个键位设置同一个按键时，产生键位冲突可能会导致其中一个失效或同时生效。
          </div>
          <div class="kp_box">
            <div class="kp_region kp_base">
              <div class="region_title">基本键位</div>
              <div class="region_key_box">
                <div
                  v-for="k in baseKeys"
                  :key="k.kid"
                  :id="k.kid"
                  class="kp_item"
                  :title="updateData[k.kid].key === 'key_none' ? '未设置键位' : updateData[k.kid].key"
                  @click="openKeySet(k)"
                  @contextmenu.prevent="clearKey(k.kid)"
                >
                  <div class="kp_key_name">{{ k.kname }}</div>
                  <div class="kp_ipt">{{ displayKey(k.kid) }}</div>
                </div>
              </div>
            </div>

            <div class="kp_region kp_shortcut">
              <div class="region_title">快捷键1-5</div>
              <div class="region_key_box">
                <div
                  v-for="k in shortcutKeys"
                  :key="k.kid"
                  :id="k.kid"
                  class="kp_item"
                  :title="updateData[k.kid].key === 'key_none' ? '未设置键位' : updateData[k.kid].key"
                  @click="openKeySet(k)"
                  @contextmenu.prevent="clearKey(k.kid)"
                >
                  <div class="kp_key_name">{{ k.kname }}</div>
                  <div class="kp_ipt">{{ displayKey(k.kid) }}</div>
                </div>
              </div>
            </div>

            <div class="kp_region kp_base_skill">
              <div class="region_title">常规技能栏键位</div>
              <div class="region_key_box">
                <div
                  v-for="k in baseSkillKeys"
                  :key="k.kid"
                  :id="k.kid"
                  class="kp_item"
                  :title="updateData[k.kid].key === 'key_none' ? '未设置键位' : updateData[k.kid].key"
                  @click="openKeySet(k)"
                  @contextmenu.prevent="clearKey(k.kid)"
                >
                  <div class="kp_key_name">{{ k.kname }}</div>
                  <div class="kp_ipt">{{ displayKey(k.kid) }}</div>
                </div>
              </div>
            </div>

            <div class="kp_region kp_fast_skill">
              <div class="region_title">轮盘技能栏键位(快捷施放)</div>
              <div class="region_key_box">
                <div
                  v-for="k in fastSkillKeys"
                  :key="k.kid"
                  :id="k.kid"
                  class="kp_item"
                  :title="updateData[k.kid].key === 'key_none' ? '未设置键位' : updateData[k.kid].key"
                  @click="openKeySet(k)"
                  @contextmenu.prevent="clearKey(k.kid)"
                >
                  <div class="kp_key_name">{{ k.kname }}</div>
                  <div class="kp_ipt">{{ displayKey(k.kid) }}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 固定操作栏 -->
        <div class="file_operate_fixed">
          <div class="fo_tip_box" v-show="foTip">{{ foTip }}</div>
          <div class="fo_box">
            <div class="fo_left_box">
              <div
                class="fo_create fo_btn"
                title="将键位覆盖到“Inputdef.ini”文件，详看改键教学视频或进群咨询"
                @click="createFile"
                @mouseenter="foTip = '将键位覆盖到“Inputdef.ini”文件，详看改键教学视频或进群咨询'"
                @mouseleave="foTip = ''"
              >生成并下载文件</div>
              <div
                class="fo_keep fo_btn"
                title="保存到我的键位库"
                @click="openKeepDialog"
                @mouseenter="foTip = '保存到我的键位库'"
                @mouseleave="foTip = ''"
              >保存键位</div>
              <div
                class="fo_mykey fo_btn"
                title="查看已保存的键位"
                @click="openMyKeyBox"
                @mouseenter="foTip = '查看已保存的键位'"
                @mouseleave="foTip = ''"
              >我的键位库</div>
              <div
                class="fo_detailed fo_btn"
                title="修改键位后的对应源码，可根据自身需求自行研究或修改源码"
                @click="showDetailed"
                @mouseenter="foTip = '修改键位后的对应源码，可根据自身需求自行研究或修改源码'"
                @mouseleave="foTip = ''"
              >查看源码</div>
              <div
                class="fo_reset fo_btn"
                title="把所有键位恢复默认"
                @click="resetKeys"
                @mouseenter="foTip = '把所有键位恢复默认'"
                @mouseleave="foTip = ''"
              >重置键位</div>
            </div>
          </div>
        </div>
      </template>

      <!-- 键位代码表页 -->
      <template v-else>
        <div class="top_tip">
          提醒：不同设备的按键可能会存在代码偏差，以下键位代码和按键位置仅供参考。默认键位请查看<a
            href="/operation"
          >基本操作</a><br />
          如果代码表出现错误请联系校长修改，个别未知代码有靓仔知道的也可以告诉校长！好人一生平安！
        </div>
        <div class="content_tip">键位代码表</div>
        <div class="content_box">
          <div class="key_table_box">
            <table
              border="1"
              cellpadding="0"
              cellspacing="1"
              bordercolor="#fff8f2"
              bgcolor="#fe9a41"
              align="center"
              class="key_code_table"
            >
              <tbody>
                <tr align="center">
                  <td bordercolor="#ffeddf" bgcolor="#ffeddf" style="font-weight: bolder">键位代码</td>
                  <td bordercolor="#ffeddf" bgcolor="#ffeddf" style="font-weight: bolder">键位</td>
                  <td bordercolor="#ffeddf" bgcolor="#ffeddf" style="font-weight: bolder">备注</td>
                </tr>
                <tr v-for="(row, i) in keyCodeInfo" :key="i" align="center">
                  <td bordercolor="#ffeddf" bgcolor="#ffeddf">{{ row.key_code }}</td>
                  <td bordercolor="#ffeddf" bgcolor="#ffeddf">{{ row.key }}</td>
                  <td bordercolor="#ffeddf" bgcolor="#ffeddf">{{ row.notes }}</td>
                </tr>
                <tr align="center">
                  <td colspan="3" bordercolor="#ffeddf" bgcolor="#ffeddf">以上数据更新于：2024年8月20日</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </template>
    </div>

    <!-- 保存键位弹窗 -->
    <el-dialog v-model="keepDialogVisible" title="设置键位名" width="420px" :close-on-click-modal="false" append-to-body>
      <el-input
        v-model="keepKbName"
        placeholder="取个好记的名字吧！(不超过10个字)"
        maxlength="10"
        @keyup.enter="confirmKeep"
      />
      <template #footer>
        <el-button @click="keepDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="confirmKeep">保存</el-button>
      </template>
    </el-dialog>

    <!-- 重命名键位弹窗 -->
    <el-dialog v-model="renameDialogVisible" title="修改键位名" width="420px" :close-on-click-modal="false" append-to-body>
      <el-input
        v-model="renameKbName"
        placeholder="修改键位名称(不超过10个字)"
        maxlength="10"
        @keyup.enter="confirmRename"
      />
      <template #footer>
        <el-button @click="renameDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="confirmRename">保存</el-button>
      </template>
    </el-dialog>

    <!-- 弹窗层：统一 Teleport 到 body，避免父级堆叠上下文/overflow 导致 fixed 定位异常 -->
    <Teleport to="body">
      <!-- 键位设置弹窗 -->
      <div class="key_set_box" v-show="keySetVisible">
        <div class="key_set_box_item">
          <div class="ks_tip">请按任意键以设置该键位</div>

          <div class="ks_body">
            <div class="ksv_box">
              <div class="key_set_name_box">
                <span class="key_set_name">{{ keySetName }}：</span>
                <span class="key_set_val">{{ keySetDisplay }}</span>
              </div>
            </div>

            <div class="key_set_operate_box">
              <div class="key_set_confirm_btn kso_btn" @click="confirmKeySet">确定</div>
              <div class="key_set_back_btn kso_btn" @click="cancelKeySet">取消</div>
              <div class="key_set_init_btn kso_btn" @click="defaultKeySet">默认</div>
            </div>

            <div class="key_set_mouse_box">
              <div id="mouse_left" class="mouse_set" @click="setMouseKey('ml', '鼠标左键')">左键</div>
              <div id="mouse_right" class="mouse_right mouse_set" @click="setMouseKey('mr', '鼠标右键')">右键</div>
              <div id="mouse_center" class="mouse_center mouse_set" @click="setMouseKey('mc', '鼠标中键')">中键</div>
              <div id="mouse_forward" class="mouse_forward mouse_set" @click="setMouseKey('mf', '鼠标侧键(前)')">侧键(前)</div>
              <div id="mouse_back" class="mouse_back mouse_set" @click="setMouseKey('mb', '鼠标侧键(后)')">侧键(后)</div>
            </div>
          </div>
        </div>
      </div>

      <!-- 文件输出 textarea -->
      <div class="file_output" v-show="fileOutputVisible">
        <div class="fout_box">
          <div class="fout_top_box">
            <div class="fout_title">键位源码</div>
            <div class="fout_close" @click="fileOutputVisible = false">x</div>
          </div>
          <div class="fout_textarea_box">
            <textarea class="output_val" v-model="outputText" cols="30" rows="10"></textarea>
          </div>
        </div>
      </div>

      <!-- 我的键位库弹窗 -->
      <div class="my_key_box" v-show="myKeyBoxVisible">
        <div class="mkb_nav">
          <div class="mkb_top">
            <div class="mkb_title">键位库</div>
            <div class="mkb_close" @click="myKeyBoxVisible = false">x</div>
          </div>
          <div class="mkb_body">
            <div class="mkb_table">
              <div class="mkb_head">
                <div class="mkb_number_head mkbh">序号</div>
                <div class="mkb_number_head mkbh">状态</div>
                <div class="mkb_number_head mkbh">键位名称</div>
                <div class="mkb_number_head mkbh">操作栏</div>
              </div>
              <div class="mkb_list_box">
                <div class="mkb_list" v-if="kbList.length">
                  <div
                    v-for="(item, i) in kbList"
                    :key="item.kb_id"
                    class="mkb_item"
                    :id="item.kb_id"
                    :kb_type="item.if_share == '1' ? 'open' : 'close'"
                  >
                    <div class="mkb_number mkbl_data">{{ i + 1 }}</div>
                    <div class="mkb_share_type mkbl_data">{{ item.if_share == '1' ? '公开' : '私密' }}</div>
                    <div
                      class="mkb_kb_name mkbl_data"
                      :title="item.kb_name + '（点击可修改名称）'"
                      @click="openRename(item)"
                    >{{ item.kb_name }}</div>
                    <div class="mkb_operation_nav mkbl_data">
                      <div class="mkb_use_btn mkb_btn" title="使用该键位" @click="useKb(item)">使用</div>
                      <div
                        class="mkb_type_btn mkb_btn"
                        :title="item.if_share == '1' ? '把键位修改成仅自己可见' : '把键位修改成公开可见（公开后才可进行分享）'"
                        @click="toggleShare(item)"
                      >{{ item.if_share == '1' ? '设为私密' : '设为公开' }}</div>
                      <div
                        class="mkb_share_btn mkb_btn"
                        :share_code="item.share_code"
                        title="分享此键位（复制链接）"
                        @click="shareKb(item)"
                      >分享</div>
                      <div class="mkb_del_btn mkb_btn" title="删除该键位" @click="deleteKb(item)">删除</div>
                    </div>
                  </div>
                </div>
                <div class="mkb_list" v-else>
                  <span>暂无键位信息，快去保存您的第一个键位吧！</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup>
import { reactive, ref, computed, onMounted, onUnmounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { useRoute } from 'vue-router'
import {
  initInfo,
  getKb,
  keepKb,
  getKbShare,
  updateShare,
  delKb,
  updateKbName,
  keyRes
} from '@/api/key'
import { storage } from '@/utils/legacy'

const route = useRoute()

/* =========================================================
 * 默认键位数据
 * ======================================================= */
const createInitData = () => ({
  head_info: '',
  move_forward: { key: 'W', key_code: 'KB_W' },
  move_back: { key: 'S', key_code: 'KB_S' },
  move_left: { key: 'A', key_code: 'KB_A' },
  move_right: { key: 'D', key_code: 'KB_D' },
  step_left: { key: 'Q', key_code: 'KB_Q' },
  step_right: { key: 'E', key_code: 'KB_E' },
  autorun: { key: 'R', key_code: 'KB_R' },
  jump: { key: 'Space', key_code: 'KB_SPACE' },
  trade_permission: { key: 'T', key_code: 'KB_T' },
  short_cut: { key: 'Y', key_code: 'KB_Y' },
  status: { key: 'U', key_code: 'KB_U' },
  item: { key: 'I', key_code: 'KB_I' },
  army: { key: 'O', key_code: 'KB_O' },
  pt: { key: 'P', key_code: 'KB_P' },
  item_1: { key: 'F', key_code: 'KB_F' },
  item_2: { key: 'G', key_code: 'KB_G' },
  help: { key: 'H', key_code: 'KB_H' },
  expression: { key: 'J', key_code: 'KB_J' },
  skill: { key: 'K', key_code: 'KB_K' },
  friend: { key: 'L', key_code: 'KB_L' },
  select: { key: 'Z', key_code: 'KB_Z' },
  chat: { key: 'X', key_code: 'KB_X' },
  sitdown: { key: 'C', key_code: 'KB_C' },
  system_set: { key: 'V', key_code: 'KB_V' },
  black_list: { key: 'B', key_code: 'KB_B' },
  chat_set: { key: 'N', key_code: 'KB_N' },
  map: { key: 'M', key_code: 'KB_M' },
  set_map: { key: ',', key_code: 'KB_COMMA' },
  task: { key: '.', key_code: 'KB_PERIOD' },
  search: { key: '/', key_code: 'KB_SLASH' },
  icon_chat: { key: '左Shift', key_code: 'KB_LSHIFT' },
  short_cut_page_left: { key: '左Ctrl', key_code: 'KB_LCONTROL' },
  short_cut_page_right: { key: '右Ctrl', key_code: 'KB_RCONTROL' },
  change_cursor_left: { key: '左ALT', key_code: 'KB_LMENU' },
  change_cursor_right: { key: '右ALT', key_code: 'KB_RMENU' },

  SHORTCUT_1: { key: 'F1', key_code: 'KB_F1' },
  SHORTCUT_2: { key: 'F2', key_code: 'KB_F2' },
  SHORTCUT_3: { key: 'F3', key_code: 'KB_F3' },
  SHORTCUT_4: { key: 'F4', key_code: 'KB_F4' },
  SHORTCUT_5: { key: 'F5', key_code: 'KB_F5' },

  SELECT_SKILL1: { key: '1', key_code: 'KB_1' },
  SELECT_SKILL2: { key: '2', key_code: 'KB_2' },
  SELECT_SKILL3: { key: '3', key_code: 'KB_3' },
  SELECT_SKILL4: { key: '4', key_code: 'KB_4' },
  SELECT_SKILL5: { key: '5', key_code: 'KB_5' },
  SELECT_SKILL6: { key: '6', key_code: 'KB_6' },
  SELECT_SKILL7: { key: '7', key_code: 'KB_7' },
  SELECT_SKILL8: { key: '8', key_code: 'KB_8' },

  SKILL_MODE1a: { key: 'key_none', key_code: 'NONE' },
  SKILL_MODE1b: { key: 'key_none', key_code: 'NONE' },
  SKILL_MODE1c: { key: 'key_none', key_code: 'NONE' },
  SKILL_MODE1d: { key: 'key_none', key_code: 'NONE' },
  SKILL_MODE2a: { key: 'key_none', key_code: 'NONE' },
  SKILL_MODE2b: { key: 'key_none', key_code: 'NONE' },
  SKILL_MODE2c: { key: 'key_none', key_code: 'NONE' },
  SKILL_MODE2d: { key: 'key_none', key_code: 'NONE' }
})

const initData = createInitData()
const updateData = reactive(createInitData())

/* =========================================================
 * 键位定义列表
 * ======================================================= */
const keyObj = [
  { kid: 'move_forward', kname: '前移动', type: 'base' },
  { kid: 'move_back', kname: '后移动', type: 'base' },
  { kid: 'move_left', kname: '左移动', type: 'base' },
  { kid: 'move_right', kname: '右移动', type: 'base' },
  { kid: 'step_left', kname: '小跳左', type: 'base' },
  { kid: 'step_right', kname: '小跳右', type: 'base' },
  { kid: 'autorun', kname: '自动前进', type: 'base' },
  { kid: 'jump', kname: '跳跃', type: 'base' },
  { kid: 'trade_permission', kname: '交易', type: 'base' },
  { kid: 'short_cut', kname: '快捷键设置', type: 'base' },
  { kid: 'status', kname: '状态', type: 'base' },
  { kid: 'item', kname: '背包', type: 'base' },
  { kid: 'army', kname: '部队', type: 'base' },
  { kid: 'pt', kname: '同意组队', type: 'base' },
  { kid: 'item_1', kname: '快捷道具1', type: 'base' },
  { kid: 'item_2', kname: '快捷道具2', type: 'base' },
  { kid: 'help', kname: '帮助', type: 'base' },
  { kid: 'expression', kname: '表情', type: 'base' },
  { kid: 'skill', kname: '技能', type: 'base' },
  { kid: 'friend', kname: '好友列表', type: 'base' },
  { kid: 'select', kname: '选择目标', type: 'base' },
  { kid: 'chat', kname: '开关聊天窗', type: 'base' },
  { kid: 'sitdown', kname: '蹲下', type: 'base' },
  { kid: 'system_set', kname: '系统设置', type: 'base' },
  { kid: 'black_list', kname: '黑名单', type: 'base' },
  { kid: 'chat_set', kname: '聊天窗设置', type: 'base' },
  { kid: 'map', kname: '转换地图', type: 'base' },
  { kid: 'set_map', kname: '缩放地图', type: 'base' },
  { kid: 'task', kname: '任务', type: 'base' },
  { kid: 'search', kname: '搜索', type: 'base' },
  { kid: 'icon_chat', kname: '表情轮盘', type: 'base' },
  { kid: 'short_cut_page_left', kname: '切快捷页左', type: 'base' },
  { kid: 'short_cut_page_right', kname: '切快捷页右', type: 'base' },
  { kid: 'change_cursor_left', kname: '切换光标左', type: 'base' },
  { kid: 'change_cursor_right', kname: '切换光标右', type: 'base' },

  { kid: 'SHORTCUT_1', kname: '快捷键1', type: 'shortcut' },
  { kid: 'SHORTCUT_2', kname: '快捷键2', type: 'shortcut' },
  { kid: 'SHORTCUT_3', kname: '快捷键3', type: 'shortcut' },
  { kid: 'SHORTCUT_4', kname: '快捷键4', type: 'shortcut' },
  { kid: 'SHORTCUT_5', kname: '快捷键5', type: 'shortcut' },

  { kid: 'SELECT_SKILL1', kname: '技能1', type: 'base_skill' },
  { kid: 'SELECT_SKILL2', kname: '技能2', type: 'base_skill' },
  { kid: 'SELECT_SKILL3', kname: '技能3', type: 'base_skill' },
  { kid: 'SELECT_SKILL4', kname: '技能4', type: 'base_skill' },
  { kid: 'SELECT_SKILL5', kname: '技能5', type: 'base_skill' },
  { kid: 'SELECT_SKILL6', kname: '技能6', type: 'base_skill' },
  { kid: 'SELECT_SKILL7', kname: '技能7', type: 'base_skill' },
  { kid: 'SELECT_SKILL8', kname: '技能8', type: 'base_skill' },

  { kid: 'SKILL_MODE1a', kname: '技能1', type: 'fast_skill' },
  { kid: 'SKILL_MODE1b', kname: '技能2', type: 'fast_skill' },
  { kid: 'SKILL_MODE1c', kname: '技能3', type: 'fast_skill' },
  { kid: 'SKILL_MODE1d', kname: '技能4', type: 'fast_skill' },
  { kid: 'SKILL_MODE2a', kname: '技能5', type: 'fast_skill' },
  { kid: 'SKILL_MODE2b', kname: '技能6', type: 'fast_skill' },
  { kid: 'SKILL_MODE2c', kname: '技能7', type: 'fast_skill' },
  { kid: 'SKILL_MODE2d', kname: '技能8', type: 'fast_skill' }
]

const baseKeys = computed(() => keyObj.filter((k) => k.type === 'base'))
const shortcutKeys = computed(() => keyObj.filter((k) => k.type === 'shortcut'))
const baseSkillKeys = computed(() => keyObj.filter((k) => k.type === 'base_skill'))
const fastSkillKeys = computed(() => keyObj.filter((k) => k.type === 'fast_skill'))

/* =========================================================
 * 键码映射（移植自 key_code.js set_code_fn）
 * ======================================================= */
const setCodeFn = (key) => {
  key = 'key_' + key
  const setCodeObj = {
    key_none: 'NONE',
    key_ml: 'MBTN_1', // 左键
    key_mr: 'MBTN_2', // 右键
    key_mc: 'MBTN_3', // 中键
    key_mb: 'MBTN_4', // 侧后键
    key_mf: 'MBTN_5', // 侧前键
    key_27: 'KB_ESCAPE',
    key_112: 'KB_F1',
    key_113: 'KB_F2',
    key_114: 'KB_F3',
    key_115: 'KB_F4',
    key_116: 'KB_F5',
    key_117: 'KB_F6',
    key_118: 'KB_F7',
    key_119: 'KB_F8',
    key_120: 'KB_F9',
    key_121: 'KB_F10',
    key_122: 'KB_F11',
    key_123: 'KB_F12',
    key_48: 'KB_0',
    key_49: 'KB_1',
    key_50: 'KB_2',
    key_51: 'KB_3',
    key_52: 'KB_4',
    key_53: 'KB_5',
    key_54: 'KB_6',
    key_55: 'KB_7',
    key_56: 'KB_8',
    key_57: 'KB_9',
    key_65: 'KB_A',
    key_66: 'KB_B',
    key_67: 'KB_C',
    key_68: 'KB_D',
    key_69: 'KB_E',
    key_70: 'KB_F',
    key_71: 'KB_G',
    key_72: 'KB_H',
    key_73: 'KB_I',
    key_74: 'KB_J',
    key_75: 'KB_K',
    key_76: 'KB_L',
    key_77: 'KB_M',
    key_78: 'KB_N',
    key_79: 'KB_O',
    key_80: 'KB_P',
    key_81: 'KB_Q',
    key_82: 'KB_R',
    key_83: 'KB_S',
    key_84: 'KB_T',
    key_85: 'KB_U',
    key_86: 'KB_V',
    key_87: 'KB_W',
    key_88: 'KB_X',
    key_89: 'KB_Y',
    key_90: 'KB_Z',
    key_96: 'KB_NUMPAD0',
    key_97: 'KB_NUMPAD1',
    key_98: 'KB_NUMPAD2',
    key_99: 'KB_NUMPAD3',
    key_100: 'KB_NUMPAD4',
    key_101: 'KB_NUMPAD5',
    key_102: 'KB_NUMPAD6',
    key_103: 'KB_NUMPAD7',
    key_104: 'KB_NUMPAD8',
    key_105: 'KB_NUMPAD9',
    key_106: 'KB_MULTIPLY',
    key_107: 'KB_ADD',
    key_109: 'KB_SUBTRACT',
    key_110: 'KB_DECIMAL',
    key_111: 'KB_DIVIDE',
    key_144: 'KB_NUMLOCK',
    key_192: 'KB_GRAVE',
    key_9: 'KB_TAB',
    key_20: 'KB_CAPITAL',
    key_lt16: 'KB_LSHIFT',
    key_lt17: 'KB_LCONTROL',
    key_lt18: 'KB_LMENU',
    key_lt91: 'KB_LWIN',
    key_32: 'KB_SPACE',
    key_189: 'KB_MINUS',
    key_187: 'KB_EQUALS',
    key_8: 'KB_BACK',
    key_219: 'KB_LBRACKET',
    key_221: 'KB_RBRACKET',
    key_220: 'KB_BACKSLASH',
    key_186: 'KB_SEMICOLON',
    key_13: 'KB_RETURN',
    key_188: 'KB_COMMA',
    key_190: 'KB_PERIOD',
    key_191: 'KB_SLASH',
    key_rt16: 'KB_RSHIFT',
    key_rt17: 'KB_RCONTROL',
    key_rt18: 'KB_RMENU',
    key_33: 'KB_PRIOR',
    key_34: 'KB_NEXT',
    key_35: 'KB_END',
    key_36: 'KB_HOME',
    key_37: 'KB_LEFT',
    key_38: 'KB_KB_UPRMENU',
    key_39: 'KB_RIGHT',
    key_40: 'KB_DOWN',
    key_45: 'KB_INSERT',
    key_46: 'KB_DELETE',
    key_93: 'KB_APPS',
    key_19: 'KB_PAUSE',
    key_145: 'KB_SCROLL'
  }
  return setCodeObj[key]
}

/* =========================================================
 * 键位代码表（移植自 key_code.js key_code_fn）
 * ======================================================= */
const keyCodeFn = () => [
  { key_code: 'NONE', key: '', notes: '空，取消该键位设置' },
  { key_code: 'KB_ESCAPE', key: 'Esc', notes: '' },
  { key_code: 'KB_F1 ~ KB_F12', key: 'F1 ~ F12', notes: '键盘上方F1 ~ F12' },
  { key_code: 'KB_0 ~ KB_9', key: '0 ~ 9', notes: '键盘横向数字键0 ~ 9' },
  { key_code: 'KB_NUMPAD0 ~ KB_NUMPAD9', key: '0 ~ 9', notes: '小键盘上的数字键0 ~ 9' },
  { key_code: 'KB_A ~ KB_Z', key: 'A ~ Z', notes: '键盘字母键A ~ Z' },
  { key_code: 'KB_GRAVE', key: '` 或者 ~', notes: '通常是Esc下面的那个键位' },
  { key_code: 'KB_TAB', key: 'Tab', notes: '' },
  { key_code: 'KB_CAPITAL', key: 'CapsLock', notes: '大小写切换键' },
  { key_code: 'KB_LSHIFT', key: '左Shift', notes: '' },
  { key_code: 'KB_LCONTROL', key: '左Ctrl', notes: '' },
  { key_code: 'KB_LMENU', key: '左Alt', notes: '' },
  { key_code: 'KB_LWIN', key: '左Window', notes: '通常是一个WIN或者Windows的logo' },
  { key_code: 'KB_SPACE', key: 'Space', notes: '空格键' },
  { key_code: 'KB_MINUS', key: '- 或者 _', notes: '减号键或下划线键' },
  { key_code: 'KB_SUBTRACT', key: '-', notes: '小键盘上的减号' },
  { key_code: 'KB_ADD', key: '+', notes: '小键盘上的加号' },
  { key_code: 'KB_EQUALS', key: '=', notes: '等于号' },
  { key_code: 'KB_BACK', key: 'Backspace(←)', notes: '移除键，通常是一个长长的左箭头' },
  { key_code: 'KB_LBRACKET', key: '[', notes: '中括号键' },
  { key_code: 'KB_RBRACKET', key: ']', notes: '中括号键' },
  { key_code: 'KB_BACKSLASH', key: '\\ 或者 | ', notes: '反斜杠键' },
  { key_code: 'KB_SEMICOLON', key: '; 或者 :', notes: '分号键' },
  { key_code: '未知', key: "' 或者 \"", notes: '引号键' },
  { key_code: 'KB_RETURN', key: 'Enter', notes: '回车键' },
  { key_code: 'KB_NUMPADRETURN', key: 'Enter', notes: '小键盘上的回车键' },
  { key_code: 'KB_COMMA', key: ', 或者 <', notes: '逗号键' },
  { key_code: 'KB_PERIOD', key: '. 或者 >', notes: '句号键' },
  { key_code: 'KB_SLASH', key: '/ 或者 ?', notes: '斜杠键' },
  { key_code: 'KB_DIVIDE', key: '/', notes: '小键盘上的斜杠键' },
  { key_code: 'KB_MULTIPLY', key: '*', notes: '小键盘上的星号键' },
  { key_code: 'KB_DECIMAL', key: '.', notes: '小键盘上的句号键' },
  { key_code: 'KB_NUMLOCK', key: 'NumLock', notes: '小键盘开关锁，通常是一个Num' },
  { key_code: 'KB_RSHIFT', key: '右Shift', notes: '' },
  { key_code: 'KB_RCONTROL', key: '右Ctrl', notes: '' },
  { key_code: 'KB_APPS', key: '目', notes: '通常是右Fn与右Ctrl之间的那个键' },
  { key_code: 'KB_RMENU', key: '右Alt', notes: '' },
  { key_code: 'KB_RWIN', key: '右Window', notes: '通常是一个WIN或者Windows的logo' },
  { key_code: '未知', key: 'Fn', notes: 'Fn键' },
  { key_code: 'KB_SYSRQ', key: 'PrintScreen', notes: '通常是PrtSc键' },
  { key_code: 'KB_SCROLL', key: 'ScrollLock', notes: '通常是ScrLk键' },
  { key_code: 'KB_PAUSE', key: 'Pause', notes: '通常是Pause键' },
  { key_code: 'KB_INSERT', key: 'Insert', notes: '通常是Ins键' },
  { key_code: 'KB_DELETE', key: 'Delete', notes: '通常是Del键' },
  { key_code: 'KB_HOME', key: 'Home', notes: '通常是Home键' },
  { key_code: 'KB_END', key: 'End', notes: '通常是End键' },
  { key_code: 'KB_PRIOR', key: 'PageUp', notes: '通常是PageUp键' },
  { key_code: 'KB_NEXT', key: 'PageDown', notes: '通常是PageDown键' },
  { key_code: 'KB_UP', key: '↑', notes: '方向键 ↑' },
  { key_code: 'KB_DOWN', key: '↓', notes: '方向键 ↓' },
  { key_code: 'KB_LEFT', key: '←', notes: '方向键 ←' },
  { key_code: 'KB_RIGHT', key: '→', notes: '方向键 →' },
  { key_code: 'MBTN_1', key: 'MouseLeft', notes: '鼠标左键' },
  { key_code: 'MBTN_2', key: 'MouseRight', notes: '鼠标右键' },
  { key_code: 'MBTN_3', key: 'MouseCenter', notes: '鼠标中键' },
  { key_code: 'MBTN_4', key: 'MouseBack', notes: '鼠标侧键（后）' },
  { key_code: 'MBTN_5', key: 'MouseForward', notes: '鼠标侧键（前）' }
]

const keyCodeInfo = keyCodeFn()

/* =========================================================
 * INI 生成（移植自 key_code.js init_ini_fn）
 * ======================================================= */
const initIniFn = (obj) => {
  return `${obj.head_info}
[GLOBAL]

[CTRL{6F1D2B60-D5A0-11CF-BFC7-444553540000}]
NAME = 儅僂僗
#轮盘板块 ↓ 改鼠标键请把这里对应键位也修改，键盘键可忽略#
SKILL_MODE1 = ${obj.SKILL_MODE1a.key_code}
SKILL_MODE1 = ${obj.SKILL_MODE1b.key_code}
SKILL_MODE1 = ${obj.SKILL_MODE1c.key_code}
SKILL_MODE1 = ${obj.SKILL_MODE1d.key_code}
SKILL_MODE2 = ${obj.SKILL_MODE2a.key_code}
SKILL_MODE2 = ${obj.SKILL_MODE2b.key_code}
SKILL_MODE2 = ${obj.SKILL_MODE2c.key_code}
SKILL_MODE2 = ${obj.SKILL_MODE2d.key_code}
SKILL_MODE_SELECT1 = ${obj.SKILL_MODE1a.key_code}
SKILL_MODE_SELECT2 = ${obj.SKILL_MODE1b.key_code}
SKILL_MODE_SELECT3 = ${obj.SKILL_MODE1c.key_code}
SKILL_MODE_SELECT4 = ${obj.SKILL_MODE1d.key_code}
SKILL_MODE_SELECT1 = ${obj.SKILL_MODE2a.key_code}
SKILL_MODE_SELECT2 = ${obj.SKILL_MODE2b.key_code}
SKILL_MODE_SELECT3 = ${obj.SKILL_MODE2c.key_code}
SKILL_MODE_SELECT4 = ${obj.SKILL_MODE2d.key_code}
#轮盘板块 ↑#

TALK_NEXT = MBTN_1
TALK_SKIP = NONE
FIELD_MAP_ZOOM = ${obj.map.key_code}
NORMAL_CAMERA_UP = MAXIS_Y<->
NORMAL_CAMERA_DOWN = MAXIS_Y<+>
NORMAL_CAMERA_LEFT = MAXIS_X<->
NORMAL_CAMERA_RIGHT = MAXIS_X<+>
USE_SKILL = MBTN_1
NPC_ACTION = MBTN_1
TARGET_ACTION = MBTN_3
MANIPU_CAMERA_UP = NONE
MANIPU_CAMERA_DOWN = NONE
MANIPU_CAMERA_LEFT = NONE
MANIPU_CAMERA_RIGHT = NONE
ZOOM_IN = NONE
ZOOM_OUT = NONE
CAMERA_DEFAULT = NONE
MOVE_FORWARD = ${obj.move_forward.key_code}
MOVE_BACK = ${obj.move_back.key_code}
MOVE_LEFT = ${obj.move_left.key_code}
MOVE_RIGHT = ${obj.move_right.key_code}
STEP_LEFT = ${obj.step_left.key_code}
STEP_RIGHT = ${obj.step_right.key_code}
SITDOWN = ${obj.sitdown.key_code}
JUMP = ${obj.jump.key_code}
TOGGLE_AUTORUN = ${obj.autorun.key_code}
FRIEND_TARGET1 = NONE
FRIEND_TARGET2 = NONE
FRIEND_TARGET3 = NONE
FRIEND_TARGET4 = NONE
FRIEND_TARGET5 = NONE
TARGET_LOCK = NONE
TARGET_UNLOCK = ${obj.icon_chat.key_code}
SELECT_SKILL1 = ${obj.SELECT_SKILL1.key_code}
SELECT_SKILL2 = ${obj.SELECT_SKILL2.key_code}
SELECT_SKILL3 = ${obj.SELECT_SKILL3.key_code}
SELECT_SKILL4 = ${obj.SELECT_SKILL4.key_code}
SELECT_SKILL5 = ${obj.SELECT_SKILL5.key_code}
SELECT_SKILL6 = ${obj.SELECT_SKILL6.key_code}
SELECT_SKILL7 = ${obj.SELECT_SKILL7.key_code}
SELECT_SKILL8 = ${obj.SELECT_SKILL8.key_code}
SELECT_SKILL9 = NONE
SELECT_SKILL0 = NONE
SELECT_SKILL_FORWARD = MAXIS_Z<->
SELECT_SKILL_BACK = MAXIS_Z<+>
CAMP_WINDOW = NONE
MAP_WINDOW = NONE
FRIEND_LIST_WINDOW = NONE
POL = NONE
TELL_RESPONSE = NONE
VOICE_COMMAND = ${obj.system_set.key_code}
CURSOR_UP = MAXIS_Y<->
CURSOR_DOWN = MAXIS_Y<+>
CURSOR_LEFT = MAXIS_X<->
CURSOR_RIGHT = MAXIS_X<+>
MENU_OK = MBTN_1
MENU_SUBOK = MBTN_2
MENU_CANCEL = NONE
MENU_SCROLL_FORWARD = MAXIS_Z<+>
MENU_SCROLL_BACK = MAXIS_Z<->
TOGGLE_WEAPON = NONE
TOGGLE_LOG = NONE
CURSOR_DISP = ${obj.change_cursor_left.key_code}
SHORTCUT_1 = ${obj.SHORTCUT_1.key_code}
SHORTCUT_2 = ${obj.SHORTCUT_2.key_code}
SHORTCUT_3 = ${obj.SHORTCUT_3.key_code}
SHORTCUT_4 = ${obj.SHORTCUT_4.key_code}
SHORTCUT_5 = ${obj.SHORTCUT_5.key_code}
SHORTCUT_6 = NONE
SHORTCUT_7 = NONE
SHORTCUT_8 = NONE
SHORTCUT_9 = NONE
SHORTCUT_0 = NONE
USE_ITEM_0 = NONE
USE_ITEM_1 = NONE
TRADE_PERMISSION = ${obj.trade_permission.key_code}
PARTY_MEMBER_OK = ${obj.pt.key_code}
SUMMON_RIDE_ON = NONE
SUMMON_RIDE_OFF = NONE
SUMMON_RIDE_EJECT = NONE
CAMERA_MOVE = MBTN_2
FIELD_MAP = ${obj.set_map.key_code}
ITEM_GET = MBTN_2
PREPARATION_SS = NONE
SCREENSHOT = NONE
ITEMWINDOW = ${obj.item.key_code}
SKILLWINDOW = ${obj.skill.key_code}
STATUSWINDOW = ${obj.status.key_code}
FRIENDLIST = ${obj.friend.key_code}
WORLDMAP = NONE
EMOTIONLIST = ${obj.expression.key_code}
BLACKLIST = ${obj.black_list.key_code}
CONFIG = ${obj.system_set.key_code}
SHORTCUT = ${obj.short_cut.key_code}
CHAT_CONFIG = ${obj.chat_set.key_code}
HELP = ${obj.help.key_code}
FIELDOUT = NONE
MENU_LEFT = NONE
MENU_UP = NONE
MENU_RIGHT = NONE
MENU_DOWN = NONE
ANCHOR_OK = NONE
ANCHOR_CANCEL = NONE
SHORTCUT_PAGE = ${obj.short_cut_page_left.key_code}
CHAT_CHANNEL = ${obj.short_cut_page_right.key_code}
GUILD_MEMBER_OK = ${obj.army.key_code}
CONFIRM_RULE = NONE
SEARCH = ${obj.search.key_code}
GUILD_MEMBER_LIST = NONE
QUESTLOG = ${obj.task.key_code}
BRIEFING_DEBUG = NONE
MENU_TAB = NONE
VOTE_START = NONE
CHAT_LOG = ${obj.chat.key_code}
ICON_CHAT = ${obj.icon_chat.key_code}

#提示：这里是改键板块#
[CTRL{6F1D2B61-D5A0-11CF-BFC7-444553540000}]
NAME                 =僉乕儃乕僪
NORMAL_CAMERA_UP     = NONE
NORMAL_CAMERA_DOWN   = NONE
NORMAL_CAMERA_LEFT   = NONE
NORMAL_CAMERA_RIGHT  = NONE
USE_SKILL            = KB_RSHIFT
TARGET_ACTION        = KB_Z
MANIPU_CAMERA_UP     = KB_HOME
MANIPU_CAMERA_DOWN   = KB_END
MANIPU_CAMERA_LEFT   = KB_DELETE
MANIPU_CAMERA_RIGHT  = KB_NEXT
ZOOM_IN              = KB_F11
ZOOM_OUT             = KB_F12
CAMERA_DEFAULT       = KB_INSERT
MOVE_FORWARD         = ${obj.move_forward.key_code}
MOVE_BACK            = ${obj.move_back.key_code}
MOVE_LEFT            = ${obj.move_left.key_code}
MOVE_RIGHT           = ${obj.move_right.key_code}
STEP_LEFT            = ${obj.step_left.key_code}
STEP_RIGHT           = ${obj.step_right.key_code}
SITDOWN              = ${obj.sitdown.key_code}
JUMP                 = ${obj.jump.key_code}
TOGGLE_AUTORUN       = ${obj.autorun.key_code}
TARGET_LOCK          = KB_TAB
TARGET_UNLOCK        = ${obj.icon_chat.key_code}

#提示：下面是默认技能栏键位，SELECT_SKILL x 分别对应的是技能栏1~8的相应键位#
#默认技能栏键位板块 ↓#
SELECT_SKILL1        = ${obj.SELECT_SKILL1.key_code}
SELECT_SKILL2        = ${obj.SELECT_SKILL2.key_code}
SELECT_SKILL3        = ${obj.SELECT_SKILL3.key_code}
SELECT_SKILL4        = ${obj.SELECT_SKILL4.key_code}
SELECT_SKILL5        = ${obj.SELECT_SKILL5.key_code}
SELECT_SKILL6        = ${obj.SELECT_SKILL6.key_code}
SELECT_SKILL7        = ${obj.SELECT_SKILL7.key_code}
SELECT_SKILL8        = ${obj.SELECT_SKILL8.key_code}
#默认技能栏键位板块 ↑#

#提示：下面是轮盘板块键位，请保证轮盘板块1和2对应的键位相同，
比如SKILL_MODE1与SKILL_MODE_SELECT1应该设置为同一个键位#
#如需把轮盘改成鼠标键需要把CTRL{6F1D2B60-D5A0-11CF-BFC7-444553540000}，
也就是最上面的第一个板块里的对应键也修改，键盘键可忽略#
#如果不想使用轮盘模式，只需要把轮盘板块1和2删除或者把键位代码(KB_xx)改成NONE即可#
#轮盘板块1 ↓#
#轮盘板块1对应着技能栏1~8的"选择"轮盘键位#
SKILL_MODE1 = ${obj.SKILL_MODE1a.key_code}
SKILL_MODE1 = ${obj.SKILL_MODE1b.key_code}
SKILL_MODE1 = ${obj.SKILL_MODE1c.key_code}
SKILL_MODE1 = ${obj.SKILL_MODE1d.key_code}
SKILL_MODE2 = ${obj.SKILL_MODE2a.key_code}
SKILL_MODE2 = ${obj.SKILL_MODE2b.key_code}
SKILL_MODE2 = ${obj.SKILL_MODE2c.key_code}
SKILL_MODE2 = ${obj.SKILL_MODE2d.key_code}
#轮盘板块1 ↑#

#轮盘板块2 ↓#
#轮盘板块2对应着技能栏1~8的"使用"轮盘键位#
SKILL_MODE_SELECT1 = ${obj.SKILL_MODE1a.key_code}
SKILL_MODE_SELECT2 = ${obj.SKILL_MODE1b.key_code}
SKILL_MODE_SELECT3 = ${obj.SKILL_MODE1c.key_code}
SKILL_MODE_SELECT4 = ${obj.SKILL_MODE1d.key_code}
SKILL_MODE_SELECT1 = ${obj.SKILL_MODE2a.key_code}
SKILL_MODE_SELECT2 = ${obj.SKILL_MODE2b.key_code}
SKILL_MODE_SELECT3 = ${obj.SKILL_MODE2c.key_code}
SKILL_MODE_SELECT4 = ${obj.SKILL_MODE2d.key_code}
#轮盘板块2 ↑#

POL                  = NONE
TELL_RESPONSE        = ${obj.autorun.key_code}
VOICE_COMMAND        = ${obj.system_set.key_code}
CURSOR_UP            = NONE
CURSOR_DOWN          = NONE
CURSOR_LEFT          = NONE
CURSOR_RIGHT         = NONE
MENU_OK              = NONE
MENU_SUBOK           = NONE
MENU_CANCEL          = KB_ESCAPE
MENU_SCROLL          = NONE
TOGGLE_WEAPON        = KB_F9
CURSOR_DISP          = ${obj.change_cursor_left.key_code}
CURSOR_DISP          = ${obj.change_cursor_right.key_code}
SHORTCUT_1 = ${obj.SHORTCUT_1.key_code}
SHORTCUT_2 = ${obj.SHORTCUT_2.key_code}
SHORTCUT_3 = ${obj.SHORTCUT_3.key_code}
SHORTCUT_4 = ${obj.SHORTCUT_4.key_code}
SHORTCUT_5 = ${obj.SHORTCUT_5.key_code}
USE_ITEM_0           = ${obj.item_1.key_code}
USE_ITEM_1           = ${obj.item_2.key_code}
TRADE_PERMISSION     = ${obj.trade_permission.key_code}
PARTY_MEMBER_OK      = ${obj.pt.key_code}
SUMMON_RIDE_ON       = KB_BACKSLASH
SUMMON_RIDE_OFF      = KB_BACKSLASH
SUMMON_RIDE_EJECT    = KB_BACKSLASH
FIELD_MAP            = ${obj.set_map.key_code}
FIELD_MAP_ZOOM       = ${obj.map.key_code}
PREPARATION_SS       = KB_PRIOR
SCREENSHOT           = KB_SYSRQ
ITEMWINDOW           = ${obj.item.key_code}
SKILLWINDOW          = ${obj.skill.key_code}
STATUSWINDOW         = ${obj.status.key_code}
FRIENDLIST           = ${obj.friend.key_code}
WORLDMAP             = KB_F10
EMOTIONLIST          = ${obj.expression.key_code}
BLACKLIST            = ${obj.black_list.key_code}
CONFIG               = ${obj.system_set.key_code}
SHORTCUT             = ${obj.short_cut.key_code}
CHAT_CONFIG          = ${obj.chat_set.key_code}
HELP                 = ${obj.help.key_code}
FIELDOUT             = KB_BACK
MENU_LEFT            = KB_LEFT
MENU_UP              = KB_UP
MENU_RIGHT           = KB_RIGHT
MENU_DOWN            = KB_DOWN
ANCHOR_OK            = KB_RETURN
ANCHOR_OK            = KB_NUMPADENTER
ANCHOR_CANCEL        = KB_NONE
CHAT_CHANNEL         = ${obj.short_cut_page_right.key_code}
SHORTCUT_PAGE        = ${obj.short_cut_page_left.key_code}
ITEM_GET             = ${obj.select.key_code}
NPC_ACTION           = ${obj.select.key_code}
NPC_ACTION           = KB_RSHIFT
GUILD_MEMBER_OK      = ${obj.army.key_code}
CONFIRM_RULE         = KB_F8
SEARCH               = ${obj.search.key_code}
GUILD_MEMBER_LIST    = KB_0
QUESTLOG             = ${obj.task.key_code}
QUEST_LIST           = KB_SEMICOLON
MENU_TAB             = KB_TAB
VOTE_START           = ${obj.trade_permission.key_code}
CHAT_LOG             = ${obj.chat.key_code}
TALK_NEXT            = KB_RSHIFT
TALK_SKIP            = KB_ESCAPE
ICON_CHAT            = ${obj.icon_chat.key_code}
ICON_1               = KB_1
ICON_2               = KB_2
ICON_3               = KB_3
ICON_4               = KB_4
ICON_5               = KB_5
ICON_6               = KB_6
ICON_7               = KB_7
ICON_8               = KB_8

[CTRL{DEFAULT}]
SKILL_MODE1                    =NONE
SKILL_MODE2                    =NONE
SKILL_MODE_SELECT1             =NONE
SKILL_MODE_SELECT2             =NONE
SKILL_MODE_SELECT3             =NONE
SKILL_MODE_SELECT4             =NONE
NORMAL_CAMERA_UP               =NONE
NORMAL_CAMERA_DOWN             =NONE
NORMAL_CAMERA_LEFT             =NONE
NORMAL_CAMERA_RIGHT            =NONE
USE_SKILL                      =JBTN_2
NPC_ACTION                     =JBTN_4
TARGET_ACTION                  =JBTN_4
MANIPU_CAMERA_UP               =JSLIDER_1<->
MANIPU_CAMERA_DOWN             =JSLIDER_1<+>
MANIPU_CAMERA_LEFT             =JRAXIS_Z<->
MANIPU_CAMERA_RIGHT            =JRAXIS_Z<+>
ZOOM_IN                        =NONE
ZOOM_OUT                       =NONE
CAMERA_DEFAULT                 =JBTN_11
MOVE_FORWARD                   =JAXIS_Y<->
MOVE_BACK                      =JAXIS_Y<+>
MOVE_LEFT                      =JAXIS_X<->
MOVE_RIGHT                     =JAXIS_X<+>
STEP_LEFT                      =NONE
STEP_RIGHT                     =JBTN_8
SITDOWN                        =JBTN_12
JUMP                           =JBTN_1
TOGGLE_AUTORUN                 =NONE
FRIEND_TARGET1                 =NONE
FRIEND_TARGET2                 =NONE
FRIEND_TARGET3                 =NONE
FRIEND_TARGET4                 =NONE
FRIEND_TARGET5                 =NONE
TARGET_LOCK                    =JBTN_5
TARGET_UNLOCK                  =JBTN_3
SELECT_SKILL1 = ${obj.SELECT_SKILL1.key_code}
SELECT_SKILL2 = ${obj.SELECT_SKILL2.key_code}
SELECT_SKILL3 = ${obj.SELECT_SKILL3.key_code}
SELECT_SKILL4 = ${obj.SELECT_SKILL4.key_code}
SELECT_SKILL5 = ${obj.SELECT_SKILL5.key_code}
SELECT_SKILL6 = ${obj.SELECT_SKILL6.key_code}
SELECT_SKILL7 = ${obj.SELECT_SKILL7.key_code}
SELECT_SKILL8 = ${obj.SELECT_SKILL8.key_code}
SELECT_SKILL9                  =NONE
SELECT_SKILL0                  =NONE
SELECT_SKILL_FORWARD           =JBTN_7
SELECT_SKILL_BACK              =NONE
CAMP_WINDOW                    =NONE
MAP_WINDOW                     =NONE
FRIEND_LIST_WINDOW             =NONE
POL                            =NONE
TELL_RESPONSE                  =NONE
VOICE_COMMAND                  =NONE
CURSOR_UP                      =NONE
CURSOR_DOWN                    =NONE
CURSOR_LEFT                    =NONE
CURSOR_RIGHT                   =NONE
MENU_OK                        =NONE
MENU_SUBOK                     =NONE
MENU_CANCEL                    =JBTN_3
MENU_SCROLL_FORWARD            =NONE
MENU_SCROLL_BACK               =NONE
TOGGLE_WEAPON                  =NONE
TOGGLE_LOG                     =NONE
CURSOR_DISP                    =NONE
SHORTCUT_1 = ${obj.SHORTCUT_1.key_code}
SHORTCUT_2 = ${obj.SHORTCUT_2.key_code}
SHORTCUT_3 = ${obj.SHORTCUT_3.key_code}
SHORTCUT_4 = ${obj.SHORTCUT_4.key_code}
SHORTCUT_5 = ${obj.SHORTCUT_5.key_code}
SHORTCUT_6                     =NONE
SHORTCUT_7                     =NONE
SHORTCUT_8                     =NONE
SHORTCUT_9                     =NONE
SHORTCUT_0                     =NONE
USE_ITEM_0                     =JBTN_9
USE_ITEM_1                     =JBTN_10
TRADE_PERMISSION               =NONE
PARTY_MEMBER_OK                =NONE
CAMERA_MOVE                    =NONE
FIELD_MAP                      =NONE
ITEM_GET                       =JBTN_4
PREPARATION_SS                 =NONE
SCREENSHOT                     =NONE
ITEMWINDOW                     =NONE
SKILLWINDOW                    =NONE
STATUSWINDOW                   =NONE
FRIENDLIST                     =NONE
WORLDMAP                       =NONE
EMOTIONLIST                    =NONE
BLACKLIST                      =NONE
CONFIG                         =NONE
SHORTCUT                       =NONE
CHAT_CONFIG                    =NONE
HELP                           =NONE
FIELDOUT                       =NONE
MENU_LEFT                      =JPOV_1<2>
MENU_UP                        =JPOV_1<0>
MENU_RIGHT                     =JPOV_1<3>
MENU_DOWN                      =JPOV_1<1>
ANCHOR_OK                      =JBTN_2
ANCHOR_CANCEL                  =NONE
SHORTCUT_PAGE                  =NONE
CHAT_CHANNEL                   =NONE
GUILD_MEMBER_OK                =NONE
CONFIRM_RULE                   =NONE
SEARCH                         =NONE
GUILD_MEMBER_LIST              =NONE
QUESTLOG                       =NONE
BRIEFING_DEBUG                 =NONE
MENU_TAB                       =NONE
VOTE_START                     =NONE
CHAT_LOG                       =NONE
ICON_CHAT                      =NONE


[CTRL{PATTERN1}]
SKILL_MODE1                    =NONE
SKILL_MODE2                    =NONE
SKILL_MODE_SELECT1             =NONE
SKILL_MODE_SELECT2             =NONE
SKILL_MODE_SELECT3             =NONE
SKILL_MODE_SELECT4             =NONE
NORMAL_CAMERA_UP               =NONE
NORMAL_CAMERA_DOWN             =NONE
NORMAL_CAMERA_LEFT             =NONE
NORMAL_CAMERA_RIGHT            =NONE
USE_SKILL                      =JBTN_1
NPC_ACTION                     =JBTN_3
TARGET_ACTION                  =JBTN_3
MANIPU_CAMERA_UP               =JSLIDER_1<->
MANIPU_CAMERA_DOWN             =JSLIDER_1<+>
MANIPU_CAMERA_LEFT             =JRAXIS_Z<->
MANIPU_CAMERA_RIGHT            =JRAXIS_Z<+>
ZOOM_IN                        =NONE
ZOOM_OUT                       =NONE
CAMERA_DEFAULT                 =JBTN_9
MOVE_FORWARD                   =JAXIS_Y<->
MOVE_BACK                      =JAXIS_Y<+>
MOVE_LEFT                      =JAXIS_X<->
MOVE_RIGHT                     =JAXIS_X<+>
STEP_LEFT                      =JBTN_5
STEP_RIGHT                     =JBTN_7
SITDOWN                        =JBTN_10
JUMP                           =JBTN_4
TOGGLE_AUTORUN                 =NONE
FRIEND_TARGET1                 =NONE
FRIEND_TARGET2                 =NONE
FRIEND_TARGET3                 =NONE
FRIEND_TARGET4                 =NONE
FRIEND_TARGET5                 =NONE
TARGET_LOCK                    =JBTN_6
TARGET_UNLOCK                  =JBTN_2
SELECT_SKILL1 = ${obj.SELECT_SKILL1.key_code}
SELECT_SKILL2 = ${obj.SELECT_SKILL2.key_code}
SELECT_SKILL3 = ${obj.SELECT_SKILL3.key_code}
SELECT_SKILL4 = ${obj.SELECT_SKILL4.key_code}
SELECT_SKILL5 = ${obj.SELECT_SKILL5.key_code}
SELECT_SKILL6 = ${obj.SELECT_SKILL6.key_code}
SELECT_SKILL7 = ${obj.SELECT_SKILL7.key_code}
SELECT_SKILL8 = ${obj.SELECT_SKILL8.key_code}
SELECT_SKILL9                  =NONE
SELECT_SKILL0                  =NONE
SELECT_SKILL_FORWARD           =JBTN_8
SELECT_SKILL_BACK              =NONE
CAMP_WINDOW                    =NONE
MAP_WINDOW                     =NONE
FRIEND_LIST_WINDOW             =NONE
POL                            =NONE
TELL_RESPONSE                  =NONE
VOICE_COMMAND                  =NONE
CURSOR_UP                      =NONE
CURSOR_DOWN                    =NONE
CURSOR_LEFT                    =NONE
CURSOR_RIGHT                   =NONE
MENU_OK                        =NONE
MENU_SUBOK                     =NONE
MENU_CANCEL                    =JBTN_2
MENU_SCROLL_FORWARD            =NONE
MENU_SCROLL_BACK               =NONE
TOGGLE_WEAPON                  =NONE
TOGGLE_LOG                     =NONE
CURSOR_DISP                    =NONE
SHORTCUT_1 = ${obj.SHORTCUT_1.key_code}
SHORTCUT_2 = ${obj.SHORTCUT_2.key_code}
SHORTCUT_3 = ${obj.SHORTCUT_3.key_code}
SHORTCUT_4 = ${obj.SHORTCUT_4.key_code}
SHORTCUT_5 = ${obj.SHORTCUT_5.key_code}
SHORTCUT_6                     =NONE
SHORTCUT_7                     =NONE
SHORTCUT_8                     =NONE
SHORTCUT_9                     =NONE
SHORTCUT_0                     =NONE
USE_ITEM_0                     =JBTN_11
USE_ITEM_1                     =JBTN_12
TRADE_PERMISSION               =NONE
PARTY_MEMBER_OK                =NONE
CAMERA_MOVE                    =NONE
FIELD_MAP                      =NONE
ITEM_GET                       =JBTN_3
PREPARATION_SS                 =NONE
SCREENSHOT                     =NONE
ITEMWINDOW                     =NONE
SKILLWINDOW                    =NONE
STATUSWINDOW                   =NONE
FRIENDLIST                     =NONE
WORLDMAP                       =NONE
EMOTIONLIST                    =NONE
BLACKLIST                      =NONE
CONFIG                         =NONE
SHORTCUT                       =NONE
CHAT_CONFIG                    =NONE
HELP                           =NONE
FIELDOUT                       =NONE
MENU_LEFT                      =JPOV_1<2>
MENU_UP                        =JPOV_1<0>
MENU_RIGHT                     =JPOV_1<3>
MENU_DOWN                      =JPOV_1<1>
ANCHOR_OK                      =JBTN_1
ANCHOR_CANCEL                  =NONE
SHORTCUT_PAGE                  =NONE
CHAT_CHANNEL                   =NONE
GUILD_MEMBER_OK                =NONE
CONFIRM_RULE                   =NONE
SEARCH                         =NONE
GUILD_MEMBER_LIST              =NONE
QUESTLOG                       =NONE
BRIEFING_DEBUG                 =NONE
MENU_TAB                       =NONE
VOTE_START                     =NONE
CHAT_LOG                       =NONE
ICON_CHAT                      =NONE

[CTRL{PATTERN2}]
SKILL_MODE1                    =JBTN_5
SKILL_MODE2                    =JBTN_6
SKILL_MODE_SELECT1             =JBTN_1
SKILL_MODE_SELECT2             =JBTN_2
SKILL_MODE_SELECT3             =JBTN_3
SKILL_MODE_SELECT4             =JBTN_4
NORMAL_CAMERA_UP               =NONE
NORMAL_CAMERA_DOWN             =NONE
NORMAL_CAMERA_LEFT             =NONE
NORMAL_CAMERA_RIGHT            =NONE
USE_SKILL                      =JBTN_2
NPC_ACTION                     =JBTN_12
TARGET_ACTION                  =JBTN_12
MANIPU_CAMERA_UP               =JAXIS_Z<+>
MANIPU_CAMERA_DOWN             =JAXIS_Z<->
MANIPU_CAMERA_LEFT             =JRAXIS_Z<->
MANIPU_CAMERA_RIGHT            =JRAXIS_Z<+>
ZOOM_IN                        =NONE
ZOOM_OUT                       =NONE
CAMERA_DEFAULT                 =NONE
MOVE_FORWARD                   =JAXIS_Y<->
MOVE_BACK                      =JAXIS_Y<+>
MOVE_LEFT                      =JAXIS_X<->
MOVE_RIGHT                     =JAXIS_X<+>
STEP_LEFT                      =JBTN_7
STEP_RIGHT                     =JBTN_8
SITDOWN                        =JBTN_11
JUMP                           =JBTN_3
TOGGLE_AUTORUN                 =NONE
FRIEND_TARGET1                 =NONE
FRIEND_TARGET2                 =NONE
FRIEND_TARGET3                 =NONE
FRIEND_TARGET4                 =NONE
FRIEND_TARGET5                 =NONE
TARGET_LOCK                    =JBTN_7
TARGET_UNLOCK                  =JBTN_4
SELECT_SKILL1 = ${obj.SELECT_SKILL1.key_code}
SELECT_SKILL2 = ${obj.SELECT_SKILL2.key_code}
SELECT_SKILL3 = ${obj.SELECT_SKILL3.key_code}
SELECT_SKILL4 = ${obj.SELECT_SKILL4.key_code}
SELECT_SKILL5 = ${obj.SELECT_SKILL5.key_code}
SELECT_SKILL6 = ${obj.SELECT_SKILL6.key_code}
SELECT_SKILL7 = ${obj.SELECT_SKILL7.key_code}
SELECT_SKILL8 = ${obj.SELECT_SKILL8.key_code}
SELECT_SKILL9                  =NONE
SELECT_SKILL0                  =NONE
SELECT_SKILL_FORWARD           =NONE
SELECT_SKILL_BACK              =NONE
CAMP_WINDOW                    =NONE
MAP_WINDOW                     =NONE
FRIEND_LIST_WINDOW             =NONE
POL                            =NONE
TELL_RESPONSE                  =NONE
VOICE_COMMAND                  =NONE
CURSOR_UP                      =NONE
CURSOR_DOWN                    =NONE
CURSOR_LEFT                    =NONE
CURSOR_RIGHT                   =NONE
MENU_OK                        =NONE
MENU_SUBOK                     =NONE
MENU_CANCEL                    =JBTN_4
MENU_SCROLL_FORWARD            =NONE
MENU_SCROLL_BACK               =NONE
TOGGLE_WEAPON                  =NONE
TOGGLE_LOG                     =NONE
CURSOR_DISP                    =NONE
SHORTCUT_1 = ${obj.SHORTCUT_1.key_code}
SHORTCUT_2 = ${obj.SHORTCUT_2.key_code}
SHORTCUT_3 = ${obj.SHORTCUT_3.key_code}
SHORTCUT_4 = ${obj.SHORTCUT_4.key_code}
SHORTCUT_5 = ${obj.SHORTCUT_5.key_code}
SHORTCUT_6                     =NONE
SHORTCUT_7                     =NONE
SHORTCUT_8                     =NONE
SHORTCUT_9                     =NONE
SHORTCUT_0                     =NONE
USE_ITEM_0                     =JBTN_9
USE_ITEM_1                     =JBTN_10
TRADE_PERMISSION               =NONE
PARTY_MEMBER_OK                =NONE
CAMERA_MOVE                    =NONE
FIELD_MAP                      =NONE
ITEM_GET                       =JBTN_12
PREPARATION_SS                 =NONE
SCREENSHOT                     =NONE
ITEMWINDOW                     =NONE
SKILLWINDOW                    =NONE
STATUSWINDOW                   =NONE
FRIENDLIST                     =NONE
WORLDMAP                       =NONE
EMOTIONLIST                    =NONE
BLACKLIST                      =NONE
CONFIG                         =NONE
SHORTCUT                       =NONE
CHAT_CONFIG                    =NONE
HELP                           =NONE
FIELDOUT                       =NONE
MENU_LEFT                      =JPOV_1<2>
MENU_UP                        =JPOV_1<0>
MENU_RIGHT                     =JPOV_1<3>
MENU_DOWN                      =JPOV_1<1>
ANCHOR_OK                      =JBTN_2
ANCHOR_CANCEL                  =NONE
SHORTCUT_PAGE                  =NONE
CHAT_CHANNEL                   =NONE
GUILD_MEMBER_OK                =NONE
CONFIRM_RULE                   =NONE
SEARCH                         =NONE
GUILD_MEMBER_LIST              =NONE
QUESTLOG                       =NONE
BRIEFING_DEBUG                 =NONE
MENU_TAB                       =NONE
VOTE_START                     =NONE
CHAT_LOG                       =NONE
ICON_CHAT                      =NONE


[ACCEL{DEFAULT}]
MANIPU_CAMERA_UP = "SCALE=0.130000, ACCEL=1.700000, VALID_AXIS=0.000000"
MANIPU_CAMERA_DOWN = "SCALE=0.130000, ACCEL=1.700000, VALID_AXIS=0.000000"
MANIPU_CAMERA_LEFT = "SCALE=0.130000, ACCEL=1.700000, VALID_AXIS=0.000000"
MANIPU_CAMERA_RIGHT = "SCALE=0.130000, ACCEL=1.700000, VALID_AXIS=0.000000"
[ACCEL{PATTERN1}]
MANIPU_CAMERA_UP = "SCALE=0.130000, ACCEL=1.700000, VALID_AXIS=0.000000"
MANIPU_CAMERA_DOWN = "SCALE=0.130000, ACCEL=1.700000, VALID_AXIS=0.000000"
MANIPU_CAMERA_LEFT = "SCALE=0.130000, ACCEL=1.700000, VALID_AXIS=0.000000"
MANIPU_CAMERA_RIGHT = "SCALE=0.130000, ACCEL=1.700000, VALID_AXIS=0.000000"
[ACCEL{PATTERN2}]
MANIPU_CAMERA_UP = "SCALE=0.130000, ACCEL=1.700000, VALID_AXIS=0.000000"
MANIPU_CAMERA_DOWN = "SCALE=0.130000, ACCEL=1.700000, VALID_AXIS=0.000000"
MANIPU_CAMERA_LEFT = "SCALE=0.130000, ACCEL=1.700000, VALID_AXIS=0.000000"
MANIPU_CAMERA_RIGHT = "SCALE=0.130000, ACCEL=1.700000, VALID_AXIS=0.000000"`
}

/* =========================================================
 * 页面状态
 * ======================================================= */
const activeTab = ref('key_change')
const headInfo = ref('')

// 键位设置弹窗
const keySetVisible = ref(false)
const currentKey = ref('')
const keySetName = ref('')
const initKey = ref('')
const initKeyCode = ref('')

// 文件输出
const fileOutputVisible = ref(false)
const outputText = ref('')

// 操作栏提示
const foTip = ref('')

// 我的键位库
const myKeyBoxVisible = ref(false)
const kbList = ref([])

// 保存键位弹窗
const keepDialogVisible = ref(false)
const keepKbName = ref('')

// 重命名弹窗
const renameDialogVisible = ref(false)
const renameKbName = ref('')
const renameKbId = ref('')

/* =========================================================
 * 工具方法
 * ======================================================= */
const displayKey = (kid) => {
  const v = updateData[kid]?.key
  return v && v !== 'key_none' ? v : ''
}

const keySetDisplay = computed(() => {
  const v = updateData[currentKey.value]?.key
  if (!v || v === 'key_none') return '未设置键位'
  return v
})

const checkNumOrWord = (str) => /^[a-zA-Z0-9_]{1,}$/.test(str)

/* =========================================================
 * 初始化数据
 * ======================================================= */
const loadInitInfo = async () => {
  try {
    const res = await initInfo()
    const data = res.data
    if (typeof data === 'string') {
      headInfo.value = data
      updateData.head_info = data
    }
  } catch (e) {
    headInfo.value = ''
  }
}

const loadShareKb = async (shareCode) => {
  try {
    const res = await getKbShare(shareCode)
    const data = res.data
    if (data === 'codeLose') {
      ElMessage.warning('该分享链接走丢了>_<')
      Object.assign(updateData, createInitData())
    } else if (data && typeof data === 'object' && data.kb_code) {
      let kbCode = null
      try {
        kbCode = JSON.parse(data.kb_code)
      } catch (e) {
        kbCode = null
      }
      if (kbCode && typeof kbCode === 'object') {
        const fresh = createInitData()
        Object.assign(fresh, kbCode)
        fresh.head_info = headInfo.value
        Object.assign(updateData, fresh)
      }
    }
  } catch (e) {
    // ignore
  }
}

/* =========================================================
 * 键位设置弹窗逻辑
 * ======================================================= */
const openKeySet = (k) => {
  keySetVisible.value = true
  currentKey.value = k.kid
  keySetName.value = k.kname
  initKey.value = updateData[k.kid].key
  initKeyCode.value = updateData[k.kid].key_code
}

const clearKey = (kid) => {
  updateData[kid].key = 'key_none'
  updateData[kid].key_code = 'NONE'
}

const setMouseKey = (keyCode, keyName) => {
  const gameKeyCode = setCodeFn(keyCode)
  updateData[currentKey.value].key = keyName
  updateData[currentKey.value].key_code = gameKeyCode
}

const confirmKeySet = () => {
  keySetVisible.value = false
  initKey.value = ''
  initKeyCode.value = ''
}

const cancelKeySet = () => {
  updateData[currentKey.value].key = initKey.value
  updateData[currentKey.value].key_code = initKeyCode.value
  keySetVisible.value = false
  initKey.value = ''
  initKeyCode.value = ''
}

const defaultKeySet = () => {
  updateData[currentKey.value].key = initData[currentKey.value].key
  updateData[currentKey.value].key_code = initData[currentKey.value].key_code
}

/* =========================================================
 * 键盘按键捕获
 * ======================================================= */
const onKeydown = (event) => {
  if (!keySetVisible.value) return
  event.preventDefault()
  let keyCode = event.keyCode || event.which
  let lrFlag = 0

  if (event.location === KeyboardEvent.DOM_KEY_LOCATION_LEFT) {
    keyCode = 'lt' + keyCode
    lrFlag = 1
  } else if (event.location === KeyboardEvent.DOM_KEY_LOCATION_RIGHT) {
    keyCode = 'rt' + keyCode
    lrFlag = 2
  }

  const gameKeyCode = setCodeFn(keyCode)

  if (!gameKeyCode) {
    ElMessage.warning('暂时没有该键位代码，请更换一个键位！')
    return
  }

  let thisKeyCode = event.key
  if (lrFlag === 1) {
    thisKeyCode = '左' + thisKeyCode
  } else if (lrFlag === 2) {
    thisKeyCode = '右' + thisKeyCode
  }

  if (/^[a-z]$/.test(thisKeyCode)) {
    thisKeyCode = thisKeyCode.toUpperCase()
  }

  if (keyCode >= 96 && keyCode <= 105) {
    thisKeyCode = 'Num' + thisKeyCode
  }

  if (thisKeyCode === ' ') {
    thisKeyCode = 'Space'
  }

  updateData[currentKey.value].key = thisKeyCode
  updateData[currentKey.value].key_code = gameKeyCode
}

/* =========================================================
 * 文件操作
 * ======================================================= */
const saveFile = (val) => {
  const urlObject = window.URL || window.webkitURL || window
  const exportBlob = new Blob([val])
  const saveLink = document.createElementNS('http://www.w3.org/1999/xhtml', 'a')
  saveLink.href = urlObject.createObjectURL(exportBlob)
  saveLink.download = 'Inputdef.ini'
  const ev = document.createEvent('MouseEvents')
  ev.initMouseEvent('click', true, false, window, 0, 0, 0, 0, 0, false, false, false, false, 0, null)
  saveLink.dispatchEvent(ev)
}

const createFile = () => {
  const val = initIniFn(updateData)
  saveFile(val)
  keyRes({ type: 'download' }).catch(() => {})
}

const showDetailed = () => {
  outputText.value = initIniFn(updateData)
  fileOutputVisible.value = true
  keyRes({ type: 'detailed' }).catch(() => {})
}

const resetKeys = () => {
  const fresh = createInitData()
  fresh.head_info = headInfo.value
  Object.assign(updateData, fresh)
}

/* =========================================================
 * 保存键位
 * ======================================================= */
const openKeepDialog = () => {
  if (!storage.getUid()) {
    ElMessage.warning('请先登录！')
    return
  }
  keepKbName.value = ''
  keepDialogVisible.value = true
}

const confirmKeep = async () => {
  const name = keepKbName.value.trim()
  if (name.length === 0) {
    ElMessage.warning('键位名称不能为空~')
    return
  }
  if (name.length > 10) {
    ElMessage.warning('键位名称不能超过10个字！')
    return
  }
  const kbCode = JSON.parse(JSON.stringify(updateData))
  delete kbCode.head_info
  try {
    const res = await keepKb({ kb_name: name, kb_code: JSON.stringify(kbCode) })
    const data = res.data
    if (data === 'success') {
      ElMessage.success('保存成功~')
      keepDialogVisible.value = false
    } else if (data === 'notLogin') {
      ElMessage.error('保存失败，请重新登录后再尝试！')
      keepDialogVisible.value = false
    } else if (data === 'kbMax') {
      ElMessage.warning('保存失败>_< 保存键位已达上限30个！')
    }
  } catch (e) {
    ElMessage.error('保存失败')
  }
}

/* =========================================================
 * 我的键位库
 * ======================================================= */
const openMyKeyBox = async () => {
  if (!storage.getUid()) {
    ElMessage.warning('请先登录！')
    return
  }
  myKeyBoxVisible.value = true
  await loadMyKb()
}

const loadMyKb = async () => {
  try {
    const res = await getKb()
    const data = res.data
    if (data === 'notLogin') {
      ElMessage.warning('请先登录！')
      kbList.value = []
    } else if (Array.isArray(data) && data.length) {
      kbList.value = data
    } else {
      kbList.value = []
    }
  } catch (e) {
    kbList.value = []
  }
}

const useKb = (item) => {
  let kbCode = null
  try {
    kbCode = JSON.parse(item.kb_code)
  } catch (e) {
    kbCode = null
  }
  if (kbCode && typeof kbCode === 'object') {
    const fresh = createInitData()
    Object.assign(fresh, kbCode)
    fresh.head_info = headInfo.value
    Object.assign(updateData, fresh)
    ElMessage.success('使用成功~')
  }
}

const toggleShare = async (item) => {
  const kbType = item.if_share == '1' ? 'open' : 'close'
  try {
    const res = await updateShare({ kb_id: item.kb_id, kb_type: kbType })
    const data = res.data
    if (data === 'yes') {
      item.if_share = item.if_share == '1' ? '0' : '1'
    } else if (data === 'notLogin') {
      ElMessage.warning('请先登录！')
    }
  } catch (e) {
    // ignore
  }
}

const shareKb = (item) => {
  if (item.if_share != '1') {
    ElMessage.warning('私密状态不可分享，如需分享请先设置为公开！')
    return
  }
  const shareCode = item.share_code
  const url = window.location.origin + window.location.pathname + '?kb_share=' + shareCode
  const dom = document.createElement('input')
  dom.value = url
  document.body.appendChild(dom)
  dom.select()
  document.execCommand('copy')
  document.body.removeChild(dom)
  ElMessage.success('分享链接已成功复制到粘贴板~')
}

const deleteKb = async (item) => {
  try {
    await ElMessageBox.confirm('真的删除该键位 [ ' + item.kb_name + ' ] 吗？', '删除提醒', {
      confirmButtonText: '确定删除',
      cancelButtonText: '我再想想',
      type: 'warning',
      closeOnClickModal: true
    })
  } catch (e) {
    return
  }
  try {
    const res = await delKb({ kb_id: item.kb_id })
    const data = res.data
    if (data === 'yes') {
      ElMessage.success('删除成功~')
      loadMyKb()
    } else if (data === 'notLogin') {
      ElMessage.warning('请先登录！')
    }
  } catch (e) {
    ElMessage.error('删除失败')
  }
}

/* =========================================================
 * 重命名键位
 * ======================================================= */
const openRename = (item) => {
  renameKbId.value = item.kb_id
  renameKbName.value = item.kb_name
  renameDialogVisible.value = true
}

const confirmRename = async () => {
  const name = renameKbName.value.trim()
  if (name.length === 0) {
    ElMessage.warning('键位名称不能为空~')
    return
  }
  if (name.length > 10) {
    ElMessage.warning('键位名称不能超过10个字！')
    return
  }
  try {
    const res = await updateKbName({ kb_id: renameKbId.value, kb_name: name })
    const data = res.data
    if (data === 'yes') {
      ElMessage.success('修改成功~')
      renameDialogVisible.value = false
      loadMyKb()
    } else if (data === 'notLogin') {
      ElMessage.error('修改失败，请重新登录后再尝试！')
      renameDialogVisible.value = false
    }
  } catch (e) {
    ElMessage.error('修改失败')
  }
}

/* =========================================================
 * 生命周期
 * ======================================================= */
onMounted(async () => {
  window.addEventListener('keydown', onKeydown)
  await loadInitInfo()

  const kbShare = route.query.kb_share
  if (kbShare && checkNumOrWord(kbShare)) {
    await loadShareKb(kbShare)
  } else {
    Object.assign(updateData, createInitData())
    updateData.head_info = headInfo.value
  }
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown)
})
</script>

<style scoped lang="scss">
@import '@/styles/legacy/key.scss';
</style>
