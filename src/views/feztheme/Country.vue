<template>
  <div class="main_content_div">
    <ul class="top_tab_div">
      <li
        v-for="country in countries"
        :key="country.id"
        :id="country.id"
        :class="{ content_this_li: activeCountry === country.id }"
        :style="activeCountry === country.id ? { borderBottom: `2px solid ${country.color}` } : {}"
        @click="activeCountry = country.id"
      >{{ country.name }}</li>
    </ul>
    <div class="content_div">
      <div class="country_img">
        <img :src="currentCountry.img" alt="">
      </div>
      <div class="country_info">
        <div class="country_introduce">
          <b>■ 国情</b><br>
          <template v-for="(line, idx) in introduceLines" :key="'i'+idx">
            {{ line }}<br v-if="idx < introduceLines.length - 1">
          </template>
        </div>
        <div class="country_king">
          <b>■ {{ currentCountry.kingTitle }}</b><br>
          <template v-for="(line, idx) in kingLines" :key="'k'+idx">
            {{ line }}<br v-if="idx < kingLines.length - 1">
          </template>
        </div>
      </div>

      <div class="content_bottom"></div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const activeCountry = ref('sz')

const countries = [
  {
    id: 'sz',
    name: '纳茨瓦',
    color: '#b70005',
    img: '/static/img/country/shizi_introduce.png',
    introduce: '支配着比克特里昂大陆全境的国家是纳茨瓦王国。自古以来被称为魔女居住的土地，人类之外的众多种族集聚与此。\n由于兽面之王亲政，国内较为和平。将国民从长期的压制政策中解放了出来。\n不过对于力量不断上升的匈凯尔王的排斥也很强，下野的原门第贵族们经常伺机叛乱。',
    kingTitle: '国王',
    king: '现在的君主是"纳茨瓦"匈凯尔王。\n以前是个暴君，被人民畏惧，在政权争夺中失败连同家族被逐出国家。\n失去了家园的匈凯尔变得更加凶残，终于被魔女诅咒和女儿一起成为了兽人。\n而安抚匈凯尔荒芜心灵的正是他变成兽人的女儿。\n年幼的女儿说「即使外貌变了，只要有善良和真诚就不用惧怕任何东西」。\n面对女儿的善良，匈凯尔终于意识到自己的错。\n匈凯尔开始为了解救暴政下的人民而奋起，也算是赎自己以前犯的罪。\n不求回报解救人民的匈凯尔渐渐得到了民众的支持。\n民众将匈凯尔比作传说中的「兽人王罗姆」，称为传说的勇者再世。\n匈凯尔结成了一大派系，终于成功打倒了国王势力。\n之后匈凯尔隐瞒了自己的过去，再次坐上了王座。'
  },
  {
    id: 'laotou',
    name: '埃索度',
    color: '#0775fc',
    img: '/static/img/country/laotou_introduce.png',
    introduce: '支配培泰斯塔露大陆全境的国家，埃索度王国。\n这是一个历史悠久的王国，在某古代王国「艾斯塞蒂亚」灭亡后，在兴起的梅鲁吉亚王国第１５代国王埃迪乌斯时代，从王弟塞蒂亚斯被任命统治培泰斯塔露大陆埃索度领地的时期开始。\n现在，温厚的奈亚斯王为最高权力者。审视平衡，实施政治，国力强盛。\n可能与国家的起源有关，崇尚知识，炼金术的研究也不断前进，学者众多。',
    kingTitle: '国王',
    king: '现在的君主是奈亚斯・埃索度，以贤人王著称。\n是位贤明的知识探求者。\n还帮助炼金术研究家们，将合成兽的生成率提高到了8成。\n是位厌世家、爱读书，但却不怠于治世。\n从前是个满腔热血的为政者，现在国家一定程度上进入了安定期，\n于是将大部分政务交给部下，自己则以探求作为兴趣来活动。\n作为贤君，不止是部下，也得到了国民的支持。部下们为了将这个幸福国家\n扩大到世界全土而在努力扩大领土。\n奈亚斯王则是因领土增加能带来更多的知识，\n而对扩大领土保持静观。\n另外，因是梅尔吉亚王国公爵的子孙，本人更喜欢被称为「埃索度公爵」。'
  },
  {
    id: 'nvwang',
    name: '霍尔丁',
    color: '#fcc602',
    img: '/static/img/country/nvwang_introduce.png',
    introduce: '支配奥莱奥鲁大陆的国家，霍尔丁王国。\n虽然长年持续内乱，但是现任女王瓦多丽蒂使国内趋于安定了。\n洋溢着开拓者之风气，尚武之心也很强烈。\n由于瓦多丽蒂女王拥有着压倒性的领袖人物的超凡魅力，企图在内乱中收复国土的同时，也挺身出击称霸其他的大陆。\n是洋溢着最年轻最有活力气氛的国家。',
    kingTitle: '国王',
    king: '现在的君主是瓦多丽蒂・贝鲁库修坦・霍尔丁女王。\n是继承霍尔丁王国建国英雄贝鲁库修坦正统血脉的家族。\n不过家族本身已没落，以牧羊维持生计。\n声称得到了水晶的启示，打倒了腐败的王国，为了世界制霸而崛起的女将军。\n过了很长的平民生活，对家务也熟悉，有时候也对宫廷里过不惯的生活发出不满。\n立志统一世界创建正义和和平之国。'
  },
  {
    id: 'pz',
    name: '盖布兰德',
    color: '#674498',
    img: '/static/img/country/pizi_introduce.png',
    introduce: '支配着苏陶利塔库大陆全境的国家，盖布兰德帝国。\n是忍受着战乱时代，作风霸道的剑之国。\n肥沃宽广的国土总是招致叛乱，国内由于存在拥有着既得权益的贵族群，腐败不堪。\n但是，近年，平民出身的青年继承了帝位，给因袭政治打上了休止符。',
    kingTitle: '皇帝',
    king: '现在的君主是莱依鲁・库・贝鲁达・盖布兰德皇帝。\n因母亲是平民被废了王子之位，但又被宫廷的政权斗争拉出。\n是前盖布兰德皇帝古拉哈的私生子。\n生长于贫民街，当初是不肯继承帝位，但想起自己幼小时的悲惨生活，\n就开始对国家进行改革。\n帝国人民称他为自由帝爱戴，但贵族们则称他为盗贼帝而蔑视。\n不擅长刻板的规则和仪式。身为王族却讨厌王族。\n经常声称视察到城镇里游玩。\n为了没有贫富差距的世界而奋斗着。'
  },
  {
    id: 'loli',
    name: '卡萨多利亚',
    color: 'rgb(0 130 58)',
    img: '/static/img/country/loli_introduce.png',
    introduce: '支配艾凯路纳鲁大陆的国家、卡萨多利亚联合王国。 是近年从强大的国家盖布兰德帝国中独立，拥有独自王权的新国家。\n拥有曾经被称为继承了「原初之王」马鲁库提斯后继的女王，其正统性的支持者很多。\n在联合王国成立的时候，由于各国的国王没有把王位归还，所以在此基础上建立起来的人的正式称号被定义为「圣王／圣女王」。因此也就被称为了卡萨多利亚诸王国。\n盖布兰德皇帝莱依鲁静观卡萨多利亚的一举一动，表面看上去是和平的。邻国的纳茨瓦王匈凯尔王也回避了作为君主的发言。\n因为是人类的全盛时代，所以拥有精灵王的国家前途难料。',
    kingTitle: '国王',
    king: '现在的君主是提法丽丝圣女王。\n建国英雄、佣兵将军文宾迎来的精灵族女性。\n据说其血统继承「最初之王」，国内外都有很多支持者。\n同时诸王之中也有很多人不认同精灵族的女王，因此随时随刻都身处于危险之中。\n平时由文宾在左右保护着她。\n性格温和，是个和平主义者。不韵世事，事实上也不插手政务。\n还是个坚信臣下做的事情一定是为了和平的理想主义者。\n因其血统、美貌、诚实，在国民之中拥有很高的支持率。'
  }
]

const currentCountry = computed(() => {
  return countries.find(c => c.id === activeCountry.value) || countries[0]
})

const introduceLines = computed(() => currentCountry.value.introduce.split('\n'))
const kingLines = computed(() => currentCountry.value.king.split('\n'))
</script>

<style scoped lang="scss">
@import '@/styles/legacy/country.scss';
</style>
