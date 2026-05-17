/**
 * Aura — Explore / Categories screen
 */
import { useState } from 'react'
import { View, ScrollView, Pressable, StyleSheet, Dimensions } from 'react-native'
import Animated, { FadeInDown } from 'react-native-reanimated'
import { LinearGradient } from 'expo-linear-gradient'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { router } from 'expo-router'
import { Lock } from 'lucide-react-native'
import { Text } from '@/components/ui/Text'
import { ACCENT, ACCENT_DIM, ACCENT_BORDER, BG, BORDER, TAB_HEIGHT } from '@/lib/theme'
import { CATEGORIES } from '@/lib/affirmations'

const { width: SW } = Dimensions.get('window')
const CARD_W = (SW - 52) / 2

export default function ExploreScreen() {
  const insets = useSafeAreaInsets()
  const [activeFilter, setActiveFilter] = useState<'all' | 'free' | 'premium'>('all')

  const filtered = CATEGORIES.filter((c) => {
    if (activeFilter === 'free') return !c.isPremium
    if (activeFilter === 'premium') return c.isPremium
    return true
  })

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
        {/* Header */}
        <View style={s.header}>
          <Text style={s.title}>Explore</Text>
          <Text style={s.sub}>Find affirmations for every moment.</Text>
        </View>

        {/* Filter chips */}
        <View style={s.filterRow}>
          {(['all', 'free', 'premium'] as const).map((f) => (
            <Pressable
              key={f}
              onPress={() => setActiveFilter(f)}
              style={[s.filterChip, activeFilter === f && s.filterChipActive]}
            >
              <Text style={[s.filterText, activeFilter === f && s.filterTextActive]}>
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </Text>
            </Pressable>
          ))}
        </View>

        {/* Category grid */}
        <View style={s.grid}>
          {filtered.map((cat, i) => (
            <Animated.View
              key={cat.id}
              entering={FadeInDown.delay(i * 60).duration(350)}
              style={s.cardWrap}
            >
              <Pressable
                onPress={() => router.push({ pathname: '/category/[id]', params: { id: cat.id } })}
                style={({ pressed }) => [s.card, pressed && { opacity: 0.85, transform: [{ scale: 0.97 }] }]}
              >
                <LinearGradient
                  colors={cat.gradient}
                  start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
                  style={s.cardGrad}
                >
                  {cat.isPremium && (
                    <View style={s.premiumBadge}>
                      <Lock size={9} color="rgba(255,255,255,0.8)" strokeWidth={2.5} />
                      <Text style={s.premiumText}>Pro</Text>
                    </View>
                  )}
                  <Text style={s.cardEmoji}>{cat.emoji}</Text>
                  <Text style={s.cardName}>{cat.name}</Text>
                  <Text style={s.cardTagline} numberOfLines={2}>{cat.tagline}</Text>
                  <Text style={s.cardCount}>
                    20 affirmations
                  </Text>
                </LinearGradient>
              </Pressable>
            </Animated.View>
          ))}
        </View>
      </ScrollView>
    </View>
  )
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: BG },
  scroll: { paddingHorizontal: 20, paddingTop: 8 },

  header: { marginBottom: 18 },
  title: { color: '#fff', fontSize: 28, fontWeight: '800', letterSpacing: -0.6 },
  sub: { color: 'rgba(255,255,255,0.4)', fontSize: 14, marginTop: 4 },

  filterRow: { flexDirection: 'row', gap: 8, marginBottom: 20 },
  filterChip: {
    paddingHorizontal: 16, paddingVertical: 8,
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderWidth: 1, borderColor: BORDER, borderRadius: 999,
  },
  filterChipActive: { backgroundColor: ACCENT_DIM, borderColor: ACCENT_BORDER },
  filterText: { color: 'rgba(255,255,255,0.45)', fontSize: 13, fontWeight: '600' },
  filterTextActive: { color: ACCENT },

  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  cardWrap: { width: CARD_W },
  card: { borderRadius: 22, overflow: 'hidden' },
  cardGrad: {
    width: CARD_W, minHeight: CARD_W * 1.2, padding: 18,
    justifyContent: 'flex-end',
  },
  premiumBadge: {
    position: 'absolute', top: 12, right: 12,
    flexDirection: 'row', alignItems: 'center', gap: 3,
    backgroundColor: 'rgba(0,0,0,0.35)', borderRadius: 999,
    paddingHorizontal: 8, paddingVertical: 4,
  },
  premiumText: { color: 'rgba(255,255,255,0.85)', fontSize: 10, fontWeight: '700' },
  cardEmoji: { fontSize: 32, marginBottom: 8 },
  cardName: { color: '#fff', fontSize: 16, fontWeight: '800', letterSpacing: -0.3 },
  cardTagline: { color: 'rgba(255,255,255,0.65)', fontSize: 12, lineHeight: 17, marginTop: 3 },
  cardCount: { color: 'rgba(255,255,255,0.4)', fontSize: 11, marginTop: 8, fontWeight: '600' },
})
