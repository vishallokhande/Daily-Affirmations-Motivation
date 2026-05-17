/**
 * Local auth — AsyncStorage-based auth for offline/standalone use.
 * Used when Supabase is not configured (no env vars).
 *
 * Keys:
 *   aura_started          — user tapped "Begin Journey" (acts as sign-in)
 *   aura_onboarded        — onboarding flow completed
 *   aura_display_name     — optional user-provided name
 *   aura_goals            — JSON array of selected goal category IDs
 *   aura_reminder_hour    — notification reminder hour (0-23)
 *   aura_favorites        — JSON array of saved affirmation IDs
 *   aura_streak_dates     — JSON array of ISO date strings with activity
 */

import AsyncStorage from '@react-native-async-storage/async-storage'
import { DeviceEventEmitter } from 'react-native'

const K = {
  started:      'aura_started',
  onboarded:    'aura_onboarded',
  displayName:  'aura_display_name',
  goals:        'aura_goals',
  reminderHour: 'aura_reminder_hour',
  favorites:    'aura_favorites',
  streakDates:  'aura_streak_dates',
} as const

// ── Auth events (listened to by _layout.tsx) ───────────────────────────────────
export const LOCAL_AUTH_EVENTS = {
  signIn:       '__local_sign_in__',
  signOut:      '__local_sign_out__',
  onboarded:    '__local_onboarded__',
} as const

// ── Auth state ─────────────────────────────────────────────────────────────────

export async function getLocalAuthState(): Promise<{
  isAuthed: boolean
  onboardingCompleted: boolean | null
  displayName: string | null
}> {
  const [started, onboarded, name] = await Promise.all([
    AsyncStorage.getItem(K.started),
    AsyncStorage.getItem(K.onboarded),
    AsyncStorage.getItem(K.displayName),
  ])
  const isAuthed = !!started
  return {
    isAuthed,
    onboardingCompleted: isAuthed ? !!onboarded : null,
    displayName: name,
  }
}

export async function localSignIn(): Promise<void> {
  await AsyncStorage.setItem(K.started, 'true')
  DeviceEventEmitter.emit(LOCAL_AUTH_EVENTS.signIn)
}

export async function localSignOut(): Promise<void> {
  await AsyncStorage.multiRemove(Object.values(K))
  DeviceEventEmitter.emit(LOCAL_AUTH_EVENTS.signOut)
}

export async function completeOnboarding(opts: {
  displayName?: string
  goals?: string[]
  reminderHour?: number
}): Promise<void> {
  const ops: [string, string][] = [[K.onboarded, 'true']]
  if (opts.displayName) ops.push([K.displayName, opts.displayName])
  if (opts.goals)       ops.push([K.goals, JSON.stringify(opts.goals)])
  if (opts.reminderHour !== undefined) ops.push([K.reminderHour, String(opts.reminderHour)])
  await AsyncStorage.multiSet(ops)
  DeviceEventEmitter.emit(LOCAL_AUTH_EVENTS.onboarded)
}

// ── User profile ───────────────────────────────────────────────────────────────

export async function getDisplayName(): Promise<string | null> {
  return AsyncStorage.getItem(K.displayName)
}

export async function setDisplayName(name: string): Promise<void> {
  await AsyncStorage.setItem(K.displayName, name)
}

export async function getGoals(): Promise<string[]> {
  const raw = await AsyncStorage.getItem(K.goals)
  if (!raw) return []
  try { return JSON.parse(raw) } catch { return [] }
}

export async function getReminderHour(): Promise<number> {
  const raw = await AsyncStorage.getItem(K.reminderHour)
  return raw ? parseInt(raw, 10) : 8
}

export async function setReminderHour(hour: number): Promise<void> {
  await AsyncStorage.setItem(K.reminderHour, String(hour))
}

// ── Favorites ──────────────────────────────────────────────────────────────────

export async function getFavorites(): Promise<string[]> {
  const raw = await AsyncStorage.getItem(K.favorites)
  if (!raw) return []
  try { return JSON.parse(raw) } catch { return [] }
}

export async function toggleFavorite(affirmationId: string): Promise<boolean> {
  const favorites = await getFavorites()
  const idx = favorites.indexOf(affirmationId)
  let isFav: boolean
  if (idx === -1) {
    favorites.push(affirmationId)
    isFav = true
  } else {
    favorites.splice(idx, 1)
    isFav = false
  }
  await AsyncStorage.setItem(K.favorites, JSON.stringify(favorites))
  return isFav
}

export async function isFavorite(affirmationId: string): Promise<boolean> {
  const favorites = await getFavorites()
  return favorites.includes(affirmationId)
}

// ── Streak tracking ────────────────────────────────────────────────────────────

function todayISO(): string {
  return new Date().toISOString().slice(0, 10)
}

export async function getStreakDates(): Promise<string[]> {
  const raw = await AsyncStorage.getItem(K.streakDates)
  if (!raw) return []
  try { return JSON.parse(raw) } catch { return [] }
}

export async function markTodayActive(): Promise<void> {
  const dates = await getStreakDates()
  const today = todayISO()
  if (!dates.includes(today)) {
    dates.push(today)
    await AsyncStorage.setItem(K.streakDates, JSON.stringify(dates))
  }
}

export function computeStreak(dates: string[]): number {
  if (dates.length === 0) return 0
  const sorted = [...dates].sort().reverse()
  const today = todayISO()
  let streak = 0
  let current = new Date(today)

  for (const d of sorted) {
    const dDate = new Date(d)
    const diffDays = Math.round(
      (current.getTime() - dDate.getTime()) / 86400000
    )
    if (diffDays <= 1) {
      streak++
      current = dDate
    } else {
      break
    }
  }
  return streak
}
