export const pointData = {
  "ybgj": [
    0,
    2,
    3,
    4
  ],
  "llcj": [
    0,
    3,
    4,
    5
  ],
  "fsfb": [
    0,
    3,
    5,
    7
  ],
  "clz": [
    0,
    2,
    3,
    4
  ],
  "mj": [
    0,
    2,
    3,
    4
  ],
  "ddzd": [
    0,
    2,
    4,
    6
  ],
  "jqbh": [
    0,
    2,
    3,
    4
  ],
  "dpnj": [
    0,
    2,
    4,
    6
  ],
  "sj": [
    0,
    2,
    3,
    4
  ],
  "cjz": [
    0,
    2,
    3,
    4
  ],
  "zyz": [
    0,
    2,
    4,
    6
  ],
  "jscc": [
    0,
    2,
    3,
    4
  ],
  "jlcc": [
    0,
    2,
    4,
    6
  ],
  "szjr": [
    0,
    2,
    3,
    4
  ],
  "btj": [
    0,
    2,
    4,
    6
  ],
  "jqgj": [
    0,
    2,
    3,
    4
  ]
}

export const dependencies = {
  "ybgj": {
    "resetsBelow": {
      "level": 3,
      "skills": [
        "llcj",
        "fsfb"
      ]
    }
  },
  "llcj": {
    "require": {
      "ybgj": 3
    },
    "resetsBelow": {
      "level": 3,
      "skills": [
        "fsfb"
      ]
    }
  },
  "fsfb": {
    "require": {
      "ybgj": 3,
      "llcj": 3
    }
  },
  "clz": {
    "resetsBelow": {
      "level": 3,
      "skills": [
        "mj",
        "ddzd",
        "jqbh",
        "dpnj"
      ]
    }
  },
  "mj": {
    "require": {
      "clz": 3
    },
    "resetsBelow": {
      "level": 3,
      "skills": [
        "ddzd"
      ]
    }
  },
  "ddzd": {
    "require": {
      "clz": 3,
      "mj": 3
    }
  },
  "jqbh": {
    "require": {
      "clz": 3
    },
    "resetsBelow": {
      "level": 3,
      "skills": [
        "dpnj"
      ]
    }
  },
  "dpnj": {
    "require": {
      "clz": 3,
      "jqbh": 3
    }
  },
  "sj": {
    "resetsBelow": {
      "level": 3,
      "skills": [
        "cjz",
        "zyz",
        "jscc",
        "jlcc",
        "szjr",
        "btj",
        "jqgj"
      ]
    }
  },
  "cjz": {
    "require": {
      "sj": 3
    },
    "resetsBelow": {
      "level": 3,
      "skills": [
        "zyz"
      ]
    }
  },
  "zyz": {
    "require": {
      "sj": 3,
      "cjz": 3
    }
  },
  "jscc": {
    "require": {
      "sj": 3
    },
    "resetsBelow": {
      "level": 3,
      "skills": [
        "jlcc"
      ]
    }
  },
  "jlcc": {
    "require": {
      "sj": 3,
      "jscc": 3
    }
  },
  "szjr": {
    "require": {
      "sj": 3
    },
    "resetsBelow": {
      "level": 3,
      "skills": [
        "btj"
      ]
    }
  },
  "btj": {
    "require": {
      "sj": 3,
      "szjr": 3
    }
  },
  "jqgj": {
    "require": {
      "sj": 3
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
        "img": "/static/img/skill/warrior/ptgj.png",
        "desc": "砍击对手的基本攻击",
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
        "id": "tckx",
        "name": "痛楚克星",
        "img": "/static/img/skill/warrior/tckx.png",
        "desc": "打起精神，即使受到物理攻击也不退却",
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
          },
          {
            "label": "持续时间(s)",
            "values": [
              "120"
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
        "id": "ybgj",
        "name": "音爆攻击",
        "img": "/static/img/skill/warrior/ybgj.png",
        "desc": "用狂放的剑气将敌人撕碎的真空波动攻击<br>随着级别的上升，威力与射程也会随之上升",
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
              "75",
              "85"
            ]
          }
        ],
        "boxClass": "common_skill_box_div"
      },
      {
        "type": "skill",
        "id": "llcj",
        "name": "力量冲击",
        "img": "/static/img/skill/warrior/llcj.png",
        "desc": "将积蓄的力量一气放出，<br>对直线上的所有敌人进行冲击攻击<br>随着级别的上升，威力与射程也会随之上升",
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
              "26",
              "26",
              "26"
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
        "type": "skill",
        "id": "fsfb",
        "name": "粉碎风暴",
        "img": "/static/img/skill/warrior/fsfb.png",
        "desc": "利用浑身的力量产生的剑气，<br>对前方的所有敌人进行吹飞攻击<br>随着级别的上升，威力与射程也会随之上升<br>\r\n                                <击飞效果>对人专用",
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
              "60",
              "60",
              "60"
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
        "boxClass": "common_skill_box_div"
      },
      {
        "type": "line",
        "class": "connect_line"
      }
    ]
  },
  {
    "name": "单手盾技能",
    "divClass": "shield_skill_div",
    "items": [
      {
        "type": "skill",
        "id": "clz",
        "name": "炽烈斩",
        "img": "/static/img/skill/warrior/clz.png",
        "desc": "通过快速斩击带来的摩擦力，<br>令对方燃烧的攻击<br>\r\n                                <单手武器专用>",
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
              "120",
              "130",
              "140"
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
        "boxClass": "shield_skill_box_div"
      },
      {
        "type": "skill",
        "id": "mj",
        "name": "猛击",
        "img": "/static/img/skill/warrior/mj.png",
        "desc": "用武器猛击，把对手击飞的攻击<br>\r\n                                <单手武器专用>\r\n                                    <吹飞效果> 对人专用",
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
              "110",
              "120",
              "130"
            ]
          }
        ],
        "boxClass": "shield_skill_box_div"
      },
      {
        "type": "skill",
        "id": "ddzd",
        "name": "大地之顿",
        "img": "/static/img/skill/warrior/ddzd.png",
        "desc": "跳跃至目标地点，将武器很有气势地砸向地面，<br>利用冲击波攻击敌人，并使周围敌人的移动速度下降的攻击<br>\r\n                                <单手武器专用>",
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
              "36",
              "36",
              "36"
            ]
          },
          {
            "label": "攻击力",
            "values": [
              "140",
              "160",
              "180"
            ]
          },
          {
            "label": "持续时间(s)",
            "values": [
              "6",
              "6",
              "6"
            ]
          }
        ],
        "boxClass": "shield_skill_box_div"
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
        "id": "jqbh",
        "name": "加强保护",
        "img": "/static/img/skill/warrior/jqbh.png",
        "desc": "将精神力融入盾中，暂时提升防御力<br>但是这是以牺牲攻击力作为代价的<br>\r\n                                <单手武器，盾专用>",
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
            "label": "持续时间(s)",
            "values": [
              "120",
              "120",
              "120"
            ]
          }
        ],
        "boxClass": "shield_skill_box_div"
      },
      {
        "type": "skill",
        "id": "dpnj",
        "name": "盾牌怒击",
        "img": "/static/img/skill/warrior/dpnj.png",
        "desc": "用盾牌给予敌人强力的一击并令其昏迷。<br>\r\n                                <单手武器，盾专用>",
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
              "40",
              "40",
              "40"
            ]
          },
          {
            "label": "持续时间(s)",
            "values": [
              "3",
              "3.5",
              "4"
            ]
          }
        ],
        "boxClass": "shield_skill_box_div"
      },
      {
        "type": "line",
        "class": "connect_line_two"
      },
      {
        "type": "line",
        "class": "connect_vertical_line"
      }
    ]
  },
  {
    "name": "双手/大剑技能",
    "divClass": "hands_sword_skill_div",
    "items": [
      {
        "type": "skill",
        "id": "sj",
        "name": "碎击",
        "img": "/static/img/skill/warrior/sj.png",
        "desc": "给予对手强力的一击，<br>但攻击会产生较大的破绽。<br>\r\n                                <双手武器、大剑兼用>",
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
              "150",
              "180",
              "210"
            ]
          }
        ],
        "boxClass": "hands_sword_skill_box_div"
      },
      {
        "type": "skill",
        "id": "cjz",
        "name": "冲击斩",
        "img": "/static/img/skill/warrior/cjz.png",
        "desc": "能够从远处飞跃到目标身边，<br>并给予其近身的砍击。<br>\r\n                                <双手武器、大剑兼用>",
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
              "110",
              "120"
            ]
          }
        ],
        "boxClass": "hands_sword_skill_box_div"
      },
      {
        "type": "skill",
        "id": "zyz",
        "name": "重压斩",
        "img": "/static/img/skill/warrior/zyz.png",
        "desc": "虽然能够给予敌人以沉重的一击，但是破绽过大。<br>\r\n                                <双手武器、大剑兼用>",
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
              "34",
              "34",
              "34"
            ]
          },
          {
            "label": "攻击力",
            "values": [
              "270",
              "310",
              "350"
            ]
          }
        ],
        "boxClass": "hands_sword_skill_box_div"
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
        "name": "巨兽传承",
        "img": "/static/img/skill/warrior/jscc.png",
        "desc": "跳跃至目标地点，将武器很有气势地砸向地面，<br>利用其强大的冲击波来造成对周围的伤害。<br>提升等级可增强威力并扩大范围<br>\r\n                                <双手武器专用>",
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
              "32",
              "32",
              "32"
            ]
          },
          {
            "label": "攻击力",
            "values": [
              "130",
              "150",
              "170"
            ]
          }
        ],
        "boxClass": "hands_sword_skill_box_div"
      },
      {
        "type": "skill",
        "id": "jlcc",
        "name": "巨龙传承",
        "img": "/static/img/skill/warrior/jlcc.png",
        "desc": "跳跃至目标地点，将武器很有气势地砸向地面，<br>掀起多重冲击波的攻击。<br>随着级别的上升，威力与射程也会随之上升。<br>\r\n                                <双手武器专用>",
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
              "60",
              "60",
              "60"
            ]
          },
          {
            "label": "攻击力",
            "values": [
              "75x3",
              "85x3",
              "95x3"
            ]
          }
        ],
        "boxClass": "hands_sword_skill_box_div"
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
        "id": "szjr",
        "name": "伸张剑刃",
        "img": "/static/img/skill/warrior/szjr.png",
        "desc": "凝聚浑身之力在前方划出真空之刃<br>碰到真空之刃的对手都将被切碎<br>随着级别的上升，威力与射程也会随之上升<br>\r\n                                <大剑专用>",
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
              "35",
              "35",
              "35"
            ]
          },
          {
            "label": "攻击力",
            "values": [
              "175",
              "200",
              "225"
            ]
          }
        ],
        "boxClass": "hands_sword_skill_box_div"
      },
      {
        "type": "skill",
        "id": "btj",
        "name": "暴跳剑",
        "img": "/static/img/skill/warrior/btj.png",
        "desc": "旋转自身的同时轮转剑，<br>攻击自身周围的敌人<br>随着级别的上升，威力与射程也会随之上升<br>\r\n                                <大剑专用>",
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
              "60",
              "60",
              "60"
            ]
          },
          {
            "label": "攻击力",
            "values": [
              "135x2",
              "150x2",
              "165x2"
            ]
          }
        ],
        "boxClass": "hands_sword_skill_box_div"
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
        "type": "skill",
        "id": "jqgj",
        "name": "加强攻击",
        "img": "/static/img/skill/warrior/jqgj.png",
        "desc": "将精神注入武器，<br>暂时提高攻击力<br>但作为代价防御力下降<br>提升等级可提高攻击力，<br>但是防御力也下降得多<br>\r\n                                <双手武器、大剑兼用>",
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
            "label": "攻击上升",
            "values": [
              "5",
              "10",
              "15"
            ]
          },
          {
            "label": "防御下降",
            "values": [
              "10",
              "15",
              "20"
            ]
          },
          {
            "label": "持续时间(s)",
            "values": [
              "120",
              "120",
              "120"
            ]
          }
        ],
        "boxClass": "hands_sword_skill_box_div"
      },
      {
        "type": "line",
        "class": "connect_line_three"
      },
      {
        "type": "line",
        "class": "connect_vertical_line"
      }
    ]
  }
]
