export const pointData = {
  "jh": [
    0,
    2,
    3,
    4
  ],
  "djzh": [
    0,
    2,
    3,
    4
  ],
  "ddcr": [
    0,
    3,
    5,
    6
  ],
  "njz": [
    0,
    2,
    3,
    4
  ],
  "cjb": [
    0,
    2,
    4,
    6
  ],
  "xxz": [
    0,
    2,
    3,
    4
  ],
  "fc": [
    0,
    2,
    3,
    4
  ],
  "wxjh": [
    0,
    2,
    3,
    4
  ],
  "jpfs": [
    0,
    2,
    4,
    6
  ],
  "fsgj": [
    0,
    2,
    3,
    4
  ],
  "xfzn": [
    0,
    1,
    3,
    6
  ],
  "zd": [
    0,
    2
  ],
  "jgbh": [
    0,
    2
  ],
  "xs": [
    0,
    2
  ],
  "jtkz": [
    0,
    2
  ]
}

export const dependencies = {
  "jh": {
    "resetsBelow": {
      "level": 3,
      "skills": [
        "djzh",
        "ddcr",
        "njz",
        "cjb"
      ]
    }
  },
  "djzh": {
    "require": {
      "jh": 3
    },
    "resetsBelow": {
      "level": 3,
      "skills": [
        "ddcr"
      ]
    }
  },
  "ddcr": {
    "require": {
      "jh": 3,
      "djzh": 3
    }
  },
  "njz": {
    "require": {
      "jh": 3
    },
    "resetsBelow": {
      "level": 3,
      "skills": [
        "cjb"
      ]
    }
  },
  "cjb": {
    "require": {
      "jh": 3,
      "njz": 3
    }
  },
  "xxz": {
    "resetsBelow": {
      "level": 3,
      "skills": [
        "fc",
        "jpfs",
        "wxjh",
        "fsgj",
        "xfzn"
      ]
    }
  },
  "fc": {
    "require": {
      "xxz": 3
    },
    "resetsBelow": {
      "level": 3,
      "skills": [
        "jpfs"
      ]
    }
  },
  "jpfs": {
    "require": {
      "xxz": 3,
      "fc": 3,
      "wxjh": 3
    }
  },
  "wxjh": {
    "require": {
      "xxz": 3
    },
    "resetsBelow": {
      "level": 3,
      "skills": [
        "jpfs"
      ]
    }
  },
  "fsgj": {
    "require": {
      "xxz": 3
    },
    "resetsBelow": {
      "level": 3,
      "skills": [
        "xfzn"
      ]
    }
  },
  "xfzn": {
    "require": {
      "xxz": 3,
      "fsgj": 3
    }
  },
  "zd": {
    "resetsBelow": {
      "level": 1,
      "skills": [
        "jgbh",
        "xs",
        "jtkz"
      ]
    }
  },
  "jgbh": {
    "require": {
      "zd": 1
    }
  },
  "xs": {
    "require": {
      "zd": 1
    }
  },
  "jtkz": {
    "require": {
      "zd": 1
    }
  }
}

export const initialValues = {}

export const categories = [
  {
    "name": "基本技能",
    "divClass": "basic_skill_div",
    "items": [
      {
        "type": "skill",
        "id": "jbgj",
        "name": "基本攻击",
        "img": "/static/img/skill/boxer/jbgj.png",
        "desc": "猛击对手的基本攻击",
        "maxLevel": 0,
        "minLevel": 0,
        "stats": [
          {
            "label": "Lv",
            "values": [
              "1"
            ]
          },
          {
            "label": "攻击力",
            "values": [
              "110"
            ]
          }
        ],
        "boxClass": "basic_skill_box_div"
      },
      {
        "type": "skill",
        "id": "tjkx",
        "name": "突击克星",
        "img": "/static/img/skill/boxer/tjkx.png",
        "desc": "集中气力，一定时间内即使受到攻击<br>也不会害怕",
        "maxLevel": 0,
        "minLevel": 0,
        "stats": [
          {
            "label": "Lv",
            "values": [
              "1"
            ]
          },
          {
            "label": "消耗能量",
            "values": [
              "10"
            ]
          }
        ],
        "boxClass": "basic_skill_box_div"
      }
    ]
  },
  {
    "name": "通用技能",
    "divClass": "common_skill_div",
    "items": [
      {
        "type": "skill",
        "id": "jh",
        "name": "激化",
        "img": "/static/img/skill/boxer/jh.png",
        "desc": "将气集中于拳，一口气向前方发射<br>击飞敌人，<br>技能发动中不会被打断",
        "maxLevel": 3,
        "minLevel": 0,
        "stats": [
          {
            "label": "Lv",
            "values": [
              "1",
              "2",
              "3"
            ]
          },
          {
            "label": "消耗技能点",
            "values": [
              "2",
              "1",
              "1"
            ]
          },
          {
            "label": "消耗能量",
            "values": [
              "40",
              "40",
              "40"
            ]
          },
          {
            "label": "攻击力",
            "values": [
              "170",
              "190",
              "210"
            ]
          }
        ],
        "boxClass": "common_skill_box_div"
      },
      {
        "type": "skill",
        "id": "djzh",
        "name": "打击震撼",
        "img": "/static/img/skill/boxer/djzh.png",
        "desc": "向前方猛烈突进，撞飞挡路的敌人<br>技能发动中不会被打断<br>“撞飞”效果对人专用",
        "maxLevel": 3,
        "minLevel": 0,
        "stats": [
          {
            "label": "Lv",
            "values": [
              "1",
              "2",
              "3"
            ]
          },
          {
            "label": "消耗技能点",
            "values": [
              "2",
              "1",
              "1"
            ]
          },
          {
            "label": "消耗能量",
            "values": [
              "34",
              "34",
              "34"
            ]
          },
          {
            "label": "攻击力",
            "values": [
              "100",
              "120",
              "130"
            ]
          }
        ],
        "boxClass": "common_skill_box_div"
      },
      {
        "type": "skill",
        "id": "ddcr",
        "name": "大地缠绕",
        "img": "/static/img/skill/boxer/ddcr.png",
        "desc": "向上跳起，用拳锤击地面<br>气从拳流入地面中，对周围施加禁止移动效果<br>等级上升后，威力和范围增加<br>释放技能后的硬直时间减少<br>状态异常的效果时间增加",
        "maxLevel": 3,
        "minLevel": 0,
        "stats": [
          {
            "label": "Lv",
            "values": [
              "1",
              "2",
              "3"
            ]
          },
          {
            "label": "消耗技能点",
            "values": [
              "3",
              "2",
              "1"
            ]
          },
          {
            "label": "消耗能量",
            "values": [
              "42",
              "42",
              "42"
            ]
          },
          {
            "label": "攻击力",
            "values": [
              "120",
              "150",
              "180"
            ]
          }
        ],
        "boxClass": "common_skill_box_div"
      },
      {
        "type": "line",
        "class": "connect_line"
      },
      {
        "type": "clean"
      },
      {
        "type": "skill",
        "id": "njz",
        "name": "凝聚斩",
        "img": "/static/img/skill/boxer/njz.png",
        "desc": "摆出防御的架势后，<br>使出击溃对方架势的强力回旋踢<br>摆出架势的时间内耐性上升<br>等级上升后威力增加<br>",
        "maxLevel": 3,
        "minLevel": 0,
        "stats": [
          {
            "label": "Lv",
            "values": [
              "1",
              "2",
              "3"
            ]
          },
          {
            "label": "消耗技能点",
            "values": [
              "2",
              "1",
              "1"
            ]
          },
          {
            "label": "消耗能量",
            "values": [
              "36",
              "36",
              "36"
            ]
          },
          {
            "label": "攻击力",
            "values": [
              "210",
              "225",
              "255"
            ]
          }
        ],
        "boxClass": "common_skill_box_div"
      },
      {
        "type": "skill",
        "id": "cjb",
        "name": "冲击波",
        "img": "/static/img/skill/boxer/cjb.png",
        "desc": "激活气的流动，聚气于拳，<br>将聚集的气击向地面，<br>冲击波会降低周围敌人移动速度<br>威力和射程根据蓄力程度变化，<br>顿足效果时间上升<br>等级上升后，蓄力最大值也会上升",
        "maxLevel": 3,
        "minLevel": 0,
        "stats": [
          {
            "label": "Lv",
            "values": [
              "1",
              "2",
              "3"
            ]
          },
          {
            "label": "消耗技能点",
            "values": [
              "2",
              "2",
              "2"
            ]
          },
          {
            "label": "消耗能量",
            "values": [
              "35",
              "35",
              "35"
            ]
          },
          {
            "label": "攻击力",
            "values": [
              "160",
              "180",
              "220"
            ]
          }
        ],
        "boxClass": "common_skill_box_div"
      },
      {
        "type": "line",
        "class": "connect_line",
        "style": "width: 300px;left: 194px;"
      },
      {
        "type": "clean"
      },
      {
        "type": "skill",
        "id": "xxz",
        "name": "吸血抓",
        "img": "/static/img/skill/boxer/xxz.png",
        "desc": "吸收对方的气，<br>攻击的同时吸收体力<br>还可以吸收建筑的耐久<br>提升等级与威力，<br>发动技能之后的硬直时间减少",
        "maxLevel": 3,
        "minLevel": 0,
        "stats": [
          {
            "label": "Lv",
            "values": [
              "1",
              "2",
              "3"
            ]
          },
          {
            "label": "消耗技能点",
            "values": [
              "2",
              "1",
              "1"
            ]
          },
          {
            "label": "消耗能量",
            "values": [
              "24",
              "24",
              "24"
            ]
          },
          {
            "label": "攻击力",
            "values": [
              "190",
              "225",
              "260"
            ]
          }
        ],
        "boxClass": "common_skill_box_div"
      },
      {
        "type": "skill",
        "id": "fc",
        "name": "蜂刺",
        "img": "/static/img/skill/boxer/fc.png",
        "desc": "从脚部一口气将气放出，<br>发出强烈的飞腿<br>技能发动中不会被打断<br>等级上升后，威力和移动距离会增加",
        "maxLevel": 3,
        "minLevel": 0,
        "stats": [
          {
            "label": "Lv",
            "values": [
              "1",
              "2",
              "3"
            ]
          },
          {
            "label": "消耗技能点",
            "values": [
              "2",
              "1",
              "1"
            ]
          },
          {
            "label": "消耗能量",
            "values": [
              "28",
              "28",
              "28"
            ]
          },
          {
            "label": "攻击力",
            "values": [
              "100",
              "120",
              "130"
            ]
          }
        ],
        "boxClass": "common_skill_box_div"
      },
      {
        "type": "skill",
        "id": "jpfs",
        "name": "激喷粉碎",
        "img": "/static/img/skill/boxer/jpfs.png",
        "desc": "激活气的流动，聚气于拳，<br>一口气放出聚集的气，发出浑身的一击<br>威力和射程根据蓄力程度变化<br>对建筑物的伤害大幅增加<br>等级上升后，蓄力最大值也会上升",
        "maxLevel": 3,
        "minLevel": 0,
        "stats": [
          {
            "label": "Lv",
            "values": [
              "1",
              "2",
              "3"
            ]
          },
          {
            "label": "消耗技能点",
            "values": [
              "2",
              "2",
              "2"
            ]
          },
          {
            "label": "消耗能量",
            "values": [
              "35",
              "35",
              "35"
            ]
          },
          {
            "label": "攻击力",
            "values": [
              "220",
              "330",
              "480"
            ]
          }
        ],
        "boxClass": "common_skill_box_div"
      },
      {
        "type": "line",
        "class": "connect_line"
      },
      {
        "type": "clean"
      },
      {
        "type": "skill",
        "id": "wxjh",
        "name": "危险激活",
        "img": "/static/img/skill/boxer/wxjh.png",
        "desc": "将自身的气注入对方，<br>对对方的状态产生变化，<br>解除敌人的灼烧、中毒状态<br>给予实时伤害<br>对象是建筑时，<br>燃烧建筑物并施加连续伤害。<br>提升等级与威力，对对方的变化也加剧",
        "maxLevel": 3,
        "minLevel": 0,
        "stats": [
          {
            "label": "Lv",
            "values": [
              "2",
              "1",
              "1"
            ]
          },
          {
            "label": "消耗技能点",
            "values": [
              "1",
              "1",
              "2"
            ]
          },
          {
            "label": "消耗能量",
            "values": [
              "24",
              "24",
              "24"
            ]
          },
          {
            "label": "攻击力",
            "values": [
              "210",
              "240",
              "285"
            ]
          }
        ],
        "boxClass": "common_skill_box_div"
      },
      {
        "type": "line",
        "class": "connect_line",
        "style": "width: 206px;left: 194px;"
      },
      {
        "type": "clean"
      },
      {
        "type": "skill",
        "id": "fsgj",
        "name": "反手攻击",
        "img": "/static/img/skill/boxer/fsgj.png",
        "desc": "向前踏出一步，反手攻击<br>等级上升后，威力和移动距离会增加",
        "maxLevel": 3,
        "minLevel": 0,
        "stats": [
          {
            "label": "Lv",
            "values": [
              "1",
              "2",
              "3"
            ]
          },
          {
            "label": "消耗技能点",
            "values": [
              "2",
              "1",
              "1"
            ]
          },
          {
            "label": "消耗能量",
            "values": [
              "16",
              "16",
              "16"
            ]
          },
          {
            "label": "攻击力",
            "values": [
              "190",
              "210",
              "245"
            ]
          }
        ],
        "boxClass": "common_skill_box_div"
      },
      {
        "type": "skill",
        "id": "xfzn",
        "name": "旋风灾难",
        "img": "/static/img/skill/boxer/xfzn.png",
        "desc": "大幅挥动手臂，<br>同时攻击周围的敌人<br>等级上升威力增大",
        "maxLevel": 3,
        "minLevel": 0,
        "stats": [
          {
            "label": "Lv",
            "values": [
              "1",
              "2",
              "3"
            ]
          },
          {
            "label": "消耗技能点",
            "values": [
              "1",
              "2",
              "3"
            ]
          },
          {
            "label": "消耗能量",
            "values": [
              "46",
              "46",
              "46"
            ]
          },
          {
            "label": "攻击力",
            "values": [
              "70",
              "80",
              "90"
            ]
          }
        ],
        "boxClass": "common_skill_box_div"
      },
      {
        "type": "line",
        "class": "connect_line",
        "style": "width: 285px;left: 193px"
      },
      {
        "type": "clean"
      },
      {
        "type": "skill",
        "id": "zd",
        "name": "遮断",
        "img": "/static/img/skill/boxer/zd.png",
        "desc": "激活气的流动，硬化肉体<br>大幅提高耐性<br>受到攻击不会眩晕和害怕（一部分技能除外）<br>代价是能量无法恢复",
        "maxLevel": 1,
        "minLevel": 0,
        "stats": [
          {
            "label": "Lv",
            "values": [
              "1"
            ]
          },
          {
            "label": "消耗技能点",
            "values": [
              "2"
            ]
          },
          {
            "label": "消耗能量",
            "values": [
              "60"
            ]
          }
        ],
        "boxClass": "common_skill_box_div"
      },
      {
        "type": "skill",
        "id": "jgbh",
        "name": "加固保护",
        "img": "/static/img/skill/boxer/jgbh.png",
        "desc": "将气汇聚与身体中，提高耐性<br>代价是攻击力下降",
        "maxLevel": 1,
        "minLevel": 0,
        "stats": [
          {
            "label": "Lv",
            "values": [
              "1"
            ]
          },
          {
            "label": "消耗技能点",
            "values": [
              "2"
            ]
          },
          {
            "label": "消耗能量",
            "values": [
              "40"
            ]
          }
        ],
        "boxClass": "common_skill_box_div"
      },
      {
        "type": "line",
        "class": "connect_line",
        "style": "width: 333px;"
      },
      {
        "type": "clean"
      },
      {
        "type": "skill",
        "id": "xs",
        "name": "牺牲",
        "img": "/static/img/skill/boxer/xs.png",
        "desc": "送出凝聚了自身生命的气，<br>回复己方建筑物<br>发动技能时，体力和能量逐渐减少",
        "maxLevel": 1,
        "minLevel": 0,
        "stats": [
          {
            "label": "Lv",
            "values": [
              "1"
            ]
          },
          {
            "label": "消耗技能点",
            "values": [
              "2"
            ]
          }
        ],
        "boxClass": "common_skill_box_div"
      },
      {
        "type": "line",
        "class": "connect_line",
        "style": "width: 133px;left: 196px;"
      },
      {
        "type": "clean"
      },
      {
        "type": "skill",
        "id": "jtkz",
        "name": "箭塔控制",
        "img": "/static/img/skill/boxer/jtkz.png",
        "desc": "送出凝聚了自身生命的气，<br>强化己方箭塔<br>发动技能时，体力和能量逐渐减少",
        "maxLevel": 1,
        "minLevel": 0,
        "stats": [
          {
            "label": "Lv",
            "values": [
              "1"
            ]
          },
          {
            "label": "消耗技能点",
            "values": [
              "2"
            ]
          }
        ],
        "boxClass": "common_skill_box_div"
      },
      {
        "type": "line",
        "class": "connect_line",
        "style": "width: 133px;left: 196px;"
      },
      {
        "type": "line",
        "class": "connect_vertical_line",
        "style": "position: absolute; left: 62px;top: 225px;height: 67px;margin-left: 204px;"
      },
      {
        "type": "line",
        "class": "connect_vertical_line",
        "style": "position: absolute;left: 62px;top: 358px;height: 134px;margin-left: 204px;"
      },
      {
        "type": "line",
        "class": "connect_vertical_line",
        "style": "position: absolute;left: 267px;top: 358px;height: 67px;margin-left: 204px;"
      },
      {
        "type": "line",
        "class": "connect_vertical_line",
        "style": "position: absolute;left: 63px;top: 560px;height: 134px;margin-left: 204px;"
      }
    ]
  }
]
