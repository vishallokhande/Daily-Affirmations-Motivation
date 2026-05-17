import { useEffect } from 'react'
import { View, Pressable, StyleSheet, Dimensions } from 'react-native'
import { router } from 'expo-router'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withSpring,
    withTiming,
    withDelay,
    withRepeat,
    withSequence,
    Easing,
} from 'react-native-reanimated'
import { LinearGradient } from 'expo-linear-gradient'
import { Text } from '@/components/ui/Text'
import { ACCENT, ACCENT_DIM, ACCENT_BORDER, BG, BORDER } from '@/lib/theme'
import { APP_NAME, APP_TAGLINE } from '@/lib/constants'

const { width: SW, height: SH } = Dimensions.get('window')

// ─── Decorative floating affirmation previews ─────────────────────────────────
const PREVIEW_CARDS = [
    { text: 'I am worthy of all the love and joy life has to offer.', gradient: ['#1e1b4b', '#7c3aed'] as [string,string] },
    { text: 'I am grateful for the miracle of this beautiful new day.', gradient: ['#4a0520', '#db2777'] as [string,string] },
    { text: 'I am healthy, strong, and radiating vibrant energy.', gradient: ['#052e16', '#16a34a'] as [string,string] },
]

export default function LandingScreen() {
    const insets = useSafeAreaInsets()

    const titleY   = useSharedValue(40)
    const titleOp  = useSharedValue(0)
    const cardsY   = useSharedValue(60)
    const cardsOp  = useSharedValue(0)
    const subY     = useSharedValue(30)
    const subOp    = useSharedValue(0)
    const ctaOp    = useSharedValue(0)
    const orbOneY  = useSharedValue(0)
    const orbTwoY  = useSharedValue(0)
    const glowPulse = useSharedValue(0.6)

    useEffect(() => {
        titleY.value  = withSpring(0,  { damping: 18, stiffness: 100 })
        titleOp.value = withTiming(1,  { duration: 600 })
        cardsY.value  = withDelay(200, withSpring(0,  { damping: 16, stiffness: 90 }))
        cardsOp.value = withDelay(200, withTiming(1,  { duration: 600 }))
        subY.value    = withDelay(400, withSpring(0,  { damping: 18, stiffness: 100 }))
        subOp.value   = withDelay(400, withTiming(1,  { duration: 500 }))
        ctaOp.value   = withDelay(700, withTiming(1,  { duration: 500 }))

        orbOneY.value = withRepeat(
            withSequence(
                withTiming(-20, { duration: 4200, easing: Easing.inOut(Easing.sin) }),
                withTiming(0,   { duration: 4200, easing: Easing.inOut(Easing.sin) })
            ), -1, true
        )
        orbTwoY.value = withRepeat(
            withSequence(
                withTiming(18,  { duration: 3600, easing: Easing.inOut(Easing.sin) }),
                withTiming(0,   { duration: 3600, easing: Easing.inOut(Easing.sin) })
            ), -1, true
        )
        glowPulse.value = withRepeat(
            withSequence(
                withTiming(1,   { duration: 2000, easing: Easing.inOut(Easing.sin) }),
                withTiming(0.5, { duration: 2000, easing: Easing.inOut(Easing.sin) })
            ), -1, true
        )
    }, [])

    const titleStyle  = useAnimatedStyle(() => ({ transform: [{ translateY: titleY.value }], opacity: titleOp.value }))
    const cardsStyle  = useAnimatedStyle(() => ({ transform: [{ translateY: cardsY.value }], opacity: cardsOp.value }))
    const subStyle    = useAnimatedStyle(() => ({ transform: [{ translateY: subY.value }], opacity: subOp.value }))
    const ctaStyle    = useAnimatedStyle(() => ({ opacity: ctaOp.value }))
    const orbOneStyle = useAnimatedStyle(() => ({ transform: [{ translateY: orbOneY.value }] }))
    const orbTwoStyle = useAnimatedStyle(() => ({ transform: [{ translateY: orbTwoY.value }] }))
    const glowStyle   = useAnimatedStyle(() => ({ opacity: glowPulse.value }))

    return (
        <View style={[s.root, { paddingTop: insets.top }]}>
            {/* Background gradient */}
            <LinearGradient
                pointerEvents="none"
                colors={[BG, '#0D0A1E', '#110A20', BG]}
                locations={[0, 0.3, 0.65, 1]}
                style={StyleSheet.absoluteFillObject}
            />

            {/* Floating glow orbs */}
            <Animated.View pointerEvents="none" style={[s.orbOne, orbOneStyle]} />
            <Animated.View pointerEvents="none" style={[s.orbTwo, orbTwoStyle]} />
            <Animated.View pointerEvents="none" style={[s.glowCenter, glowStyle]} />

            {/* ── Logo bar ── */}
            <Animated.View style={[s.logoBar, titleStyle]}>
                <LinearGradient
                    colors={['#7c3aed', '#8B5CF6', '#A78BFA']}
                    start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
                    style={s.logoGem}
                >
                    <Text style={s.logoEmoji}>✦</Text>
                </LinearGradient>
                <Text style={s.logoName}>{APP_NAME}</Text>
                <View style={s.logoBadge}>
                    <Text style={s.logoBadgeText}>Daily Affirmations</Text>
                </View>
            </Animated.View>

            {/* ── Hero text ── */}
            <Animated.View style={[s.heroWrap, titleStyle]}>
                <Text style={s.heroTitle}>
                    {'Speak it.\nBelieve it.\n'}
                    <Text style={s.heroAccent}>Become it.</Text>
                </Text>
                <Text style={s.heroTagline}>{APP_TAGLINE}</Text>
            </Animated.View>

            {/* ── Preview cards stack ── */}
            <Animated.View style={[s.cardsStack, cardsStyle]}>
                {PREVIEW_CARDS.map((card, i) => (
                    <View key={i} style={[s.previewCard, {
                        top: i * 14,
                        zIndex: PREVIEW_CARDS.length - i,
                        transform: [
                            { rotate: `${(i - 1) * 3}deg` },
                            { scale: 1 - i * 0.04 },
                        ],
                    }]}>
                        <LinearGradient
                            colors={card.gradient}
                            start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
                            style={s.previewCardGrad}
                        >
                            <Text style={s.quoteMarks}>"</Text>
                            <Text style={s.previewCardText}>{card.text}</Text>
                        </LinearGradient>
                    </View>
                ))}
            </Animated.View>

            {/* ── Value props ── */}
            <Animated.View style={[s.pillsRow, subStyle]}>
                {['200+ Affirmations', 'Streak Tracker', 'Daily Reminder'].map((label) => (
                    <View key={label} style={s.pill}>
                        <Text style={s.pillText}>{label}</Text>
                    </View>
                ))}
            </Animated.View>

            {/* ── CTA ── */}
            <Animated.View style={[s.ctaWrap, ctaStyle, { paddingBottom: insets.bottom + 16 }]}>
                <Pressable
                    onPress={() => router.push('/(auth)/login')}
                    style={({ pressed }) => [s.ctaBtn, pressed && { opacity: 0.88, transform: [{ scale: 0.98 }] }]}
                >
                    <LinearGradient
                        colors={['#7c3aed', '#8B5CF6', '#a855f7']}
                        start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
                        style={s.ctaGrad}
                    >
                        <Text style={s.ctaBtnText}>Begin Your Journey  →</Text>
                    </LinearGradient>
                </Pressable>

                <Text style={s.legalText}>
                    Free to use · No account required ·{' '}
                    <Text onPress={() => router.push('/privacy')} style={s.legalLink}>Privacy</Text>
                </Text>
            </Animated.View>
        </View>
    )
}

const s = StyleSheet.create({
    root: { flex: 1, backgroundColor: BG },

    orbOne: {
        position: 'absolute', right: -SW * 0.3, top: SH * 0.08,
        width: SW * 0.8, height: SW * 0.8, borderRadius: 999,
        backgroundColor: 'rgba(139,92,246,0.12)',
    },
    orbTwo: {
        position: 'absolute', left: -SW * 0.35, bottom: SH * 0.15,
        width: SW * 0.7, height: SW * 0.7, borderRadius: 999,
        backgroundColor: 'rgba(168,85,247,0.08)',
    },
    glowCenter: {
        position: 'absolute', alignSelf: 'center', top: SH * 0.3,
        width: SW * 0.6, height: SW * 0.6, borderRadius: 999,
        backgroundColor: 'rgba(139,92,246,0.06)',
    },

    logoBar: {
        flexDirection: 'row', alignItems: 'center', gap: 10,
        paddingHorizontal: 24, paddingTop: 20, paddingBottom: 4,
    },
    logoGem: {
        width: 34, height: 34, borderRadius: 10,
        alignItems: 'center', justifyContent: 'center',
    },
    logoEmoji: { fontSize: 16, color: '#fff', fontWeight: '800' },
    logoName: { color: '#fff', fontSize: 18, fontWeight: '800', letterSpacing: -0.3 },
    logoBadge: {
        backgroundColor: ACCENT_DIM, borderWidth: 1, borderColor: ACCENT_BORDER,
        borderRadius: 999, paddingHorizontal: 10, paddingVertical: 3,
    },
    logoBadgeText: { color: ACCENT, fontSize: 10, fontWeight: '700', letterSpacing: 0.4 },

    heroWrap: { paddingHorizontal: 24, paddingTop: 20, gap: 10 },
    heroTitle: { color: '#fff', fontSize: 42, fontWeight: '800', letterSpacing: -1.2, lineHeight: 50 },
    heroAccent: { color: ACCENT },
    heroTagline: { color: 'rgba(255,255,255,0.45)', fontSize: 15, lineHeight: 22, maxWidth: 300 },

    cardsStack: {
        height: 180, marginHorizontal: 24, marginTop: 28,
        position: 'relative',
    },
    previewCard: {
        position: 'absolute', left: 0, right: 0,
        borderRadius: 20, overflow: 'hidden',
        shadowColor: '#8B5CF6', shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.4, shadowRadius: 20, elevation: 12,
    },
    previewCardGrad: {
        padding: 22, minHeight: 140, justifyContent: 'flex-end',
        borderRadius: 20,
    },
    quoteMarks: { color: 'rgba(255,255,255,0.3)', fontSize: 48, lineHeight: 40, fontWeight: '800' },
    previewCardText: { color: '#fff', fontSize: 15, fontWeight: '600', lineHeight: 22 },

    pillsRow: {
        flexDirection: 'row', gap: 8, paddingHorizontal: 24,
        marginTop: 24, flexWrap: 'wrap',
    },
    pill: {
        backgroundColor: 'rgba(255,255,255,0.06)', borderWidth: 1, borderColor: BORDER,
        borderRadius: 999, paddingHorizontal: 14, paddingVertical: 7,
    },
    pillText: { color: 'rgba(255,255,255,0.55)', fontSize: 12, fontWeight: '600' },

    ctaWrap: { flex: 1, justifyContent: 'flex-end', paddingHorizontal: 24, gap: 14 },
    ctaBtn: { borderRadius: 18, overflow: 'hidden' },
    ctaGrad: { height: 58, alignItems: 'center', justifyContent: 'center', borderRadius: 18 },
    ctaBtnText: { color: '#fff', fontSize: 17, fontWeight: '800', letterSpacing: 0.2 },
    legalText: { color: 'rgba(255,255,255,0.25)', textAlign: 'center', fontSize: 12 },
    legalLink: { color: 'rgba(255,255,255,0.4)', textDecorationLine: 'underline' },
})
