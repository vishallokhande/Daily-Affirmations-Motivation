/**
 * Aura — Favorites screen
 */
import { View, ScrollView, Pressable, StyleSheet } from 'react-native'
import Animated, { FadeIn, FadeInDown, FadeOut, Layout } from 'react-native-reanimated'
import { LinearGradient } from 'expo-linear-gradient'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { router } from 'expo-router'
import { Heart, Trash2, Sparkles } from 'lucide-react-native'
import { Text } from '@/components/ui/Text'
import { BG, BORDER, SURFACE, TAB_HEIGHT } from '@/lib/theme'
import { CATEGORIES } from '@/lib/affirmations'
import { useFavorites } from '@/hooks/useAffirmations'

export default function FavoritesScreen() {
  const insets = useSafeAreaInsets()
  const { favoriteAffirmations, toggle, loading } = useFavorites()

  if (loading) return <View style={s.root} />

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
        <View style={s.header}>
          <Text style={s.title}>Favorites</Text>
          <Text style={s.sub}>{favoriteAffirmations.length} saved affirmation{favoriteAffirmations.length !== 1 ? 's' : ''}</Text>
        </View>

        {favoriteAffirmations.length === 0 ? (
          <Animated.View entering={FadeIn.duration(400)} style={s.emptyState}>
            <LinearGradient
              colors={['#1e1b4b', '#7c3aed']}
              style={s.emptyIcon}
            >
              <Heart size={32} color="rgba(255,255,255,0.7)" strokeWidth={1.5} />
            </LinearGradient>
            <Text style={s.emptyTitle}>No favorites yet</Text>
            <Text style={s.emptySub}>
              Tap the heart on any affirmation to save it here for quick access.
            </Text>
            <Pressable
              onPress={() => router.push('/(tabs)/explore')}
              style={({ pressed }) => [s.emptyBtn, pressed && { opacity: 0.8 }]}
            >
              <LinearGradient
                colors={['#7c3aed', '#a855f7']}
                start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
                style={s.emptyBtnGrad}
              >
                <Sparkles size={15} color="#fff" />
                <Text style={s.emptyBtnText}>Explore Affirmations</Text>
              </LinearGradient>
            </Pressable>
          </Animated.View>
        ) : (
          <View style={s.list}>
            {favoriteAffirmations.map((aff, i) => {
              const cat = CATEGORIES.find((c) => c.id === aff.categoryId)
              return (
                <Animated.View
                  key={aff.id}
                  entering={FadeInDown.delay(i * 50).duration(300)}
                  exiting={FadeOut.duration(200)}
                  layout={Layout.springify()}
                  style={s.card}
                >
                  <LinearGradient
                    colors={[cat?.gradient[0] ?? '#1e1b4b', cat?.gradient[1] ?? '#7c3aed']}
                    start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
                    style={s.cardAccent}
                  />
                  <View style={s.cardBody}>
                    <View style={s.cardTop}>
                      <View style={s.catBadge}>
                        <Text style={s.catEmoji}>{cat?.emoji}</Text>
                        <Text style={s.catName}>{cat?.name}</Text>
                      </View>
                      <Pressable
                        onPress={() => toggle(aff.id)}
                        hitSlop={10}
                        style={({ pressed }) => [pressed && { opacity: 0.6 }]}
                      >
                        <Trash2 size={16} color="rgba(255,255,255,0.3)" />
                      </Pressable>
                    </View>
                    <Text style={s.affText}>{aff.text}</Text>
                  </View>
                </Animated.View>
              )
            })}
          </View>
        )}
      </ScrollView>
    </View>
  )
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: BG },
  scroll: { paddingHorizontal: 20, paddingTop: 8, flexGrow: 1 },

  header: { marginBottom: 20 },
  title: { color: '#fff', fontSize: 28, fontWeight: '800', letterSpacing: -0.6 },
  sub: { color: 'rgba(255,255,255,0.4)', fontSize: 14, marginTop: 4 },

  emptyState: {
    flex: 1, alignItems: 'center', justifyContent: 'center',
    paddingTop: 80, gap: 16,
  },
  emptyIcon: {
    width: 80, height: 80, borderRadius: 24,
    alignItems: 'center', justifyContent: 'center',
  },
  emptyTitle: { color: '#fff', fontSize: 22, fontWeight: '800' },
  emptySub: { color: 'rgba(255,255,255,0.4)', fontSize: 14, textAlign: 'center', lineHeight: 21, maxWidth: 280 },
  emptyBtn: { borderRadius: 14, overflow: 'hidden', marginTop: 8 },
  emptyBtnGrad: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 22, paddingVertical: 14 },
  emptyBtnText: { color: '#fff', fontSize: 14, fontWeight: '700' },

  list: { gap: 12 },
  card: {
    backgroundColor: SURFACE, borderWidth: 1, borderColor: BORDER,
    borderRadius: 18, overflow: 'hidden',
    flexDirection: 'row',
  },
  cardAccent: { width: 4 },
  cardBody: { flex: 1, padding: 16, gap: 10 },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  catBadge: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  catEmoji: { fontSize: 14 },
  catName: { color: 'rgba(255,255,255,0.45)', fontSize: 12, fontWeight: '600' },
  affText: { color: 'rgba(255,255,255,0.82)', fontSize: 14, lineHeight: 21 },
})
