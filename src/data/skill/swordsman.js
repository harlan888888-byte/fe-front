export const pointData = {
  "sccj": [
    0,
    2,
    3,
    4
  ],
  "sgjc": [
    0,
    3,
    5,
    6
  ],
  "zjcc": [
    0,
    2,
    3,
    4
  ],
  "ddjc": [
    0,
    2,
    3,
    4
  ],
  "sgsz": [
    0,
    2,
    3,
    4
  ],
  "hdby": [
    0,
    1,
    2,
    4
  ],
  "xm": [
    0,
    1,
    2,
    4
  ],
  "js": [
    0,
    1,
    2,
    4
  ],
  "zjhl": [
    0,
    1,
    2,
    4
  ],
  "hxt": [
    0,
    2,
    3,
    4
  ],
  "xjcc": [
    0,
    1,
    3,
    6
  ],
  "kzyl": [
    0,
    3,
    4,
    5
  ],
  "jscc": [
    0,
    3,
    4,
    5
  ]
}

export const dependencies = {
  "sccj": {
    "resetsBelow": {
      "level": 3,
      "skills": [
        "sgjc",
        "zjcc",
        "ddjc",
        "sgsz",
        "hdby",
        "xm",
        "js",
        "zjhl"
      ]
    }
  },
  "sgjc": {
    "require": {
      "sccj": 3
    },
    "resetsBelow": {
      "level": 3,
      "skills": [
        "zjcc"
      ]
    }
  },
  "zjcc": {
    "require": {
      "sccj": 3,
      "sgjc": 3,
      "ddjc": 3
    }
  },
  "ddjc": {
    "require": {
      "sccj": 3
    },
    "resetsBelow": {
      "level": 3,
      "skills": [
        "zjcc"
      ]
    }
  },
  "sgsz": {
    "require": {
      "sccj": 3
    },
    "resetsBelow": {
      "level": 3,
      "skills": [
        "hdby",
        "xm",
        "js",
        "zjhl"
      ]
    }
  },
  "hdby": {
    "require": {
      "sccj": 3,
      "sgsz": 3
    }
  },
  "xm": {
    "require": {
      "sccj": 3,
      "sgsz": 3
    }
  },
  "js": {
    "require": {
      "sccj": 3,
      "sgsz": 3
    }
  },
  "zjhl": {
    "require": {
      "sccj": 3,
      "sgsz": 3
    }
  },
  "hxt": {
    "resetsBelow": {
      "level": 3,
      "skills": [
        "xjcc",
        "kzyl",
        "xjcc"
      ]
    }
  },
  "xjcc": {
    "require": {
      "hxt": 3
    },
    "resetsBelow": {
      "level": 3,
      "skills": [
        "kzyl",
        "jscc"
      ]
    }
  },
  "kzyl": {
    "require": {
      "hxt": 3,
      "xjcc": 3
    }
  },
  "jscc": {
    "require": {
      "hxt": 3,
      "xjcc": 3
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
        "id": "ptgj",
        "name": "基本攻击",
        "img": "/static/img/skill/swordsman/jbgj.png",
        "desc": "用细剑刺杀敌人的基本攻击",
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
              "100"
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
        "id": "sccj",
        "name": "双重冲击",
        "img": "/static/img/skill/swordsman/sccj.png",
        "desc": "快速施放2段攻击<br>技能使用后，如果再次输入指令的话<br>可以使用后空翻<br>提高等级伤害距离上升",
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
              "20",
              "20",
              "20"
            ]
          },
          {
            "label": "攻击力",
            "values": [
              "95",
              "110",
              "125"
            ]
          }
        ],
        "boxClass": "common_skill_box_div"
      },
      {
        "type": "skill",
        "id": "sgjc",
        "name": "闪光疾刺",
        "img": "/static/img/skill/swordsman/sgjc.png",
        "desc": "利用迅速的连续穿刺打崩对方的架势，<br>提升等级，<br>就有可能打破顽强对手的阵势",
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
              "30",
              "30",
              "30"
            ]
          },
          {
            "label": "攻击力",
            "values": [
              "90",
              "90",
              "90"
            ]
          }
        ],
        "boxClass": "common_skill_box_div"
      },
      {
        "type": "skill",
        "id": "zjcc",
        "name": "终结穿刺",
        "img": "/static/img/skill/swordsman/zjcc.png",
        "desc": "集中精力，与释放出的冲击波一起突向敌人的要害。<br>提升技能等级后，威力与射程会发生改变。<br>随着级别的上升，威力与射程也会随之上升<br>",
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
              "50",
              "50",
              "50"
            ]
          },
          {
            "label": "攻击力",
            "values": [
              "220",
              "260",
              "300"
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
        "id": "ddjc",
        "name": "颠倒疾驰",
        "img": "/static/img/skill/swordsman/ddjc.png",
        "desc": "横扫对面的脚部，绊倒对方。<br>对不害怕的对手没有效果<br>提升等级<br>就有可能打到顽强的对手<br>\r\n                                <摔倒效果>对人专用",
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
              "26",
              "26",
              "26"
            ]
          },
          {
            "label": "攻击力",
            "values": [
              "50",
              "50",
              "50"
            ]
          }
        ],
        "boxClass": "common_skill_box_div"
      },
      {
        "type": "line",
        "class": "connect_line_two",
        "style": "width: 200px;"
      },
      {
        "type": "line",
        "class": "connect_vertical_line"
      },
      {
        "type": "line",
        "class": "connect_vertical_line",
        "style": "top: -43px; left: -22px"
      },
      {
        "type": "clean"
      },
      {
        "type": "skill",
        "id": "sgsz",
        "name": "闪光十字",
        "img": "/static/img/skill/swordsman/sgsz.png",
        "desc": "以高速的剑击产生冲击波，<br>贯穿直线上所有的敌人<br>提高等级伤害与射程，<br>消费的能量也会减少",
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
              "26",
              "24"
            ]
          },
          {
            "label": "攻击力",
            "values": [
              "80",
              "90",
              "100"
            ]
          }
        ],
        "boxClass": "common_skill_box_div"
      },
      {
        "type": "skill",
        "id": "hdby",
        "name": "获得庇护",
        "img": "/static/img/skill/swordsman/hdby.png",
        "desc": "使对象进入刻印状态，<br>对其发动攻击耐性增加<br>同伴攻击有刻印的敌人时<br>也可获得同样效果<br>提升等级，射程上升",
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
              "1",
              "2"
            ]
          },
          {
            "label": "消耗能量",
            "values": [
              "28",
              "28",
              "25"
            ]
          },
          {
            "label": "攻击力",
            "values": [
              "135",
              "135",
              "135"
            ]
          }
        ],
        "boxClass": "common_skill_box_div"
      },
      {
        "type": "line",
        "class": "connect_line_two",
        "style": "width: 250px;"
      },
      {
        "type": "line",
        "class": "connect_vertical_line",
        "style": "left: -426px;top: -50px;height: 74px;"
      },
      {
        "type": "clean"
      },
      {
        "type": "skill",
        "id": "xm",
        "name": "消魔",
        "img": "/static/img/skill/swordsman/xm.png",
        "desc": "使对象进入刻印状态，<br>对其发动攻击免收魔法伤害一次<br>同伴攻击有刻印的敌人时<br>也可获得同样效果<br>提升等级，射程上升",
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
              "1",
              "2"
            ]
          },
          {
            "label": "消耗能量",
            "values": [
              "33",
              "33",
              "30"
            ]
          },
          {
            "label": "攻击力",
            "values": [
              "135",
              "135",
              "135"
            ]
          }
        ],
        "boxClass": "common_skill_box_div",
        "style": "margin-top: 3px;"
      },
      {
        "type": "line",
        "class": "connect_line_two",
        "style": "width: 99px;left: 398px;top: 19px;"
      },
      {
        "type": "line",
        "class": "connect_vertical_line",
        "style": "left: -221px;top: -57px;height: 81px;"
      },
      {
        "type": "clean"
      },
      {
        "type": "skill",
        "id": "js",
        "name": "加速",
        "img": "/static/img/skill/swordsman/js.png",
        "desc": "使对象进入刻印状态，<br>对其发动攻击移动速度增加<br>同伴攻击有刻印的敌人时<br>也可获得同样效果<br>提升等级，射程上升<br>",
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
              "1",
              "2"
            ]
          },
          {
            "label": "消耗能量",
            "values": [
              "28",
              "28",
              "25"
            ]
          },
          {
            "label": "攻击力",
            "values": [
              "135",
              "135",
              "135"
            ]
          }
        ],
        "boxClass": "common_skill_box_div",
        "style": "margin-top: -12px;"
      },
      {
        "type": "line",
        "class": "connect_line_two",
        "style": "width: 99px;left: 398px; top: 12px;"
      },
      {
        "type": "line",
        "class": "connect_vertical_line",
        "style": "left: -221px;top: -93px; height: 65px;"
      },
      {
        "type": "clean"
      },
      {
        "type": "skill",
        "id": "zjhl",
        "name": "增加活力",
        "img": "/static/img/skill/swordsman/zjhl.png",
        "desc": "使对象进入刻印状态，<br>对其发动攻击增加能量回复量<br>同伴攻击有刻印的敌人时<br>也可获得同样效果<br>提升等级，射程上升<br>",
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
              "1",
              "2"
            ]
          },
          {
            "label": "消耗能量",
            "values": [
              "28",
              "28",
              "25"
            ]
          },
          {
            "label": "攻击力",
            "values": [
              "135",
              "135",
              "135"
            ]
          }
        ],
        "boxClass": "common_skill_box_div",
        "style": "margin-top: -11px;"
      },
      {
        "type": "line",
        "class": "connect_line_two",
        "style": "width: 99px;left: 398px;top: 4px;"
      },
      {
        "type": "line",
        "class": "connect_vertical_line",
        "style": "left: -221px;top: -100px;height: 104px;"
      },
      {
        "type": "clean"
      },
      {
        "type": "skill",
        "id": "hxt",
        "name": "后旋踢",
        "img": "/static/img/skill/swordsman/hxt.png",
        "desc": "向前方踢腿的同时后退",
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
              "150",
              "180",
              "210"
            ]
          }
        ],
        "boxClass": "common_skill_box_div"
      },
      {
        "type": "skill",
        "id": "xjcc",
        "name": "迅疾穿刺",
        "img": "/static/img/skill/swordsman/xjcc.png",
        "desc": "以迅疾的行动斩向前方<br>技能使用后，如果再次输入指令的话<br>可以使用后空翻",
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
              "28",
              "28",
              "28"
            ]
          },
          {
            "label": "攻击力",
            "values": [
              "190",
              "210",
              "235"
            ]
          }
        ],
        "boxClass": "common_skill_box_div"
      },
      {
        "type": "skill",
        "id": "kzyl",
        "name": "空中陨落",
        "img": "/static/img/skill/swordsman/kzyl.png",
        "desc": "全力跳向高空，<br>极速落下的同时进行攻击<br>落下中处于不会硬直的状态<br>技能使用后，如果再次输入指令的话<br>可以使用后空翻<br>提高等级伤害上升",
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
              "1",
              "1"
            ]
          },
          {
            "label": "消耗能量",
            "values": [
              "25",
              "25",
              "25"
            ]
          },
          {
            "label": "攻击力",
            "values": [
              "220",
              "260",
              "290"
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
        "id": "jscc",
        "name": "疾速长刺",
        "img": "/static/img/skill/swordsman/jscc.png",
        "desc": "释放高速的突刺攻击<br>技能使用后，如果再次输入指令的话<br>可以使用后空翻<br>提高等级伤害与移动距离上升",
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
              "1",
              "1"
            ]
          },
          {
            "label": "消耗能量",
            "values": [
              "10",
              "10",
              "10"
            ]
          },
          {
            "label": "攻击力",
            "values": [
              "115",
              "125",
              "135"
            ]
          }
        ],
        "boxClass": "common_skill_box_div"
      },
      {
        "type": "line",
        "class": "connect_line_two",
        "style": "width: 60px;margin-left: 205px;"
      },
      {
        "type": "line",
        "class": "connect_vertical_line",
        "style": "left: -424px;top: -42px;height: 67px;margin-left: 204px;"
      }
    ]
  }
]
