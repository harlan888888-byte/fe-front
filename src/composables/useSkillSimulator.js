import { ref, computed, reactive } from 'vue'

/**
 * 技能模拟器组合式函数
 * @param {Object} pointData - 各技能累计技能点 { id: [0, p1, p2, p3] }
 * @param {Object} dependencies - 技能依赖关系
 *   { id: { require: { prereqId: minLevel }, resetsBelow: { level, skills: [] } } }
 * @param {Object} initialValues - 初始技能等级 { id: level }
 */
export function useSkillSimulator(pointData, dependencies, initialValues = {}) {
  const allIds = Object.keys(pointData)
  const skills = reactive({})
  const max = 40

  const initSkills = () => {
    allIds.forEach((id) => {
      skills[id] = initialValues[id] ?? 0
    })
  }
  initSkills()

  // 已用技能点
  const usedPoints = computed(() => {
    let sum = 0
    allIds.forEach((id) => {
      const level = skills[id] || 0
      const arr = pointData[id]
      if (arr && arr[level] !== undefined) {
        sum += arr[level]
      }
    })
    return sum
  })

  const rest = computed(() => max - usedPoints.value)
  const isOverLimit = computed(() => rest.value < 0)

  // 等级计算：已用<=10 → ceil(used/2)，已用>10 → 5+(used-10)，超限显示 xx
  const grade = computed(() => {
    if (isOverLimit.value) return 'xx'
    const used = usedPoints.value
    if (used <= 10) {
      return Math.ceil(used / 2)
    }
    return 5 + (used - 10)
  })

  /**
   * 设置技能等级，递归处理前置依赖和后置重置
   */
  const setSkillLevel = (id, value) => {
    _setSkillLevel(id, value)
  }

  const _setSkillLevel = (id, value) => {
    if (skills[id] === value) return
    skills[id] = value

    const dep = dependencies[id]
    if (!dep) return

    // 当前技能 > 0 时，满足前置技能最低等级
    if (value > 0 && dep.require) {
      Object.entries(dep.require).forEach(([prereqId, minLevel]) => {
        if ((skills[prereqId] || 0) < minLevel) {
          _setSkillLevel(prereqId, minLevel)
        }
      })
    }

    // 当前技能低于阈值时，重置依赖它的后置技能
    if (dep.resetsBelow) {
      const threshold = dep.resetsBelow.level
      if (value < threshold) {
        dep.resetsBelow.skills.forEach((depId) => {
          if ((skills[depId] || 0) > 0) {
            _setSkillLevel(depId, 0)
          }
        })
      }
    }
  }

  const reset = () => {
    initSkills()
  }

  return {
    skills,
    usedPoints,
    rest,
    max,
    isOverLimit,
    grade,
    setSkillLevel,
    reset
  }
}
