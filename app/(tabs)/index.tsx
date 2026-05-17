/**
 * Aura — Today / Home screen
 * Daily affirmation hero + quick-access feature cards
 */
import { useEffect } from 'react'
import { View, ScrollView, Pressable, StyleSheet, Share } from 'react-native'
import Animated, {
  useSharedValue, useAnimatedStyle, withSpring, withTiming,
  withRepeat, withSequence, Easing, FadeInDown,
} from 'react-native-reanimated'
import { LinearGradient } from 'expo-linear-gradient'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { router } from 'expo-router'
import { Flame, Heart, ChevronRight, Share2 } from 'lucide-react-native'
import { Text } from '@/components/ui/Text'
import { ACCENT, BG, GOLD, TAB_HEIGHT } from '@/lib/theme'
import { getDailyAffirmation, CATEGORIES, getRandomAffirmations } from '@/lib/affirmations'
import { useFavorites, useStreak, useProfile } from '@/hooks/useAffirmations'

export default function TodayScreen() {
  const insets = useSafeAreaInsets()
  const { toggle, isLiked } = useFavorites()
  const { currentStreak, recordToday } = useStreak()
  const { displayName } = useProfile()

  const daily = getDailyAffirmation()
  const category = CATEGORIES.find((c) => c.id === daily.categoryId)
  const suggestions = getRandomAffirmations(3)

  const cardScale = useSharedValue(0.92)
  const cardOp    = useSharedValue(0)
  const glowOp    = useSharedValue(0.4)

  useEffect(() => {
    cardScale.value = withSpring(1, { damping: 16, stiffness: 90 })
    cardOp.value    = withTiming(1, { duration: 500 })
    glowOp.value    = withRepeat(
      withSequence(
        withTiming(1,   { duration: 3000, easing: Easing.inOut(Easing.sin) }),
        withTiming(0.3, { duration: 3000, easing: Easing.inOut(Easing.sin) })
      ), -1, true
    )
    recordToday()
  }, [])

  const cardStyle = useAnimatedStyle(() => ({
    transform: [{ scale: cardScale.value }],
    opacity: cardOp.value,
  }))
  const glowStyle = useAnimatedStyle(() => ({ opacity: glowOp.value }))

  const liked = isLiked(daily.id)

  const greeting = () => {
    const h = new Date().getHours()
    if (h < 12) return 'Good morning'
    if (h < 18) return 'Good afternoon'
    return 'Good evening'
  }

  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })

  return (
    <View style={[s.root, { paddingTop: insets.top }]}>
      <LinearGradient
        colors={['#08080F', '#0D0A1E', '#08080F']}
        style={StyleSheet.absoluteFillObject}
        pointerEvents="none"
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[s.scroll, { paddingBottom: TAB_HEIGHT + 24 }]}
      >
        {/* ── Header ── */}
        <View style={s.header}>
          <View>
            <Text style={s.greeting}>{greeting()}{displayName ? `, ${displayName}` : ''} ✦</Text>
            <Text style={s.dateText}>{today}</Text>
          </View>
          {currentStreak > 0 && (
            <View style={s.streakBadge}>
              <Flame size={14} color={GOLD} />
              <Text style={s.streakCount}>{currentStreak}</Text>
            </View>
          )}
        </View>

        {/* ── Daily affirmation card ── */}
        <Animated.View style={[s.cardWrap, cardStyle]}>
          <Animated.View pointerEvents="none" style={[s.cardGlow, glowStyle]} />
          <LinearGradient
            colors={category?.gradient ?? ['#1e1b4b', '#7c3aed', '#a855f7']}
            start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
            style={s.card}
          >
            {/* Category badge */}
            <View style={s.categoryBadge}>
              <Text style={s.categoryEmoji}>{category?.emoji}</Text>
              <Text style={s.categoryName}>{category?.name}</Text>
            </View>

            {/* Quote */}
            <Text style={s.quoteMarks}>"</Text>
            <Text style={s.quoteText}>{daily.text}</Text>

            {/* Actions */}
            <View style={s.cardActions}>
              <Pressable
                onPress={() => toggle(daily.id)}
                style={({ pressed }) => [s.actionBtn, pressed && { opacity: 0.7 }]}
              >
                <Heart
                  size={20}
                  color={liked ? '#f43f5e' : 'rgba(255,255,255,0.6)'}
                  fill={liked ? '#f43f5e' : 'none'}
                  strokeWidth={2}
                />
              </Pressable>
              <Pressable
                onPress={() => Share.share({ message: `"${daily.text}"\n\n— Aura Daily Affirmations` })}
                style={({ pressed }) => [s.actionBtn, pressed && { opacity: 0.7 }]}
              >
                <Share2 size={18} color="rgba(255,255,255,0.6)" strokeWidth={2} />
              </Pressable>
            </View>
          </LinearGradient>
        </Animated.View>

        {/* ── Streak section ── */}
        {currentStreak > 0 && (
          <Animated.View entering={FadeInDown.delay(200).duration(400)} style={s.streakCard}>
            <LinearGradient
              colors={['rgba(245,158,11,0.12)', 'rgba(245,158,11,0.06)']}
              style={s.streakGrad}
            >
              <View style={s.streakLeft}>
                <Flame size={28} color={GOLD} />
                <View>
                  <Text style={s.streakTitle}>{currentStreak}-day streak!</Text>
                  <Text style={s.streakSub}>Keep going — you're on fire 🔥</Text>
                </View>
              </View>
              <Pressable
                onPress={() => router.push('/(tabs)/profile')}
                style={({ pressed }) => [s.streakCta, pressed && { opacity: 0.7 }]}
              >
                <Text style={s.streakCtaText}>View</Text>
                <ChevronRight size={14} color={GOLD} />
              </Pressable>
            </LinearGradient>
          </Animated.View>
        )}

        {/* ── Quick explore ── */}
        <Animated.View entering={FadeInDown.delay(300).duration(400)}>
          <View style={s.sectionHeader}>
            <Text style={s.sectionTitle}>Explore Categories</Text>
            <Pressable onPress={() => router.push('/(tabs)/explore')} hitSlop={10}>
              <Text style={s.sectionMore}>See all →</Text>
            </Pressable>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.catScroll}>
            {CATEGORIES.slice(0, 6).map((cat) => (
              <Pressable
                key={cat.id}
                onPress={() => router.push({ pathname: '/category/[id]', params: { id: cat.id } })}
                style={({ pressed }) => [s.catChip, pressed && { opacity: 0.8 }]}
              >
                <LinearGradient
                  colors={[cat.gradient[0], cat.gradient[1]]}
                  style={s.catChipGrad}
                >
                  <Text style={s.catEmoji}>{cat.emoji}</Text>
                  <Text style={s.catName}>{cat.name}</Text>
                </LinearGradient>
              </Pressable>
            ))}
          </ScrollView>
        </Animated.View>

        {/* ── More affirmations ── */}
        <Animated.View entering={FadeInDown.delay(400).duration(400)}>
          <View style={s.sectionHeader}>
            <Text style={s.sectionTitle}>More for You</Text>
          </View>
          <View style={s.suggestList}>
            {suggestions.map((aff, i) => {
              const cat = CATEGORIES.find((c) => c.id === aff.categoryId)
              const liked2 = isLiked(aff.id)
              return (
                <View key={aff.id} style={s.suggestCard}>
                  <View style={s.suggestLeft}>
                    <View style={[s.suggestDot, { backgroundColor: cat?.gradient[2] ?? ACCENT }]} />
                    <Text style={s.suggestText} numberOfLines={2}>{aff.text}</Text>
                  </View>
                  <Pressable onPress={() => toggle(aff.id)} hitSlop={10}>
                    <Heart
                      size={18}
                      color={liked2 ? '#f43f5e' : 'rgba(255,255,255,0.3)'}
                      fill={liked2 ? '#f43f5e' : 'none'}
                    />
                  </Pressable>
                </View>
              )
            })}
          </View>
        </Animated.View>
      </ScrollView>
    </View>
  )
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: BG },
  scroll: { paddingHorizontal: 20, paddingTop: 8 },

  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 },
  greeting: { color: '#fff', fontSize: 22, fontWeight: '800', letterSpacing: -0.4 },
  dateText: { color: 'rgba(255,255,255,0.35)', fontSize: 13, marginTop: 2 },
  streakBadge: {
    flexDirection: 'row', alignItems: 'center', gap: 5,
    backgroundColor: 'rgba(245,158,11,0.14)', borderWidth: 1, borderColor: 'rgba(245,158,11,0.3)',
    borderRadius: 999, paddingHorizontal: 12, paddingVertical: 6,
  },
  streakCount: { color: GOLD, fontSize: 14, fontWeight: '800' },

  cardWrap: { marginBottom: 20, position: 'relative' },
  cardGlow: {
    position: 'absolute', inset: -20, borderRadius: 40,
    backgroundColor: 'rgba(139,92,246,0.2)',
  },
  card: {
    borderRadius: 28, padding: 28, minHeight: 260,
    justifyContent: 'space-between',
    shadowColor: '#8B5CF6', shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.5, shadowRadius: 24, elevation: 16,
  },
  categoryBadge: {
    flexDirection: 'row', alignItems: 'center', gap: 6, alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 999,
    paddingHorizontal: 12, paddingVertical: 5,
  },
  categoryEmoji: { fontSize: 14 },
  categoryName: { color: 'rgba(255,255,255,0.8)', fontSize: 12, fontWeight: '600' },
  quoteMarks: { color: 'rgba(255,255,255,0.25)', fontSize: 60, lineHeight: 50, fontWeight: '900', marginTop: 8 },
  quoteText: { color: '#fff', fontSize: 20, fontWeight: '700', lineHeight: 30, letterSpacing: -0.2 },
  cardActions: { flexDirection: 'row', gap: 8, marginTop: 16 },
  actionBtn: {
    width: 40, height: 40, borderRadius: 99,
    backgroundColor: 'rgba(255,255,255,0.12)',
    alignItems: 'center', justifyContent: 'center',
  },

  streakCard: { marginBottom: 24, borderRadius: 20, overflow: 'hidden' },
  streakGrad: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    padding: 18, borderWidth: 1, borderColor: 'rgba(245,158,11,0.2)', borderRadius: 20,
  },
  streakLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  streakTitle: { color: GOLD, fontSize: 15, fontWeight: '800' },
  streakSub: { color: 'rgba(255,255,255,0.45)', fontSize: 12, marginTop: 2 },
  streakCta: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  streakCtaText: { color: GOLD, fontSize: 13, fontWeight: '700' },

  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { color: '#fff', fontSize: 17, fontWeight: '800' },
  sectionMore: { color: ACCENT, fontSize: 13, fontWeight: '600' },

  catScroll: { gap: 10, paddingBottom: 4 },
  catChip: { borderRadius: 18, overflow: 'hidden', marginBottom: 16 },
  catChipGrad: { width: 100, height: 100, alignItems: 'center', justifyContent: 'center', gap: 6 },
  catEmoji: { fontSize: 28 },
  catName: { color: 'rgba(255,255,255,0.8)', fontSize: 11, fontWeight: '700' },

  suggestList: { gap: 10, marginBottom: 8 },
  suggestCard: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    backgroundColor: '#12121E', borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)',
    borderRadius: 16, padding: 16,
  },
  suggestLeft: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 10 },
  suggestDot: { width: 8, height: 8, borderRadius: 999 },
  suggestText: { flex: 1, color: 'rgba(255,255,255,0.7)', fontSize: 13, lineHeight: 19 },
})
