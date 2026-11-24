<template>
  <div class="main_content_div">
    <ul class="top_tab_div">
      <li class="this_li">直销相关</li>
    </ul>

    <div class="content_div">
      <div class="content_tip">直销介绍</div>

      <div class="about_direct_selling_content content_children">
        <div class="title_text">关于直销</div>
        <div class="about_direct_selling_text">
          <div class="the_content">
            <p>
              所谓直销商店，就是国家认可的商店，比起普通商店，买的装备品更加强力。<br>
              幻想大陆中的国家直销商店的装备大部分都是等级限制条件低、性能高的优秀装备，但需要达到每个国家指定的战术目标才会开放直销商店。<br>
              战术目标次数可在首都的"总管"处查看，每个国家的直销NPC可以通过fe专区左侧导航栏中的"游戏系统-NPC分布"中查找。
            </p>
          </div>
        </div>
      </div>

      <div class="tactical_target content_children">
        <div class="title_text">战术目标</div>
        <div class="tactical_target_text">
          <div class="the_content">
            <p>
              使直销商店开放的重要因素就是战术目标<br>
              战术目标是指在规定的时间内占领并坚守某一个地图，地图是随机刷新的，但只会在本国领土的相邻地图中随机刷新一个，通常在中央大陆中刷新。<br>
              战术目标每8个小时（现实时间）更新一次，在下一次更新之前只要战术目标属于本国，那么本次战术目标就算达成。<br>
              当前的战术目标可以到总管那查看，或者在地图上会有提示。（如下图）<br><br>
            </p>

            <div class="the_img">
              <div>
                <img src="/static/img/direct_selling/about_direct_selling/tactical_target_details.png" alt="">
              </div>
              <p class="the_img_desc">战术目标详情</p>
            </div>

            <div class="the_img">
              <div>
                <img src="/static/img/direct_selling/about_direct_selling/map_small_logo.png" alt="">
              </div>
              <p class="the_img_desc">战术目标（地图提示）</p>
            </div>
          </div>
        </div>
      </div>

      <div class="open_close content_children">
        <div class="title_text">直销开店与关店</div>
        <div class="open_close_text">
          <div class="the_content">
            <p>
              直销商店以20次战术目标（8小时 x 20次 = 160小时即6天零16小时）为一次周期<br>
              在一次周期（20次）中完成12次或以上次数战术目标，则在第20次更新结束后开店；若没达到12次，则下一周期不开店。<br>
              开店后，在下一周期结束前都可以使用直销商店。
            </p>
          </div>
        </div>
      </div>

      <div class="commodity_type content_children">
        <div class="title_text">直销商品</div>
        <div class="commodity_type_text">
          <div class="the_content">
            <p>
              直销商品每一次都会更新，并且在同一周期中，若有多个国家开启了直销，每个国家的直销商品也不一样。<br>
              每一轮直销商品一般有12件可购买，需要用星石和金币购买，每件商品价格不一样，金币一般不超过40万，星石一般不超过300。<br>
              直销商品不限购，而且都可以交易。
              直销商品详情可通过fe专区左侧导航栏中的"直销系统-直销商品"中查看
            </p>
          </div>
        </div>
      </div>

      <div class="content_bottom"></div>
    </div>
  </div>
</template>

<script setup>
</script>

<style scoped lang="scss">
@import '@/styles/legacy/about_direct_selling.scss';
</style>
