export const pointData = {
  "yc": [
    0,
    0,
    2,
    4
  ],
  "la": [
    0,
    2,
    3,
    4
  ],
  "lb": [
    0,
    2,
    4,
    6
  ],
  "lc": [
    0,
    2,
    4,
    6
  ],
  "ld": [
    0,
    3,
    5,
    7
  ],
  "ha": [
    0,
    2,
    3,
    4
  ],
  "hb": [
    0,
    2,
    4,
    6
  ],
  "hc": [
    0,
    2,
    4,
    6
  ],
  "hd": [
    0,
    3,
    5,
    7
  ],
  "ba": [
    0,
    2,
    3,
    4
  ],
  "bb": [
    0,
    2,
    4,
    6
  ],
  "bc": [
    0,
    2,
    4,
    6
  ],
  "bd": [
    0,
    3,
    5,
    7
  ],
  "ys": [
    0,
    3,
    5,
    7
  ],
  "gd": [
    0,
    3,
    5,
    7
  ],
  "zl": [
    0,
    3,
    5,
    7
  ]
}

export const dependencies = {
  "la": {
    "resetsBelow": {
      "level": 3,
      "skills": [
        "lb",
        "lc",
        "ld",
        "zl",
        "ys"
      ]
    }
  },
  "lb": {
    "require": {
      "la": 3
    },
    "resetsBelow": {
      "level": 3,
      "skills": [
        "ld",
        "zl"
      ]
    }
  },
  "lc": {
    "require": {
      "la": 3
    },
    "resetsBelow": {
      "level": 3,
      "skills": [
        "ld",
        "ys"
      ]
    }
  },
  "ld": {
    "require": {
      "la": 3,
      "lb": 3,
      "lc": 3
    }
  },
  "ha": {
    "resetsBelow": {
      "level": 3,
      "skills": [
        "hb",
        "hc",
        "hd",
        "ys",
        "gd"
      ]
    }
  },
  "hb": {
    "require": {
      "ha": 3
    },
    "resetsBelow": {
      "level": 3,
      "skills": [
        "hd",
        "gd"
      ]
    }
  },
  "hc": {
    "require": {
      "ha": 3
    },
    "resetsBelow": {
      "level": 3,
      "skills": [
        "hd",
        "ys"
      ]
    }
  },
  "hd": {
    "require": {
      "hc": 3,
      "ha": 3,
      "hb": 3
    }
  },
  "ba": {
    "resetsBelow": {
      "level": 3,
      "skills": [
        "bb",
        "bc",
        "bd",
        "gd",
        "zl"
      ]
    }
  },
  "bb": {
    "require": {
      "ba": 3
    },
    "resetsBelow": {
      "level": 3,
      "skills": [
        "bd",
        "gd"
      ]
    }
  },
  "bc": {
    "require": {
      "ba": 3
    },
    "resetsBelow": {
      "level": 3,
      "skills": [
        "bd",
        "zl"
      ]
    }
  },
  "bd": {
    "require": {
      "ba": 3,
      "bb": 3,
      "bc": 3
    }
  },
  "ys": {
    "require": {
      "la": 3,
      "lc": 3,
      "ha": 3,
      "hc": 3
    }
  },
  "gd": {
    "require": {
      "ha": 3,
      "hb": 3,
      "ba": 3,
      "bb": 3
    }
  },
  "zl": {
    "require": {
      "la": 3,
      "lb": 3,
      "ba": 3,
      "bc": 3
    }
  }
}

export const initialValues = {
  "yc": 1
}

export const categories = [
  {
    "name": "基本技能",
    "divClass": "basic_skill_div",
    "items": [
      {
        "type": "skill",
        "id": "jbmfgj",
        "name": "基本魔法攻击",
        "img": "/static/img/skill/master/jbmfgj.png",
        "desc": "施放魔法弹的基本攻击<br>",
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
      },
      {
        "type": "skill",
        "id": "yc",
        "name": "咏唱",
        "img": "/static/img/skill/master/yc.png",
        "desc": "发动大魔法前的预备动作，可以使精力的恢复量增加若干",
        "maxLevel": 3,
        "minLevel": 1,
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
              "-",
              "2",
              "2"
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
            "label": "施法时间(s)",
            "values": [
              "5",
              "4",
              "3"
            ]
          },
          {
            "label": "效果时间(s)",
            "values": [
              "120",
              "240",
              "240"
            ]
          },
          {
            "label": "能量恢复",
            "values": [
              "-",
              "-",
              "+1"
            ]
          }
        ],
        "boxClass": "basic_skill_box_div"
      }
    ]
  },
  {
    "name": "雷法技能",
    "divClass": "thunder_skill_div",
    "items": [
      {
        "type": "skill",
        "id": "la",
        "name": "闪雷",
        "img": "/static/img/skill/master/la.png",
        "desc": "从上空落下雷电的魔法<br>\r\n                                雷魔法<br>\r\n                                <法杖、魔导器兼用>",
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
              "18",
              "18",
              "18"
            ]
          },
          {
            "label": "攻击力",
            "values": [
              "100",
              "120",
              "140"
            ]
          }
        ],
        "boxClass": "thunder_skill_box_div"
      },
      {
        "type": "skill",
        "id": "lb",
        "name": "闪雷矛",
        "img": "/static/img/skill/master/lb.png",
        "desc": "从上空落下凝缩成矛形的闪电，<br>攻击直线上所有敌人的魔法。<br>\r\n                                <使用条件：咏唱有效的时间内><br>\r\n                                    雷魔法<br>\r\n                                    <法杖、魔导器兼用>",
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
              "32",
              "32",
              "32"
            ]
          },
          {
            "label": "攻击力",
            "values": [
              "200",
              "215",
              "230"
            ]
          }
        ],
        "boxClass": "thunder_skill_box_div"
      },
      {
        "type": "skill",
        "id": "ld",
        "name": "审判射线",
        "img": "/static/img/skill/master/ld.png",
        "desc": "从天空落下多个闪电的魔法，<br>\r\n                                <使用条件：咏唱有效的时间内><br>\r\n                                    雷魔法<br>\r\n                                    <法杖专用>",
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
              "2"
            ]
          },
          {
            "label": "消耗能量",
            "values": [
              "80",
              "80",
              "80"
            ]
          },
          {
            "label": "攻击力",
            "values": [
              "80x3",
              "90x3",
              "100x3"
            ]
          }
        ],
        "boxClass": "thunder_skill_box_div",
        "style": "margin-left: 50px"
      },
      {
        "type": "line",
        "class": "connect_line",
        "style": "width: 184px;background-color: blue;"
      },
      {
        "type": "line",
        "class": "connect_line_two"
      },
      {
        "type": "line",
        "class": "connect_vertical_line"
      },
      {
        "type": "line",
        "class": "connect_vertical_line_three",
        "style": "left: 498px;top: 165px;background-color: blue;"
      },
      {
        "type": "clean"
      },
      {
        "type": "skill",
        "id": "lc",
        "name": "雷暴",
        "img": "/static/img/skill/master/lc.png",
        "desc": "从天空降下巨大的落雷，<br>攻击施法地点周围的吹飞魔法。<br>\r\n                                <打飞效果>\r\n                                    <对人专用><br>\r\n                                        <使用条件：咏唱有效的时间内><br>\r\n                                            雷魔法<br>\r\n                                            <法杖、魔导器兼用>",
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
              "33",
              "33",
              "33"
            ]
          },
          {
            "label": "攻击力",
            "values": [
              "100",
              "100",
              "100"
            ]
          },
          {
            "full": "特殊效果"
          }
        ],
        "boxClass": "thunder_skill_box_div"
      },
      {
        "type": "skill",
        "id": "ys",
        "name": "陨石冲击",
        "img": "/static/img/skill/master/ys.png",
        "desc": "落下多个陨石，在目标地点引起爆炸的魔法。<br>随着级别的上升，威力与射程也会随之上升。<br>\r\n                                <使用条件：咏唱有效的时间内><br>\r\n                                    雷与火的复合魔法<br>\r\n                                    <魔导器专用><br>*要学会此技能，<br>必须请提奥奈拉师父传授魔导器的技能",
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
              "2"
            ]
          },
          {
            "label": "消耗能量",
            "values": [
              "80",
              "80",
              "80"
            ]
          },
          {
            "label": "攻击力",
            "values": [
              "150",
              "200",
              "250"
            ]
          }
        ],
        "boxClass": "thunder_skill_box_div",
        "style": "margin-left: 50px"
      },
      {
        "type": "line",
        "class": "connect_line_three"
      },
      {
        "type": "line",
        "class": "connect_line_four"
      },
      {
        "type": "line",
        "class": "connect_vertical_line_two"
      },
      {
        "type": "line",
        "class": "connect_vertical_line_three",
        "style": "height: 66px;top: 292px;"
      },
      {
        "type": "clean"
      }
    ]
  },
  {
    "name": "火法技能",
    "divClass": "fire_skill_div",
    "items": [
      {
        "type": "skill",
        "id": "ha",
        "name": "火球",
        "img": "/static/img/skill/master/ha.png",
        "desc": "放出块状火焰的魔法，<br>中此魔法者浑身燃烧。<br>\r\n                                火魔法<br>\r\n                                <法杖、魔导器兼用>",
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
              "15",
              "15",
              "15"
            ]
          },
          {
            "label": "攻击力",
            "values": [
              "100",
              "120",
              "140"
            ]
          },
          {
            "label": "持续伤害",
            "values": [
              "18x3",
              "24x3",
              "30x3"
            ]
          }
        ],
        "boxClass": "fire_skill_box_div"
      },
      {
        "type": "skill",
        "id": "hc",
        "name": "火花迸发",
        "img": "/static/img/skill/master/hc.png",
        "desc": "投出火焰弹，<br>在着弹地点由于高热<br>而引起爆炸的魔法。<br>中此魔法者浑身燃烧。<br>\r\n                                <使用条件：咏唱有效的时间内>\r\n                                    <br>火魔法<br>\r\n                                    <法杖、魔导器兼用>",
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
              "65",
              "65",
              "65"
            ]
          },
          {
            "label": "攻击力",
            "values": [
              "100",
              "110",
              "120"
            ]
          },
          {
            "label": "持续伤害",
            "values": [
              "18x4",
              "24x4",
              "32x4"
            ]
          }
        ],
        "boxClass": "fire_skill_box_div"
      },
      {
        "type": "skill",
        "id": "hd",
        "name": "地狱焰火",
        "img": "/static/img/skill/master/hd.png",
        "desc": "喷出地狱火焰柱的魔法。<br>中此魔法者浑身燃烧。<br>随着级别的上升，威力与射程也会随之上升。<br>\r\n                                <使用条件：咏唱有效的时间内><br>火魔法<br>\r\n                                    <法杖专用>",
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
              "2"
            ]
          },
          {
            "label": "消耗能量",
            "values": [
              "72",
              "72",
              "72"
            ]
          },
          {
            "label": "攻击力",
            "values": [
              "290",
              "330",
              "370"
            ]
          },
          {
            "label": "持续伤害",
            "values": [
              "24x4",
              "36x4",
              "48x4"
            ]
          }
        ],
        "boxClass": "fire_skill_box_div",
        "style": "margin-left: 50px"
      },
      {
        "type": "line",
        "class": "connect_line"
      },
      {
        "type": "line",
        "class": "connect_line_two"
      },
      {
        "type": "line",
        "class": "connect_vertical_line"
      },
      {
        "type": "line",
        "class": "connect_vertical_line_three",
        "style": "height: 66px;top: 432px;"
      },
      {
        "type": "clean"
      },
      {
        "type": "skill",
        "id": "hb",
        "name": "火焰枪",
        "img": "/static/img/skill/master/hb.png",
        "desc": "放射出火焰枪状的魔法，<br>中此魔法者浑身燃烧。<br>随着级别的上升，威力与异常状态也随之上升。<br>\r\n                                <使用条件：咏唱有效的时间内><br>火魔法<br>\r\n                                    <法杖、魔导器兼用>",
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
              "32",
              "32",
              "32"
            ]
          },
          {
            "label": "攻击力",
            "values": [
              "180",
              "190",
              "200"
            ]
          },
          {
            "label": "持续伤害",
            "values": [
              "24x3",
              "30x3",
              "32x3"
            ]
          }
        ],
        "boxClass": "fire_skill_box_div"
      },
      {
        "type": "skill",
        "id": "gd",
        "name": "圣光盾",
        "img": "/static/img/skill/master/gd.png",
        "desc": "圣光护身的魔法。<br>解除到这魔法之光的人身体会燃烧。<br>随着级别上升发动变快，<br>威力与异常状态效果也随之上升。<br>\r\n                                <使用条件：咏唱有效的时间内><br>冰与火的复合魔法<br>\r\n                                    <魔导器专用><br>*要学会此技能，<br>必须请提奥奈拉师父传授魔导器的技能",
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
              "32",
              "32",
              "32"
            ]
          },
          {
            "label": "攻击力",
            "values": [
              "10",
              "30",
              "50"
            ]
          },
          {
            "label": "持续伤害",
            "values": [
              "24x4",
              "36x4",
              "48x4"
            ]
          },
          {
            "label": "发动时间(s)",
            "values": [
              "5",
              "4",
              "3"
            ]
          },
          {
            "label": "持续时间(s)",
            "values": [
              "60",
              "75",
              "120"
            ]
          }
        ],
        "boxClass": "fire_skill_box_div",
        "style": "margin-left: 50px"
      },
      {
        "type": "line",
        "class": "connect_line_three"
      },
      {
        "type": "line",
        "class": "connect_line_four"
      },
      {
        "type": "line",
        "class": "connect_vertical_line_two"
      },
      {
        "type": "clean"
      }
    ]
  },
  {
    "name": "冰法技能",
    "divClass": "ice_skill_div",
    "items": [
      {
        "type": "skill",
        "id": "ba",
        "name": "冰暴",
        "img": "/static/img/skill/master/ba.png",
        "desc": "施放出将敌人冻住的冰块魔法，<br>中此魔法者行动将变得迟缓。<br>随着级别的上升，威力与异常状态也随之上升。<br>\r\n                                冰魔法<br>\r\n                                <法杖、魔导器兼用>",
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
              "18",
              "18",
              "18"
            ]
          },
          {
            "label": "攻击力",
            "values": [
              "60",
              "80",
              "100"
            ]
          },
          {
            "full": "特殊效果"
          },
          {
            "label": "效果时间(s)",
            "values": [
              "6",
              "8",
              "10"
            ]
          }
        ],
        "boxClass": "ice_skill_box_div"
      },
      {
        "type": "skill",
        "id": "bb",
        "name": "寒冰枪",
        "img": "/static/img/skill/master/bb.png",
        "desc": "放出尖锐冰枪的魔法，<br>凡是触及到此魔法的人，<br>都将难以动弹。<br>随着级别的上升，威力与异常状态也随之上升。<br>\r\n                                <使用条件：咏唱有效的时间内><br>冰魔法<br>\r\n                                    <法杖、魔导器兼用>",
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
              "30",
              "30",
              "30"
            ]
          },
          {
            "label": "攻击力",
            "values": [
              "100",
              "110",
              "120"
            ]
          },
          {
            "full": "特殊效果"
          },
          {
            "full": "解冻后冻结耐性12s"
          },
          {
            "label": "效果时间(s)",
            "values": [
              "2",
              "3",
              "4"
            ]
          }
        ],
        "boxClass": "ice_skill_box_div"
      },
      {
        "type": "skill",
        "id": "bd",
        "name": "冰雪拥抱",
        "img": "/static/img/skill/master/bd.png",
        "desc": "对目标地点施以绝对零度，<br>将对人全部冻住的魔法。<br>中此魔法者，不但行动会被冻住，<br>而且在相对长的时间内行动会变得非常迟缓。<br>随着级别的上升，威力、射程与附加的状态效果也会随之上升。<br>\r\n                                <使用条件：咏唱有效的时间内><br>冰魔法<br>\r\n                                    <法杖专用>",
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
              "2"
            ]
          },
          {
            "label": "消耗能量",
            "values": [
              "68",
              "68",
              "68"
            ]
          },
          {
            "label": "攻击力",
            "values": [
              "80",
              "90",
              "100"
            ]
          },
          {
            "full": "特殊效果"
          },
          {
            "full": "解冻后冻结耐性12s"
          },
          {
            "label": "冻结时间(s)",
            "values": [
              "3.5",
              "4.5",
              "5.5"
            ]
          },
          {
            "label": "减速时间(s)",
            "values": [
              "8",
              "8",
              "8"
            ]
          }
        ],
        "boxClass": "ice_skill_box_div",
        "style": "margin-left: 50px"
      },
      {
        "type": "line",
        "class": "connect_line"
      },
      {
        "type": "line",
        "class": "connect_line_two"
      },
      {
        "type": "line",
        "class": "connect_vertical_line"
      },
      {
        "type": "clean"
      },
      {
        "type": "skill",
        "id": "bc",
        "name": "冰冻波",
        "img": "/static/img/skill/master/bc.png",
        "desc": "将自己周围变为绝对零度的魔法，<br>凡是触及到此魔法的人将被吹飞，<br>并且身体会变得难以移动。<br>随着级别的上升，范围和异常效果也会随之上升。<br>\r\n                                <使用条件：咏唱有效的时间内><br>冰魔法<br>\r\n                                    <法杖、魔导器兼用>",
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
              "44",
              "44",
              "44"
            ]
          },
          {
            "label": "攻击力",
            "values": [
              "100",
              "100",
              "100"
            ]
          },
          {
            "full": "特殊效果"
          },
          {
            "label": "减速时间(s)",
            "values": [
              "6",
              "8",
              "10"
            ]
          }
        ],
        "boxClass": "ice_skill_box_div"
      },
      {
        "type": "skill",
        "id": "zl",
        "name": "重力场",
        "img": "/static/img/skill/master/zl.png",
        "desc": "在指定所处场所产生高密度重力的魔法。<br>进入到这个魔法的效果范围中的人，<br>会因特殊的重力而降低移动速度。<br>随着级别的上升，威力与射程也会随之上升。<br>\r\n                                <使用条件：咏唱有效的时间内><br>雷与冰的复合魔法<br>\r\n                                    <魔导器专用><br>*要学会此技能，<br>必须请提奥奈拉师父传授魔导器的技能",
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
              "2"
            ]
          },
          {
            "label": "消耗能量",
            "values": [
              "64",
              "64",
              "64"
            ]
          },
          {
            "label": "攻击力",
            "values": [
              "50",
              "60",
              "70"
            ]
          },
          {
            "full": "特殊效果"
          },
          {
            "label": "重力场存在时间(s)",
            "values": [
              "4.5",
              "6.5",
              "8.5"
            ]
          },
          {
            "label": "移动速度",
            "values": [
              "-50%",
              "-50%",
              "-50%"
            ]
          }
        ],
        "boxClass": "ice_skill_box_div",
        "style": "margin-left: 50px"
      },
      {
        "type": "line",
        "class": "connect_line_three"
      },
      {
        "type": "line",
        "class": "connect_line_four",
        "style": "background-color: blue;"
      },
      {
        "type": "line",
        "class": "connect_vertical_line_two"
      },
      {
        "type": "line",
        "class": "connect_vertical_line_three",
        "style": "left: 498px;top: 570px;background-color: blue;"
      },
      {
        "type": "clean"
      }
    ]
  }
]
