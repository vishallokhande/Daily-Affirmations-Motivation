/**
 * Aura — Profile + Streak calendar screen
 */
import { View, ScrollView, Pressable, StyleSheet, Alert, Platform } from 'react-native'
import Animated, { FadeInDown } from 'react-native-reanimated'
import { LinearGradient } from 'expo-linear-gradient'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Flame, Heart, Target, LogOut, ChevronRight, Bell } from 'lucide-react-native'
import { Text } from '@/components/ui/Text'
import { ACCENT, ACCENT_DIM, BG, BORDER, SURFACE, GOLD, TAB_HEIGHT } from '@/lib/theme'
import { useFavorites, useStreak, useProfile } from '@/hooks/useAffirmations'
import { CATEGORIES } from '@/lib/affirmations'
import { localSignOut } from '@/lib/localAuth'
import { APP_NAME } from '@/lib/constants'

const DAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']

function StreakCalendar({ dates }: { dates: string[] }) {
  const today = new Date()
  const start = new Date(today)
  start.setDate(start.getDate() - 27)

  const weeks: Date[][] = []
  let current = new Date(start)
  current.setDate(current.getDate() - current.getDay())

  for (let w = 0; w < 5; w++) {
    const week: Date[] = []
    for (let d = 0; d < 7; d++) {
      week.push(new Date(current))
      current.setDate(current.getDate() + 1)
    }
    weeks.push(week)
  }

  const dateSet = new Set(dates)
  const fmt = (d: Date) => d.toISOString().slice(0, 10)
  const isToday = (d: Date) => fmt(d) === fmt(today)

  return (
    <View style={cal.wrap}>
      <View style={cal.dayLabels}>
        {DAYS.map((d) => <Text key={d} style={cal.dayLabel}>{d}</Text>)}
      </View>
      {weeks.map((week, wi) => (
        <View key={wi} style={cal.week}>
          {week.map((day, di) => {
            const key = fmt(day)
            const active = dateSet.has(key)
            const today2 = isToday(day)
            return (
              <View
                key={di}
                style={[
                  cal.cell,
                  active && cal.cellActive,
                  today2 && cal.cellToday,
                ]}
              >
                <Text style={[cal.cellText, active && cal.cellTextActive, today2 && cal.cellTextToday]}>
                  {day.getDate()}
                </Text>
              </View>
            )
          })}
        </View>
      ))}
    </View>
  )
}

export default function ProfileScreen() {
  const insets = useSafeAreaInsets()
  const { favoriteAffirmations } = useFavorites()
  const { currentStreak, streakDates } = useStreak()
  const { displayName, goals } = useProfile()

  const goalCategories = CATEGORIES.filter((c) => goals.includes(c.id))

  const handleSignOut = () => {
    if (Platform.OS === 'web') {
      if (window.confirm('Sign out? This will reset your progress and return to the welcome screen.')) {
        localSignOut()
      }
    } else {
      Alert.alert('Sign out', 'Reset your progress and return to the welcome screen?', [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Sign out', style: 'destructive', onPress: localSignOut },
      ])
    }
  }

  const initials = displayName
    ? displayName.split(' ').map((w: string) => w[0]).join('').slice(0, 2).toUpperCase()
    : 'AU'

  return (
    <View style={[s.root, { paddingTop: insets.top }]}>
      <LinearGradient
        colors={['#08080F', '#0D0A1E', '#08080F']}
        style={StyleSheet.absoluteFillObject}
        pointerEvents="none"
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[s.scroll, { paddingBottom: TAB_HEIGHT + 32 }]}
      >
        {/* ── Avatar + name ── */}
        <Animated.View entering={FadeInDown.duration(350)} style={s.avatarSection}>
          <LinearGradient colors={['#7c3aed', '#8B5CF6', '#a855f7']} style={s.avatar}>
            <Text style={s.initials}>{initials}</Text>
          </LinearGradient>
          <Text style={s.displayName}>{displayName || APP_NAME + ' User'}</Text>
          <Text style={s.tagline}>Transforming one affirmation at a time ✦</Text>
        </Animated.View>

        {/* ── Stats row ── */}
        <Animated.View entering={FadeInDown.delay(100).duration(350)} style={s.statsRow}>
          <View style={s.statCard}>
            <Flame size={22} color={GOLD} />
            <Text style={s.statValue}>{currentStreak}</Text>
            <Text style={s.statLabel}>Day Streak</Text>
          </View>
          <View style={[s.statCard, s.statCardCenter]}>
            <Heart size={22} color="#f43f5e" />
            <Text style={s.statValue}>{favoriteAffirmations.length}</Text>
            <Text style={s.statLabel}>Favorites</Text>
          </View>
          <View style={s.statCard}>
            <Target size={22} color={ACCENT} />
            <Text style={s.statValue}>{streakDates.length}</Text>
            <Text style={s.statLabel}>Days Active</Text>
          </View>
        </Animated.View>

        {/* ── Streak Calendar ── */}
        <Animated.View entering={FadeInDown.delay(200).duration(350)} style={s.section}>
          <Text style={s.sectionTitle}>Activity Calendar</Text>
          <View style={s.calCard}>
            <StreakCalendar dates={streakDates} />
          </View>
        </Animated.View>

        {/* ── My Goals ── */}
        {goalCategories.length > 0 && (
          <Animated.View entering={FadeInDown.delay(300).duration(350)} style={s.section}>
            <Text style={s.sectionTitle}>My Goals</Text>
            <View style={s.goalsList}>
              {goalCategories.map((cat) => (
                <View key={cat.id} style={s.goalItem}>
                  <LinearGradient
                    colors={[cat.gradient[0], cat.gradient[1]]}
                    style={s.goalIcon}
                  >
                    <Text style={s.goalEmoji}>{cat.emoji}</Text>
                  </LinearGradient>
                  <Text style={s.goalName}>{cat.name}</Text>
                </View>
              ))}
            </View>
          </Animated.View>
        )}

        {/* ── Settings ── */}
        <Animated.View entering={FadeInDown.delay(400).duration(350)} style={s.section}>
          <Text style={s.sectionTitle}>Settings</Text>
          <View style={s.settingsCard}>
            <Pressable style={s.settingsRow} onPress={() => {}}>
              <Bell size={18} color={ACCENT} />
              <Text style={s.settingsLabel}>Daily Reminder</Text>
              <ChevronRight size={16} color="rgba(255,255,255,0.25)" style={{ marginLeft: 'auto' }} />
            </Pressable>
            <View style={s.settingsDivider} />
            <Pressable style={s.settingsRow} onPress={handleSignOut}>
              <LogOut size={18} color="#f87171" />
              <Text style={[s.settingsLabel, { color: '#f87171' }]}>Sign out</Text>
            </Pressable>
          </View>
        </Animated.View>
      </ScrollView>
    </View>
  )
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: BG },
  scroll: { paddingHorizontal: 20, paddingTop: 8 },

  avatarSection: { alignItems: 'center', paddingVertical: 24, gap: 8 },
  avatar: {
    width: 88, height: 88, borderRadius: 28,
    alignItems: 'center', justifyContent: 'center',
    shadowColor: '#8B5CF6', shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5, shadowRadius: 16, elevation: 12,
  },
  initials: { color: '#fff', fontSize: 30, fontWeight: '800' },
  displayName: { color: '#fff', fontSize: 22, fontWeight: '800', letterSpacing: -0.4 },
  tagline: { color: 'rgba(255,255,255,0.38)', fontSize: 13 },

  statsRow: {
    flexDirection: 'row', gap: 10, marginBottom: 24,
  },
  statCard: {
    flex: 1, backgroundColor: SURFACE, borderWidth: 1, borderColor: BORDER,
    borderRadius: 18, padding: 16, alignItems: 'center', gap: 4,
  },
  statCardCenter: {
    borderColor: 'rgba(244,63,94,0.25)', backgroundColor: 'rgba(244,63,94,0.06)',
  },
  statValue: { color: '#fff', fontSize: 20, fontWeight: '800' },
  statLabel: { color: 'rgba(255,255,255,0.38)', fontSize: 11, fontWeight: '600' },

  section: { marginBottom: 24 },
  sectionTitle: { color: '#fff', fontSize: 17, fontWeight: '800', marginBottom: 12 },

  calCard: {
    backgroundColor: SURFACE, borderWidth: 1, borderColor: BORDER,
    borderRadius: 20, padding: 16,
  },

  goalsList: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  goalItem: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: SURFACE, borderWidth: 1, borderColor: BORDER, borderRadius: 999, paddingRight: 14, paddingVertical: 4, paddingLeft: 4 },
  goalIcon: { width: 32, height: 32, borderRadius: 999, alignItems: 'center', justifyContent: 'center' },
  goalEmoji: { fontSize: 16 },
  goalName: { color: 'rgba(255,255,255,0.65)', fontSize: 13, fontWeight: '600' },

  settingsCard: { backgroundColor: SURFACE, borderWidth: 1, borderColor: BORDER, borderRadius: 18 },
  settingsRow: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16 },
  settingsLabel: { color: 'rgba(255,255,255,0.7)', fontSize: 15 },
  settingsDivider: { height: 1, backgroundColor: BORDER, marginHorizontal: 16 },
})

const cal = StyleSheet.create({
  wrap: { gap: 4 },
  dayLabels: { flexDirection: 'row', marginBottom: 6 },
  dayLabel: {
    flex: 1, textAlign: 'center',
    color: 'rgba(255,255,255,0.25)', fontSize: 10, fontWeight: '700',
  },
  week: { flexDirection: 'row', gap: 3 },
  cell: {
    flex: 1, aspectRatio: 1, borderRadius: 6,
    backgroundColor: 'rgba(255,255,255,0.04)',
    alignItems: 'center', justifyContent: 'center',
  },
  cellActive: { backgroundColor: ACCENT_DIM },
  cellToday: { borderWidth: 1, borderColor: ACCENT },
  cellText: { color: 'rgba(255,255,255,0.2)', fontSize: 10 },
  cellTextActive: { color: ACCENT, fontWeight: '700' },
  cellTextToday: { color: '#fff', fontWeight: '800' },
})
