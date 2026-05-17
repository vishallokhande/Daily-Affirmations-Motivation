/**
 * Aura — Affirmations hooks
 * React hooks for favorites, streak, and affirmation data.
 */

import { useState, useEffect, useCallback } from 'react'
import {
  getFavorites, toggleFavorite as toggleFav, isFavorite as checkFav,
  getStreakDates, markTodayActive, computeStreak,
  getDisplayName, getReminderHour, setReminderHour as saveReminderHour,
  getGoals,
} from '@/lib/localAuth'
import {
  AFFIRMATIONS, CATEGORIES, getDailyAffirmation, getAffirmationsByCategory,
  type Affirmation, type CategoryId,
} from '@/lib/affirmations'

// ── Favorites hook ─────────────────────────────────────────────────────────────

export function useFavorites() {
  const [favoriteIds, setFavoriteIds] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getFavorites().then((ids) => {
      setFavoriteIds(ids)
      setLoading(false)
    })
  }, [])

  const toggle = useCallback(async (id: string) => {
    const isFav = await toggleFav(id)
    setFavoriteIds((prev) =>
      isFav ? [...prev, id] : prev.filter((fid) => fid !== id)
    )
    return isFav
  }, [])

  const isLiked = useCallback(
    (id: string) => favoriteIds.includes(id),
    [favoriteIds]
  )

  const favoriteAffirmations = AFFIRMATIONS.filter((a) => favoriteIds.includes(a.id))

  return { favoriteIds, favoriteAffirmations, toggle, isLiked, loading }
}

// ── Streak hook ────────────────────────────────────────────────────────────────

export function useStreak() {
  const [streakDates, setStreakDates] = useState<string[]>([])
  const [currentStreak, setCurrentStreak] = useState(0)
  const [loading, setLoading] = useState(true)

  const refresh = useCallback(async () => {
    const dates = await getStreakDates()
    setStreakDates(dates)
    setCurrentStreak(computeStreak(dates))
    setLoading(false)
  }, [])

  useEffect(() => { refresh() }, [refresh])

  const recordToday = useCallback(async () => {
    await markTodayActive()
    await refresh()
  }, [refresh])

  return { streakDates, currentStreak, recordToday, loading }
}

// ── User profile hook ──────────────────────────────────────────────────────────

export function useProfile() {
  const [displayName, setDisplayNameState] = useState<string | null>(null)
  const [reminderHour, setReminderHourState] = useState(8)
  const [goals, setGoalsState] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([getDisplayName(), getReminderHour(), getGoals()]).then(
      ([name, hour, userGoals]) => {
        setDisplayNameState(name)
        setReminderHourState(hour)
        setGoalsState(userGoals)
        setLoading(false)
      }
    )
  }, [])

  const updateReminderHour = useCallback(async (hour: number) => {
    await saveReminderHour(hour)
    setReminderHourState(hour)
  }, [])

  return { displayName, reminderHour, goals, loading, updateReminderHour }
}

// ── Daily affirmation hook ─────────────────────────────────────────────────────

export function useDailyAffirmation() {
  const daily = getDailyAffirmation()
  const category = CATEGORIES.find((c) => c.id === daily.categoryId)
  return { affirmation: daily, category }
}

// ── Category affirmations hook ─────────────────────────────────────────────────

export function useCategoryAffirmations(categoryId: CategoryId) {
  return {
    affirmations: getAffirmationsByCategory(categoryId),
    category: CATEGORIES.find((c) => c.id === categoryId),
  }
}
