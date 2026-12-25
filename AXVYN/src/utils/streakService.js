// AXVYN Workout Streak Tracking Service
const STREAK_STORAGE_KEY = 'axvyn_streak_data'

export function getTodayDateString(date = new Date()) {
  try {
    const dObj = date instanceof Date ? date : new Date(date)
    const y = dObj.getFullYear()
    const m = String(dObj.getMonth() + 1).padStart(2, '0')
    const d = String(dObj.getDate()).padStart(2, '0')
    return `${y}-${m}-${d}`
  } catch {
    const now = new Date()
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
  }
}

function parseDate(dateStr) {
  try {
    if (typeof dateStr === 'string' && dateStr.includes('-')) {
      const [y, m, d] = dateStr.split('-').map(Number)
      return new Date(y, m - 1, d)
    }
  } catch {}
  return new Date()
}

function isFriday(dateStr) {
  const d = parseDate(dateStr)
  return d.getDay() === 5
}

function getDayDifference(fromStr, toStr) {
  const from = parseDate(fromStr)
  const to = parseDate(toStr)
  const diffTime = to.getTime() - from.getTime()
  return Math.round(diffTime / (1000 * 60 * 60 * 24))
}

export function getStreakData() {
  const todayStr = getTodayDateString()
  let data = {
    currentStreak: 0,
    bestStreak: 0,
    lastCompletedDate: null,
  }

  try {
    const raw = localStorage.getItem(STREAK_STORAGE_KEY)
    if (raw) {
      data = { ...data, ...JSON.parse(raw) }
    }
  } catch (e) {
    console.warn('Failed to load streak data:', e)
  }

  if (data.lastCompletedDate) {
    if (data.lastCompletedDate === todayStr) {
      return {
        ...data,
        completedToday: true,
      }
    }

    const dayDiff = getDayDifference(data.lastCompletedDate, todayStr)

    if (dayDiff === 1) {
      return {
        ...data,
        completedToday: false,
      }
    } else if (dayDiff === 2) {
      const yesterday = new Date()
      yesterday.setDate(yesterday.getDate() - 1)
      const yesterdayStr = getTodayDateString(yesterday)

      if (isFriday(yesterdayStr)) {
        return {
          ...data,
          completedToday: false,
        }
      } else {
        data.currentStreak = 0
        saveStreakData(data)
        return {
          ...data,
          completedToday: false,
        }
      }
    } else if (dayDiff > 2) {
      data.currentStreak = 0
      saveStreakData(data)
      return {
        ...data,
        completedToday: false,
      }
    }
  }

  return {
    ...data,
    completedToday: false,
  }
}

export function saveStreakData(data) {
  try {
    localStorage.setItem(
      STREAK_STORAGE_KEY,
      JSON.stringify({
        currentStreak: data.currentStreak || 0,
        bestStreak: data.bestStreak || 0,
        lastCompletedDate: data.lastCompletedDate || null,
      })
    )
  } catch (e) {
    console.warn('Failed to save streak data:', e)
  }
}

export function recordWorkoutCompleted() {
  const current = getStreakData()
  const todayStr = getTodayDateString()

  if (current.lastCompletedDate === todayStr) {
    return current
  }

  let newStreak = 1

  if (current.lastCompletedDate) {
    const dayDiff = getDayDifference(current.lastCompletedDate, todayStr)

    if (dayDiff === 1) {
      newStreak = (current.currentStreak || 0) + 1
    } else if (dayDiff === 2) {
      const yesterday = new Date()
      yesterday.setDate(yesterday.getDate() - 1)
      if (isFriday(getTodayDateString(yesterday))) {
        newStreak = (current.currentStreak || 0) + 1
      }
    }
  }

  const newBest = Math.max(current.bestStreak || 0, newStreak)

  const updated = {
    currentStreak: newStreak,
    bestStreak: newBest,
    lastCompletedDate: todayStr,
    completedToday: true,
  }

  saveStreakData(updated)
  return updated
}
