// 校验工具 - 移植自旧项目 regCheck.js / getTime.js

export function checkNumOrWord(str) {
  return /^[0-9a-zA-Z]*$/g.test(str)
}

export function checkChnOrNumOrWord(str) {
  return /^[\u4E00-\u9FA5\uF900-\uFA2D\da-zA-Z]+$/.test(str)
}

export function checkNumber(str) {
  return /^[0-9]*$/.test(str)
}

export function checkEmail(str) {
  return /^([a-zA-Z0-9_-])+@([a-zA-Z0-9_-])+(\.[a-zA-Z0-9_-])+/.test(str)
}

const pad = (num) => String(num).padStart(2, '0')

export function getCurrentTime() {
  const d = new Date()
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`
}

export function getCurrentTimeStr() {
  return Number(getCurrentTime().replace(/[-: ]/g, ''))
}

// getTime(time, param): 将 time 向前推 param 分钟，返回格式化字符串
export function getTime(time, param) {
  const num = Math.floor(param / 60)
  let beforeTime = time.substring(0, 10)
  let year = Number(time.substring(0, 4))
  let month = Number(time.substring(5, 7))
  let day = Number(time.substring(8, 10))

  const afterTime = time.substring(11, 19)
  let hour = Number(afterTime.substring(0, 2))
  let minute = Number(afterTime.substring(3, 5))
  let second = Number(afterTime.substring(6, 8))

  if (minute >= param) {
    minute = minute - param
  } else if (minute < param) {
    if (hour >= num) {
      if (minute + 60 * (num + 1) - param > 60) {
        minute = minute + 60 * num - param
        hour = hour - num
      } else {
        minute = minute + 60 * (num + 1) - param
        hour = 24 - (num + 1)
      }
    } else if (hour < num) {
      if (day > 0) {
        if (minute + 60 * (num + 1) - param > 60) {
          minute = minute + 60 * num - param
          hour = hour + 24 - num
        } else {
          minute = minute + 60 * (num + 1) - param
          hour = hour + 24 - (num + 1)
        }
        day = day - 1
        if (day === 0) {
          if ([1, 5, 7, 8, 10].includes(month)) day = 30
          else if ([2, 4, 6, 9, 11].includes(month)) day = 31
          else if (month === 3) {
            day =
              (year % 100 !== 0 && year % 4 === 0) || year % 400 === 0 ? 29 : 28
          }
          month = month - 1
          if (month === 0) {
            month = 12
            year = year - 1
            day = 31
          }
        }
        beforeTime = `${year}-${pad(month)}-${pad(day)}`
      }
    }
  }

  const newAfter = `${pad(hour)}:${pad(minute)}:${pad(second)}`
  return `${beforeTime} ${newAfter}`
}
