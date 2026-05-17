/**
 * Aura — Welcome / Sign-in screen.
 * Uses local AsyncStorage auth (no Supabase required).
 */
import { useState, useEffect } from 'react'
import { View, Pressable, StyleSheet, Dimensions, ActivityIndicator } from 'react-native'
import Animated, {
  useSharedValue, useAnimatedStyle, withSpring, withTiming, withRepeat, withSequence, Easing,
} from 'react-native-reanimated'
import { router } from 'expo-router'
import { Text } from '@/components/ui/Text'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { LinearGradient } from 'expo-linear-gradient'
import { ACCENT, ACCENT_DIM, ACCENT_BORDER, BG, BORDER } from '@/lib/theme'
import { APP_NAME } from '@/lib/constants'
import { localSignIn } from '@/lib/localAuth'
import { track } from '@/lib/analytics'

const { width: SW } = Dimensions.get('window')

const PERKS = [
  { emoji: '⚡', label: 'Build unshakeable confidence' },
  { emoji: '🌿', label: 'Nurture your body and mind' },
  { emoji: '💜', label: 'Attract love into your life' },
  { emoji: '🏆', label: 'Achieve your biggest dreams' },
]

export default function LoginScreen() {
  const insets = useSafeAreaInsets()
  const [loading, setLoading] = useState(false)

  const fadeY  = useSharedValue(30)
  const fadeOp = useSharedValue(0)
  const glowOp = useSharedValue(0.4)

  useEffect(() => {
    fadeY.value  = withSpring(0, { damping: 18, stiffness: 100 })
    fadeOp.value = withTiming(1, { duration: 500 })
    glowOp.value = withRepeat(
      withSequence(
        withTiming(1,   { duration: 2200, easing: Easing.inOut(Easing.sin) }),
        withTiming(0.3, { duration: 2200, easing: Easing.inOut(Easing.sin) })
      ), -1, true
    )
  }, [])

  const fadeStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: fadeY.value }],
    opacity: fadeOp.value,
  }))
  const glowStyle = useAnimatedStyle(() => ({ opacity: glowOp.value }))

  const handleBegin = async () => {
    setLoading(true)
    track('login_started')
    await localSignIn()
    setLoading(false)
  }

  return (
    <View style={[s.root, { paddingTop: insets.top }]}>
      <LinearGradient
        pointerEvents="none"
        colors={['#08080F', '#0D0A1E', '#110A20', '#08080F']}
        locations={[0, 0.3, 0.65, 1]}
        style={StyleSheet.absoluteFillObject}
      />
      <Animated.View pointerEvents="none" style={[s.glow, glowStyle]} />

      <Animated.View style={[s.inner, fadeStyle, { paddingBottom: insets.bottom + 24 }]}>
        {/* Logo */}
        <View style={s.logoRow}>
          <LinearGradient
            colors={['#7c3aed', '#8B5CF6', '#A78BFA']}
            start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
            style={s.logoGem}
          >
            <Text style={s.logoMark}>✦</Text>
          </LinearGradient>
          <Text style={s.logoName}>{APP_NAME}</Text>
        </View>

        {/* Hero heading */}
        <View style={s.heroBlock}>
          <Text style={s.heroTitle}>Your journey{'\n'}starts today.</Text>
          <Text style={s.heroSub}>
            Daily affirmations, beautifully crafted{'\n'}to transform your mindset.
          </Text>
        </View>

        {/* Perks */}
        <View style={s.perksList}>
          {PERKS.map((p) => (
            <View key={p.label} style={s.perkRow}>
              <View style={s.perkIconWrap}>
                <Text style={s.perkEmoji}>{p.emoji}</Text>
              </View>
              <Text style={s.perkLabel}>{p.label}</Text>
            </View>
          ))}
        </View>

        {/* CTA */}
        <View style={s.ctaBlock}>
          <Pressable
            onPress={handleBegin}
            disabled={loading}
            style={({ pressed }) => [s.ctaBtn, pressed && { opacity: 0.88, transform: [{ scale: 0.98 }] }]}
          >
            <LinearGradient
              colors={['#7c3aed', '#8B5CF6', '#a855f7']}
              start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
              style={s.ctaGrad}
            >
              {loading
                ? <ActivityIndicator color="#fff" />
                : <Text style={s.ctaText}>Begin Your Journey  →</Text>
              }
            </LinearGradient>
          </Pressable>

          <Text style={s.legalText}>
            Free to use · No account needed ·{' '}
            <Text onPress={() => router.push('/privacy')} style={s.legalLink}>Privacy</Text>
          </Text>
        </View>
      </Animated.View>
    </View>
  )
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#08080F' },
  glow: {
    position: 'absolute', alignSelf: 'center', top: '20%',
    width: SW * 0.7, height: SW * 0.7, borderRadius: 999,
    backgroundColor: 'rgba(139,92,246,0.1)',
  },
  inner: { flex: 1, paddingHorizontal: 28, justifyContent: 'space-between', paddingTop: 24 },

  logoRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  logoGem: {
    width: 36, height: 36, borderRadius: 11,
    alignItems: 'center', justifyContent: 'center',
  },
  logoMark: { fontSize: 17, color: '#fff', fontWeight: '800' },
  logoName: { color: '#fff', fontSize: 20, fontWeight: '800', letterSpacing: -0.4 },

  heroBlock: { gap: 14, marginTop: 16 },
  heroTitle: { color: '#fff', fontSize: 40, fontWeight: '800', letterSpacing: -1.2, lineHeight: 48 },
  heroSub: { color: 'rgba(255,255,255,0.42)', fontSize: 16, lineHeight: 24 },

  perksList: { gap: 14 },
  perkRow: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  perkIconWrap: {
    width: 40, height: 40, borderRadius: 12,
    backgroundColor: ACCENT_DIM, borderWidth: 1, borderColor: ACCENT_BORDER,
    alignItems: 'center', justifyContent: 'center',
  },
  perkEmoji: { fontSize: 18 },
  perkLabel: { color: 'rgba(255,255,255,0.7)', fontSize: 15, fontWeight: '600' },

  ctaBlock: { gap: 16 },
  ctaBtn: { borderRadius: 18, overflow: 'hidden' },
  ctaGrad: { height: 58, alignItems: 'center', justifyContent: 'center' },
  ctaText: { color: '#fff', fontSize: 17, fontWeight: '800', letterSpacing: 0.2 },
  legalText: { color: 'rgba(255,255,255,0.25)', textAlign: 'center', fontSize: 12 },
  legalLink: { color: 'rgba(255,255,255,0.4)', textDecorationLine: 'underline' },
})
