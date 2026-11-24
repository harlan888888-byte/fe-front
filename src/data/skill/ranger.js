export const pointData = {
  "ys": [
    0,
    0,
    1,
    2
  ],
  "dssy": [
    0,
    2,
    3,
    4
  ],
  "cjzj": [
    0,
    2,
    4,
    6
  ],
  "zbph": [
    0,
    2,
    3,
    4
  ],
  "fyph": [
    0,
    2,
    3,
    4
  ],
  "wbph": [
    0,
    2,
    4,
    6
  ],
  "dw": [
    0,
    2,
    3,
    4
  ],
  "llph": [
    0,
    2,
    3,
    4
  ],
  "qhkj": [
    0,
    2,
    4,
    6
  ],
  "kx": [
    0,
    2,
    3,
    4
  ],
  "crsj": [
    0,
    2,
    3,
    4
  ],
  "jy": [
    0,
    3,
    4,
    5
  ],
  "dxsj": [
    0,
    2,
    3,
    4
  ],
  "zssj": [
    0,
    2,
    3,
    4
  ],
  "jzsj": [
    0,
    2,
    3,
    4
  ],
  "xysj": [
    0,
    2,
    3,
    4
  ],
  "qlsj": [
    0,
    2,
    3,
    4
  ],
  "ggsj": [
    0,
    3,
    4,
    5
  ],
  "ydsj": [
    0,
    2,
    3,
    4
  ],
  "qssj": [
    0,
    2,
    3,
    4
  ],
  "bwsj": [
    0,
    2,
    3,
    4
  ],
  "xmsg": [
    0,
    2,
    3,
    4
  ],
  "mdsj": [
    0,
    2,
    3,
    4
  ]
}

export const dependencies = {
  "ys": {
    "resetsBelow": {
      "level": 3,
      "skills": [
        "dssy",
        "cjzj"
      ]
    }
  },
  "dssy": {
    "require": {
      "ys": 3
    },
    "resetsBelow": {
      "level": 3,
      "skills": [
        "cjzj"
      ]
    }
  },
  "cjzj": {
    "require": {
      "ys": 3,
      "dssy": 3
    }
  },
  "zbph": {
    "resetsBelow": {
      "level": 3,
      "skills": [
        "fyph",
        "wbph"
      ]
    }
  },
  "fyph": {
    "require": {
      "zbph": 3
    },
    "resetsBelow": {
      "level": 3,
      "skills": [
        "wbph"
      ]
    }
  },
  "wbph": {
    "require": {
      "zbph": 3,
      "fyph": 3
    }
  },
  "dw": {
    "resetsBelow": {
      "level": 3,
      "skills": [
        "llph",
        "qhkj"
      ]
    }
  },
  "llph": {
    "require": {
      "dw": 3
    },
    "resetsBelow": {
      "level": 3,
      "skills": [
        "qhkj"
      ]
    }
  },
  "qhkj": {
    "require": {
      "dw": 3,
      "llph": 3
    }
  },
  "kx": {
    "resetsBelow": {
      "level": 3,
      "skills": [
        "crsj",
        "jy"
      ]
    }
  },
  "crsj": {
    "require": {
      "kx": 3
    },
    "resetsBelow": {
      "level": 3,
      "skills": [
        "jy"
      ]
    }
  },
  "jy": {
    "require": {
      "kx": 3,
      "crsj": 3
    }
  },
  "dxsj": {
    "resetsBelow": {
      "level": 3,
      "skills": [
        "zssj",
        "jzsj"
      ]
    }
  },
  "zssj": {
    "require": {
      "dxsj": 3
    },
    "resetsBelow": {
      "level": 3,
      "skills": [
        "jzsj"
      ]
    }
  },
  "jzsj": {
    "require": {
      "dxsj": 3,
      "zssj": 3
    }
  },
  "xysj": {
    "resetsBelow": {
      "level": 3,
      "skills": [
        "qlsj",
        "ggsj"
      ]
    }
  },
  "qlsj": {
    "require": {
      "xysj": 3
    },
    "resetsBelow": {
      "level": 3,
      "skills": [
        "ggsj"
      ]
    }
  },
  "ggsj": {
    "require": {
      "xysj": 3,
      "qlsj": 3
    }
  },
  "ydsj": {
    "resetsBelow": {
      "level": 3,
      "skills": [
        "qssj",
        "mdsj"
      ]
    }
  },
  "qssj": {
    "require": {
      "ydsj": 3
    },
    "resetsBelow": {
      "level": 3,
      "skills": [
        "mdsj"
      ]
    }
  },
  "bwsj": {
    "resetsBelow": {
      "level": 3,
      "skills": [
        "xmsg",
        "mdsj"
      ]
    }
  },
  "xmsg": {
    "require": {
      "bwsj": 3
    },
    "resetsBelow": {
      "level": 3,
      "skills": [
        "mdsj"
      ]
    }
  },
  "mdsj": {
    "require": {
      "ydsj": 3,
      "qssj": 3,
      "bwsj": 3,
      "xmsg": 3
    }
  }
}

export const initialValues = {
  "ys": 1
}

export const categories = [
  {
    "name": "基本技能",
    "divClass": "basic_skill_div",
    "items": [
      {
        "type": "skill",
        "id": "jbdjgj",
        "name": "基本短剑攻击",
        "img": "/static/img/skill/ranger/jbdjgj.png",
        "desc": "用锐利的短剑刺击目标的基本技能<br>\r\n                                <短剑专用>",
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
        "id": "jbggj",
        "name": "基本弓攻击",
        "img": "/static/img/skill/ranger/jbggj.png",
        "desc": "对目标射箭的基本技能<br>\r\n                                <弓专用>",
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
              "80"
            ]
          }
        ],
        "boxClass": "basic_skill_box_div"
      },
      {
        "type": "skill",
        "id": "jbqgj",
        "name": "基本枪攻击",
        "img": "/static/img/skill/ranger/jbqgj.png",
        "desc": "<br>\r\n                                <火枪专用><br>*要学会此技能，<br>必须请“阿奈特”师父传授火枪技能",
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
              "140"
            ]
          }
        ],
        "boxClass": "basic_skill_box_div"
      }
    ]
  },
  {
    "name": "刺客技能",
    "divClass": "assassin_skill_div",
    "items": [
      {
        "type": "skill",
        "id": "ys",
        "name": "隐身",
        "img": "/static/img/skill/ranger/ys.png",
        "desc": "隐身自己，<br>在一定时间内不会被敌人察觉的技能。<br>作为代价<br>耐性、移动速度下降",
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
              "1",
              "1"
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
            "label": "持续时间(s)",
            "values": [
              "120",
              "155",
              "195"
            ]
          },
          {
            "label": "移动速度(%)",
            "values": [
              "60",
              "70",
              "80"
            ]
          }
        ],
        "boxClass": "assassin_skill_box_div"
      },
      {
        "type": "skill",
        "id": "dssy",
        "name": "毒蛇撕咬",
        "img": "/static/img/skill/ranger/dssy.png",
        "desc": "使对方中毒的技能<br>\r\n                                <短剑专用>",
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
              "100",
              "100"
            ]
          },
          {
            "label": "持续伤害",
            "values": [
              "15x5",
              "25x5",
              "40x5"
            ]
          }
        ],
        "boxClass": "assassin_skill_box_div"
      },
      {
        "type": "skill",
        "id": "cjzj",
        "name": "惩戒重击",
        "img": "/static/img/skill/ranger/cjzj.png",
        "desc": "在隐身状态下给敌人强力一击，<br>瞬间造成大量伤害。<br>\r\n                                <需要在隐身状态下才能使用><br>\r\n                                    <短剑专用>",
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
              "84",
              "84",
              "84"
            ]
          },
          {
            "label": "攻击力",
            "values": [
              "550",
              "650",
              "750"
            ]
          }
        ],
        "boxClass": "assassin_skill_box_div"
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
        "id": "zbph",
        "name": "足部破坏",
        "img": "/static/img/skill/ranger/zbph.png",
        "desc": "以强力的踢击粉碎目标的足部，<br>使其移动速度下降。<br>\r\n                                <短剑专用>",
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
              "65",
              "65",
              "65"
            ]
          },
          {
            "label": "持续时间(s)",
            "values": [
              "8",
              "9",
              "10"
            ]
          }
        ],
        "boxClass": "assassin_skill_box_div"
      },
      {
        "type": "skill",
        "id": "fyph",
        "name": "防御破坏",
        "img": "/static/img/skill/ranger/fyph.png",
        "desc": "使对方防具暂时无法使用的技能，<br>具有消除战士<加强保护>的效果。<br>降低耐性效果<对人专用><br>\r\n                                        <短剑专用>",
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
              "14",
              "14",
              "14"
            ]
          },
          {
            "label": "攻击力",
            "values": [
              "120",
              "120",
              "120"
            ]
          },
          {
            "full": "特殊效果"
          },
          {
            "label": "持续时间(s)",
            "values": [
              "30",
              "30",
              "30"
            ]
          },
          {
            "label": "耐性减少",
            "values": [
              "-60",
              "-84",
              "-120"
            ]
          }
        ],
        "boxClass": "assassin_skill_box_div"
      },
      {
        "type": "skill",
        "id": "wbph",
        "name": "腕部破坏",
        "img": "/static/img/skill/ranger/wbph.png",
        "desc": "打飞对方的武器，<br>并在一定时间内封印其技能。<br>此外，兼具消除战士的<加强攻击><br>与剑士的<消魔>\r\n                                        技能的效果。<br>解除武器效果<对人专用><br>\r\n                                            <短剑专用>",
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
              "16",
              "16",
              "16"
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
            "label": "持续时间(s)",
            "values": [
              "10",
              "13",
              "16"
            ]
          }
        ],
        "boxClass": "assassin_skill_box_div"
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
        "id": "dw",
        "name": "毒雾",
        "img": "/static/img/skill/ranger/dw.png",
        "desc": "从地面冒出有毒的烟雾<br>令吸入者的体力徐徐减少<br>\r\n                                <短剑专用>",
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
              "10",
              "10",
              "10"
            ]
          },
          {
            "label": "持续伤害",
            "values": [
              "13x8",
              "19x8",
              "25x8"
            ]
          }
        ],
        "boxClass": "assassin_skill_box_div"
      },
      {
        "type": "skill",
        "id": "llph",
        "name": "力量破坏",
        "img": "/static/img/skill/ranger/llph.png",
        "desc": "注入使对方能力减少的特殊技能，<br>具有中断法师<咏唱>的效果<br>能量减少的效果<对人专用><br>\r\n                                        <短剑专用>",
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
              "12",
              "12",
              "12"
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
            "label": "能量减少",
            "values": [
              "15x8",
              "20x8",
              "25x8"
            ]
          }
        ],
        "boxClass": "assassin_skill_box_div"
      },
      {
        "type": "skill",
        "id": "qhkj",
        "name": "漆黑空间",
        "img": "/static/img/skill/ranger/qhkj.png",
        "desc": "在周围产生特殊的技能，令敌人<br>一段时间内看不见周围景象的技能。<br>致盲效果<对人专用><br>\r\n                                    <短剑专用>",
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
              "60",
              "60",
              "60"
            ]
          },
          {
            "full": "特殊效果"
          },
          {
            "label": "持续时间(s)",
            "values": [
              "10",
              "20",
              "30"
            ]
          }
        ],
        "boxClass": "assassin_skill_box_div"
      },
      {
        "type": "line",
        "class": "connect_line"
      }
    ]
  },
  {
    "name": "弓技能",
    "divClass": "arch_skill_div",
    "items": [
      {
        "type": "skill",
        "id": "kx",
        "name": "空袭",
        "img": "/static/img/skill/ranger/kx.png",
        "desc": "令弓箭以抛物线射出的技能。<br>随着级别的上升，范围会随之上升。<br>\r\n                                <弓专用>",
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
              "10",
              "10",
              "10"
            ]
          },
          {
            "label": "攻击力",
            "values": [
              "87",
              "87",
              "87"
            ]
          }
        ],
        "boxClass": "arch_skill_box_div"
      },
      {
        "type": "skill",
        "id": "crsj",
        "name": "炽热射击",
        "img": "/static/img/skill/ranger/crsj.png",
        "desc": "以抛物线射出火箭的技能。<br>提升等级可增强射程及异常状态效果。<br>\r\n                                <弓专用>",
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
              "22",
              "22",
              "22"
            ]
          },
          {
            "label": "攻击力",
            "values": [
              "87",
              "87",
              "87"
            ]
          },
          {
            "label": "持续伤害",
            "values": [
              "24x3",
              "30x3",
              "36x3"
            ]
          }
        ],
        "boxClass": "arch_skill_box_div"
      },
      {
        "type": "skill",
        "id": "jy",
        "name": "箭雨",
        "img": "/static/img/skill/ranger/jy.png",
        "desc": "从天空落下箭雨的技能。<br>增加对法师的技能威力，<br>减少对战士的技能威力，<br>随着级别的上升，威力与射程也会随之上升。<br>\r\n                                <弓专用>",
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
              "40",
              "40",
              "40"
            ]
          },
          {
            "label": "攻击力",
            "values": [
              "15",
              "20",
              "25"
            ]
          }
        ],
        "boxClass": "arch_skill_box_div"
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
        "id": "dxsj",
        "name": "毒性射击",
        "img": "/static/img/skill/ranger/dxsj.png",
        "desc": "射出附带毒药的箭，让人中毒<br>提升等级可增强异常状态效果。\r\n                                <br>\r\n                                <弓专用>",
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
              "22",
              "22",
              "22"
            ]
          },
          {
            "label": "攻击力",
            "values": [
              "87",
              "87",
              "87"
            ]
          },
          {
            "label": "持续伤害",
            "values": [
              "20x4",
              "30x4",
              "40x4"
            ]
          }
        ],
        "boxClass": "arch_skill_box_div"
      },
      {
        "type": "skill",
        "id": "zssj",
        "name": "蛛丝射击",
        "img": "/static/img/skill/ranger/zssj.png",
        "desc": "射出附带黏着物质弓箭，<br>令目标移动减慢<br>提升等级可增强射程及异常状态效果。<br>\r\n                                <br>\r\n                                <弓专用>",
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
            "full": "特殊效果"
          },
          {
            "label": "持续时间(s)",
            "values": [
              "8",
              "9",
              "10"
            ]
          }
        ],
        "boxClass": "arch_skill_box_div"
      },
      {
        "type": "skill",
        "id": "jzsj",
        "name": "精准射击",
        "img": "/static/img/skill/ranger/jzsj.png",
        "desc": "能对多个目标造成伤害的贯穿射击，<br>随着级别的上升，威力和范围会随之上升。\r\n                                <br>\r\n                                <弓专用>",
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
              "110",
              "120"
            ]
          }
        ],
        "boxClass": "arch_skill_box_div"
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
        "id": "xysj",
        "name": "雄鹰射击",
        "img": "/static/img/skill/ranger/xysj.png",
        "desc": "能射向极远处目标的技能。<br>随着级别的上升，威力会随之上升。\r\n                                <br>\r\n                                <弓、火枪兼用>",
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
              "110",
              "112",
              "125"
            ]
          }
        ],
        "boxClass": "arch_skill_box_div"
      },
      {
        "type": "skill",
        "id": "qlsj",
        "name": "强力射击",
        "img": "/static/img/skill/ranger/qlsj.png",
        "desc": "把弓弦拉至极限后射出的强力射击<br>随着级别的上升，威力会随之上升\r\n                                <br>\r\n                                <弓、火枪兼用>",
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
              "30",
              "30",
              "30"
            ]
          },
          {
            "label": "攻击力",
            "values": [
              "260",
              "280",
              "300"
            ]
          }
        ],
        "boxClass": "arch_skill_box_div"
      },
      {
        "type": "skill",
        "id": "ggsj",
        "name": "贯骨射击",
        "img": "/static/img/skill/ranger/ggsj.png",
        "desc": "吹飞同一线上的多个敌人<br>发射强力箭矢的技能。<br>随着级别的上升，威力和范围会随之上升。<br>击飞效果<对人专用>\r\n                                    <br>\r\n                                    <弓、火枪兼用>",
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
              "76",
              "76",
              "76"
            ]
          },
          {
            "label": "攻击力",
            "values": [
              "160",
              "180",
              "200"
            ]
          }
        ],
        "boxClass": "arch_skill_box_div"
      },
      {
        "type": "line",
        "class": "connect_line"
      }
    ]
  },
  {
    "name": "火枪技能",
    "divClass": "gun_skill_div",
    "items": [
      {
        "type": "skill",
        "id": "ydsj",
        "name": "油弹射击",
        "img": "/static/img/skill/ranger/ydsj.png",
        "desc": "使用装填了高可燃性液体的<br>特殊子弹以进行射击。<br>提升等级，<br>射程与异常状态效果会随之上升。\r\n                                <br>\r\n                                <火枪专用><br>*要学会此技能，<br>必须请“阿奈特”师父传授火枪技能",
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
              "12",
              "12",
              "12"
            ]
          },
          {
            "full": "特殊效果"
          },
          {
            "label": "持续时间(s)",
            "values": [
              "20",
              "20",
              "20"
            ]
          }
        ],
        "boxClass": "gun_skill_box_div"
      },
      {
        "type": "skill",
        "id": "qssj",
        "name": "强酸射击",
        "img": "/static/img/skill/ranger/qssj.png",
        "desc": "发射填满了强酸的特殊子弹已进行攻击。<br>提升等级，<br>射程与异常状态效果会随之上升。\r\n                                <br>\r\n                                <火枪专用><br>*要学会此技能，<br>必须请“阿奈特”师父传授火枪技能",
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
              "19",
              "19",
              "19"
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
            "label": "攻击力降低",
            "values": [
              "-30%",
              "-40%",
              "-50%"
            ]
          },
          {
            "label": "持续时间(s)",
            "values": [
              "9",
              "9",
              "9"
            ]
          }
        ],
        "boxClass": "gun_skill_box_div"
      },
      {
        "type": "skill",
        "id": "mdsj",
        "name": "猛毒射击",
        "img": "/static/img/skill/ranger/mdsj.png",
        "desc": "一次性连射出多颗精炼毒性的子弹的射击攻击。<br>提升等级，射程与威力会上升。\r\n                                <br>\r\n                                <火枪专用><br>*要学会此技能，<br>必须请“阿奈特”师父传授火枪技能",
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
              "100",
              "110",
              "120"
            ]
          },
          {
            "label": "持续伤害",
            "values": [
              "30x4",
              "30x4",
              "30x4"
            ]
          }
        ],
        "boxClass": "gun_skill_box_div"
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
        "id": "bwsj",
        "name": "白雾射击",
        "img": "/static/img/skill/ranger/bwsj.png",
        "desc": "发射凝缩了大量烟雾的<br>特殊子弹以进行攻击。<br>在目标地点产生遮蔽视线的烟幕。<br>提升等级，减少能量消耗。\r\n                                <br>\r\n                                <火枪专用><br>*要学会此技能，<br>必须请“阿奈特”师父传授火枪技能",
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
              "30",
              "30",
              "30"
            ]
          },
          {
            "label": "攻击力",
            "values": [
              "0",
              "0",
              "0"
            ]
          },
          {
            "full": "特殊效果"
          },
          {
            "label": "持续时间(s)",
            "values": [
              "12",
              "12",
              "12"
            ]
          }
        ],
        "boxClass": "gun_skill_box_div"
      },
      {
        "type": "skill",
        "id": "xmsg",
        "name": "炫目闪光",
        "img": "/static/img/skill/ranger/xmsg.png",
        "desc": "发射凝缩了大量闪光的<br>特殊子弹以进行支援射击，<br>在目标地点放出抹消黑暗的大量的光，<br>缓解己方的黑暗状态。<br>对敌方<死灵>\r\n                                    施放能造成伤害<br>提升等级，消耗能量会大幅减少。\r\n                                    <br>\r\n                                    <火枪专用><br>*要学会此技能，<br>必须请“阿奈特”师父传授火枪技能",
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
              "56",
              "44",
              "32"
            ]
          },
          {
            "label": "攻击力",
            "values": [
              "0",
              "0",
              "0"
            ]
          },
          {
            "full": "特殊效果"
          },
          {
            "full": "特殊效果"
          }
        ],
        "boxClass": "gun_skill_box_div"
      },
      {
        "type": "line",
        "class": "connect_line",
        "style": "width: 400px;"
      },
      {
        "type": "line",
        "class": "connect_vertical_line",
        "style": "left: 398px;top: -109px;"
      }
    ]
  }
]
