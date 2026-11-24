<template>
  <div class="main_content_div">
    <ul class="top_tab_div">
      <li
        class="open_search this_li"
        :class="{ search_active: searchOpen }"
        @click="toggleSearch"
      >
        🔎搜索
        <div class="open_icon"></div>
      </li>
      <li></li>
    </ul>

    <div class="fez-search-bar-wrap" v-show="searchOpen">
      <div class="search_div fez-search-bar">
        <div class="fez-search-item">
          <span class="fez-search-label">地图名称:</span>
          <el-input v-model="search.map_name" placeholder="请输入地图名称" clearable @input="liveSearch.trigger" @keyup.enter="liveSearch.searchNow()" />
        </div>
        <div class="fez-search-item">
          <span class="fez-search-label">野怪名称:</span>
          <el-input v-model="search.monster_name" placeholder="请输入野怪名称" clearable @input="liveSearch.trigger" @keyup.enter="liveSearch.searchNow()" />
        </div>
        <div class="fez-search-item">
          <span class="fez-search-label">野怪等级:</span>
          <el-input v-model="search.monster_grade" placeholder="野怪等级" clearable @input="liveSearch.trigger" @keyup.enter="liveSearch.searchNow()" />
        </div>
        <div class="fez-search-item">
          <el-button type="primary" @click="liveSearch.searchNow()">搜 索</el-button>
          <el-button @click="handleClear">清 空</el-button>
          <el-button text type="primary" @click="tipVisible = true">关于野怪</el-button>
        </div>
      </div>
    </div>

    <div class="content_div">
      <div class="table">
        <el-table :data="tableData" border stripe style="width: 100%" @sort-change="handleSortChange">
          <el-table-column type="index" label="序号" width="70" align="center" />
          <el-table-column prop="map_name" label="地图名称" width="150" sortable="custom" />
          <el-table-column prop="monster_name" label="野怪名称" width="110" sortable="custom" />
          <el-table-column prop="monster_grade" label="野怪等级" width="110" align="center" sortable="custom" />
          <el-table-column prop="monster_location" label="野怪位置" width="110" align="center" sortable="custom">
            <template #default="{ row }">
              {{ formatLocation(row.monster_location) }}
            </template>
          </el-table-column>
        </el-table>

        <el-pagination
          class="monster_pagination"
          background
          layout="total, sizes, prev, pager, next, jumper"
          :total="total"
          :current-page="curr"
          :page-size="limit"
          :page-sizes="[10, 20, 30, 40, 50]"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>

      <div class="content_bottom"></div>
    </div>

    <el-dialog v-model="tipVisible" title="关于野怪分布提醒" width="500px" append-to-body>
      <div>
        该野怪分布查询功能目前的对象只针对中央大陆地图的常规野怪，
        该功能的数据会进行不定时更新，若有误可提醒校长修改。
        部分野怪有可能不会直接刷新在对应位置，
        需要到所在位置刷几轮同类野怪才会出，
        例如44级的兽人公爵、27级的鸟人枪兵等等，
        校长暂时还找不到31级的鸟人游侠以及36级的鸟人公主，
        有找到的小伙伴可以及时联系校长，感谢大家~<br /><br />
        野怪数据更新时间：2023年1月15日
      </div>
      <template #footer>
        <el-button @click="tipVisible = false">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { reactive, ref, onMounted } from 'vue'
import request from '@/utils/request'
import { useLiveSearch } from '@/composables/useLiveSearch'

const searchOpen = ref(true)
const tableData = ref([])
const total = ref(0)
const curr = ref(1)
const limit = ref(10)
const tipVisible = ref(false)

const search = reactive({
  map_name: '',
  monster_name: '',
  monster_grade: ''
})

const sort = reactive({
  field: 'map_id',
  sort_type: 'asc'
})

const formatLocation = (loc) => {
  if (!loc) return ''
  return '[' + loc.substring(0, 1) + ',' + loc.substring(1, 2) + ']'
}

const fetchData = async () => {
  const params = {
    page_num: limit.value,
    page_cur: curr.value,
    field: sort.field,
    sort_type: sort.sort_type,
    map_name: search.map_name,
    monster_name: search.monster_name,
    monster_grade: search.monster_grade
  }
  try {
    const res = await request.post('/monster/get_monster', params)
    const data = res.data
    tableData.value = data.data || []
    total.value = Number(data.totalCount) || 0
    limit.value = Number(data.numPerPage) || limit.value
  } catch (e) {
    tableData.value = []
    total.value = 0
  }
}

const toggleSearch = () => {
  searchOpen.value = !searchOpen.value
}

const handleSearch = () => {
  curr.value = 1
  fetchData()
}

// 输入即搜索：防抖 + 相同条件不重复请求
const liveSearch = useLiveSearch(handleSearch, {
  getKey: () => [search.map_name, search.monster_name, search.monster_grade]
})

const handleClear = () => {
  search.map_name = ''
  search.monster_name = ''
  search.monster_grade = ''
  curr.value = 1
  liveSearch.reset()
  fetchData()
}

const handleSizeChange = (size) => {
  limit.value = size
  curr.value = 1
  fetchData()
}

const handleCurrentChange = (page) => {
  curr.value = page
  fetchData()
}

const handleSortChange = ({ prop, order }) => {
  sort.field = prop
  sort.sort_type = order === 'ascending' ? 'asc' : order === 'descending' ? 'desc' : 'asc'
  liveSearch.reset()
  fetchData()
}

onMounted(() => {
  fetchData()
})
</script>

<style scoped lang="scss">
@import '@/styles/legacy/monster.scss';

.monster_pagination {
  margin-top: 16px;
  justify-content: flex-start;
}
</style>
