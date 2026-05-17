/**
 * Aura — Category detail: full-screen swipeable affirmation viewer
 */
import { useState, useRef, useCallback } from 'react'
import {
  View, FlatList, Pressable, StyleSheet, Dimensions, Share,
} from 'react-native'
import type { ViewToken } from 'react-native'
import Animated, { FadeIn } from 'react-native-reanimated'
import { LinearGradient } from 'expo-linear-gradient'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { router, useLocalSearchParams } from 'expo-router'
import { ChevronLeft, Heart, Share2, Shuffle } from 'lucide-react-native'
import { Text } from '@/components/ui/Text'
import { ACCENT, BG } from '@/lib/theme'
import {
  getAffirmationsByCategory, getCategoryById,
  type CategoryId, type Affirmation,
} from '@/lib/affirmations'
import { useFavorites } from '@/hooks/useAffirmations'

const { width: SW, height: SH } = Dimensions.get('window')

function AffirmationSlide({
  item, index, total, category, isLiked, onToggle,
}: {
  item: Affirmation
  index: number
  total: number
  category: ReturnType<typeof getCategoryById>
  isLiked: boolean
  onToggle: (id: string) => void
}) {
  const handleShare = async () => {
    await Share.share({ message: `"${item.text}"\n\n— Aura Daily Affirmations` })
  }

  return (
    <View style={slide.wrap}>
      <LinearGradient
        colors={category?.gradient ?? ['#1e1b4b', '#7c3aed', '#a855f7']}
        start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
        style={slide.card}
      >
        {/* Category badge */}
        <View style={slide.badge}>
          <Text style={slide.badgeEmoji}>{category?.emoji}</Text>
          <Text style={slide.badgeName}>{category?.name}</Text>
        </View>

        {/* Affirmation text */}
        <View style={slide.quoteWrap}>
          <Text style={slide.quoteOpen}>{'\u201C'}</Text>
          <Text style={slide.quoteText}>{item.text}</Text>
          <Text style={slide.quoteClose}>{'\u201D'}</Text>
        </View>

        {/* Counter */}
        <Text style={slide.counter}>{index + 1} / {total}</Text>

        {/* Actions */}
        <View style={slide.actions}>
          <Pressable
            onPress={() => onToggle(item.id)}
            style={({ pressed }) => [slide.actionBtn, pressed && { opacity: 0.7 }]}
          >
            <Heart
              size={22}
              color={isLiked ? '#f43f5e' : 'rgba(255,255,255,0.7)'}
              fill={isLiked ? '#f43f5e' : 'none'}
            />
          </Pressable>
          <Pressable
            onPress={handleShare}
            style={({ pressed }) => [slide.actionBtn, pressed && { opacity: 0.7 }]}
          >
            <Share2 size={20} color="rgba(255,255,255,0.7)" />
          </Pressable>
        </View>
      </LinearGradient>

      {/* Swipe hint for first card */}
      {index === 0 && (
        <Animated.View entering={FadeIn.delay(900).duration(400)} style={slide.hint}>
          <Text style={slide.hintText}>Swipe for next affirmation ›</Text>
        </Animated.View>
      )}
    </View>
  )
}

export default function CategoryScreen() {
  const insets = useSafeAreaInsets()
  const { id } = useLocalSearchParams<{ id: string }>()
  const { toggle, isLiked } = useFavorites()

  const category = getCategoryById(id as CategoryId)
  const [affirmations, setAffirmations] = useState<Affirmation[]>(() =>
    getAffirmationsByCategory(id as CategoryId)
  )
  const [currentIndex, setCurrentIndex] = useState(0)

  const viewabilityConfig = useRef({ viewAreaCoveragePercentThreshold: 50 })
  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (viewableItems.length > 0) {
        setCurrentIndex(viewableItems[0].index ?? 0)
      }
    }
  )

  const shuffle = useCallback(() => {
    setAffirmations((prev) => [...prev].sort(() => Math.random() - 0.5))
  }, [])

  if (!category) return null

  const DOT_COUNT = Math.min(10, affirmations.length)

  return (
    <View style={[s.root, { paddingTop: insets.top }]}>
      <LinearGradient
        colors={[category.gradient[0], '#08080F']}
        locations={[0, 0.45]}
        style={StyleSheet.absoluteFillObject}
        pointerEvents="none"
      />

      {/* Header */}
      <View style={s.header}>
        <Pressable onPress={() => router.back()} hitSlop={14} style={s.iconBtn}>
          <ChevronLeft size={24} color="rgba(255,255,255,0.8)" />
        </Pressable>
        <Text style={s.headerTitle}>{category.name}</Text>
        <Pressable onPress={shuffle} hitSlop={14} style={s.iconBtn}>
          <Shuffle size={20} color="rgba(255,255,255,0.6)" />
        </Pressable>
      </View>

      {/* Swipeable affirmation cards */}
      <FlatList
        data={affirmations}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        decelerationRate="fast"
        viewabilityConfig={viewabilityConfig.current}
        onViewableItemsChanged={onViewableItemsChanged.current}
        renderItem={({ item, index }) => (
          <AffirmationSlide
            item={item}
            index={index}
            total={affirmations.length}
            category={category}
            isLiked={isLiked(item.id)}
            onToggle={toggle}
          />
        )}
      />

      {/* Dot progress indicator */}
      <View style={[s.dots, { paddingBottom: insets.bottom + 20 }]}>
        {Array.from({ length: DOT_COUNT }).map((_, i) => (
          <View
            key={i}
            style={[s.dot, i === currentIndex % DOT_COUNT && s.dotActive]}
          />
        ))}
      </View>
    </View>
  )
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: BG },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 16, paddingVertical: 10,
  },
  iconBtn: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { color: '#fff', fontSize: 18, fontWeight: '800' },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: 6, paddingTop: 8 },
  dot: { width: 6, height: 6, borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.2)' },
  dotActive: { backgroundColor: ACCENT, width: 20, borderRadius: 999 },
})

const slide = StyleSheet.create({
  wrap: { width: SW, paddingHorizontal: 20, justifyContent: 'center', flex: 1 },
  card: {
    borderRadius: 32, padding: 30,
    minHeight: SH * 0.56, justifyContent: 'space-between',
    shadowColor: '#000', shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.5, shadowRadius: 32, elevation: 20,
    overflow: 'hidden',
  },
  badge: {
    flexDirection: 'row', alignItems: 'center', gap: 6, alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 999,
    paddingHorizontal: 12, paddingVertical: 6,
  },
  badgeEmoji: { fontSize: 15 },
  badgeName: { color: 'rgba(255,255,255,0.85)', fontSize: 12, fontWeight: '700' },
  quoteWrap: { gap: 6 },
  quoteOpen: { color: 'rgba(255,255,255,0.2)', fontSize: 70, lineHeight: 58, fontWeight: '900' },
  quoteText: { color: '#fff', fontSize: 22, fontWeight: '700', lineHeight: 33, letterSpacing: -0.3 },
  quoteClose: { color: 'rgba(255,255,255,0.2)', fontSize: 70, lineHeight: 58, fontWeight: '900', textAlign: 'right' },
  counter: { color: 'rgba(255,255,255,0.35)', fontSize: 12, fontWeight: '600', textAlign: 'center' },
  actions: { flexDirection: 'row', gap: 10, justifyContent: 'center' },
  actionBtn: {
    width: 48, height: 48, borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center', justifyContent: 'center',
  },
  hint: { alignItems: 'center', marginTop: 14 },
  hintText: { color: 'rgba(255,255,255,0.3)', fontSize: 12 },
})
