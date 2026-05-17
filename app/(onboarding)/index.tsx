/**
 * Aura — Onboarding screen.
 * Multi-step: name collection -> goal selection -> reminder time -> done.
 */
import { useState, useEffect } from 'react'
import {
  View, Pressable, StyleSheet, Dimensions, TextInput as RNTextInput,
  ScrollView, KeyboardAvoidingView, Platform,
} from 'react-native'
import Animated, {
  useSharedValue, useAnimatedStyle, withSpring, withTiming, Easing,
  FadeIn, FadeOut, SlideInRight, SlideOutLeft,
} from 'react-native-reanimated'
import { LinearGradient } from 'expo-linear-gradient'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Text } from '@/components/ui/Text'
import { ACCENT, ACCENT_DIM, ACCENT_BORDER, BG, BORDER } from '@/lib/theme'
import { USER_GOALS } from '@/lib/affirmations'
import { completeOnboarding } from '@/lib/localAuth'

const { width: SW } = Dimensions.get('window')
const REMINDER_HOURS = [6, 7, 8, 9, 10, 12, 18, 20, 21]

function formatHour(h: number) {
  const ampm = h >= 12 ? 'PM' : 'AM'
  const display = h > 12 ? h - 12 : h === 0 ? 12 : h
  return `${display}:00 ${ampm}`
}

export default function OnboardingScreen() {
  const insets = useSafeAreaInsets()
  const [step, setStep] = useState(0)
  const [name, setName] = useState('')
  const [selectedGoals, setSelectedGoals] = useState<string[]>([])
  const [reminderHour, setReminderHour] = useState(8)
  const [saving, setSaving] = useState(false)

  const progressW = useSharedValue(0)

  useEffect(() => {
    progressW.value = withTiming((step + 1) / 3, { duration: 400, easing: Easing.out(Easing.cubic) })
  }, [step])

  const progressStyle = useAnimatedStyle(() => ({
    width: `${progressW.value * 100}%`,
  }))

  const toggleGoal = (id: string) => {
    setSelectedGoals((prev) =>
      prev.includes(id) ? prev.filter((g) => g !== id) : [...prev, id]
    )
  }

  const handleFinish = async () => {
    setSaving(true)
    await completeOnboarding({
      displayName: name.trim() || undefined,
      goals: selectedGoals,
      reminderHour,
    })
    setSaving(false)
  }

  const canNext = step === 0 ? true : step === 1 ? selectedGoals.length > 0 : true

  return (
    <View style={[s.root, { paddingTop: insets.top }]}>
      <LinearGradient
        colors={['#08080F', '#0D0A1E', '#08080F']}
        style={StyleSheet.absoluteFillObject}
        pointerEvents="none"
      />

      {/* Progress bar */}
      <View style={s.progressTrack}>
        <Animated.View style={[s.progressFill, progressStyle]} />
      </View>

      {/* Step label */}
      <View style={s.stepLabelRow}>
        <Text style={s.stepLabel}>Step {step + 1} of 3</Text>
        {step < 2 && (
          <Pressable onPress={() => step < 2 ? setStep(step + 1) : handleFinish()} hitSlop={12}>
            <Text style={s.skipText}>Skip</Text>
          </Pressable>
        )}
      </View>

      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <ScrollView
          contentContainerStyle={[s.scrollContent, { paddingBottom: insets.bottom + 100 }]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* ── Step 0: Name ── */}
          {step === 0 && (
            <Animated.View entering={SlideInRight.duration(280)} exiting={SlideOutLeft.duration(200)} key="step0">
              <View style={s.gemRow}>
                <LinearGradient colors={['#7c3aed', '#8B5CF6']} style={s.gem}>
                  <Text style={s.gemEmoji}>✦</Text>
                </LinearGradient>
              </View>
              <Text style={s.stepTitle}>What should we call you?</Text>
              <Text style={s.stepSub}>Personalize your Aura experience.</Text>
              <View style={s.inputWrap}>
                <RNTextInput
                  value={name}
                  onChangeText={setName}
                  placeholder="Your name (optional)"
                  placeholderTextColor="rgba(255,255,255,0.22)"
                  style={s.input}
                  autoFocus
                  returnKeyType="done"
                  maxLength={30}
                />
              </View>
            </Animated.View>
          )}

          {/* ── Step 1: Goals ── */}
          {step === 1 && (
            <Animated.View entering={SlideInRight.duration(280)} exiting={SlideOutLeft.duration(200)} key="step1">
              <Text style={s.stepTitle}>What do you want to work on?</Text>
              <Text style={s.stepSub}>Pick as many as you like. We'll tailor your affirmations.</Text>
              <View style={s.goalsGrid}>
                {USER_GOALS.map((goal) => {
                  const active = selectedGoals.includes(goal.id)
                  return (
                    <Pressable
                      key={goal.id}
                      onPress={() => toggleGoal(goal.id)}
                      style={[s.goalCard, active && s.goalCardActive]}
                    >
                      <Text style={s.goalEmoji}>{goal.emoji}</Text>
                      <Text style={[s.goalLabel, active && s.goalLabelActive]}>{goal.label}</Text>
                      <Text style={s.goalDesc}>{goal.description}</Text>
                      {active && (
                        <Animated.View entering={FadeIn.duration(150)} style={s.goalCheck}>
                          <Text style={s.goalCheckText}>✓</Text>
                        </Animated.View>
                      )}
                    </Pressable>
                  )
                })}
              </View>
            </Animated.View>
          )}

          {/* ── Step 2: Reminder ── */}
          {step === 2 && (
            <Animated.View entering={SlideInRight.duration(280)} exiting={SlideOutLeft.duration(200)} key="step2">
              <View style={s.gemRow}>
                <LinearGradient colors={['#d97706', '#F59E0B']} style={s.gem}>
                  <Text style={s.gemEmoji}>🌅</Text>
                </LinearGradient>
              </View>
              <Text style={s.stepTitle}>When should we remind you?</Text>
              <Text style={s.stepSub}>A daily nudge keeps you consistent.</Text>
              <View style={s.reminderGrid}>
                {REMINDER_HOURS.map((h) => (
                  <Pressable
                    key={h}
                    onPress={() => setReminderHour(h)}
                    style={[s.reminderChip, reminderHour === h && s.reminderChipActive]}
                  >
                    <Text style={[s.reminderText, reminderHour === h && s.reminderTextActive]}>
                      {formatHour(h)}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </Animated.View>
          )}
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Bottom CTA */}
      <View style={[s.bottomCta, { paddingBottom: insets.bottom + 16 }]}>
        <Pressable
          onPress={() => {
            if (step < 2) { setStep(step + 1) } else { handleFinish() }
          }}
          disabled={!canNext || saving}
          style={({ pressed }) => [
            s.nextBtn,
            (!canNext || saving) && { opacity: 0.45 },
            pressed && { transform: [{ scale: 0.98 }] },
          ]}
        >
          <LinearGradient
            colors={['#7c3aed', '#8B5CF6', '#a855f7']}
            start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
            style={s.nextGrad}
          >
            <Text style={s.nextText}>
              {step < 2 ? 'Continue  →' : saving ? 'Setting up…' : 'Start My Journey  ✦'}
            </Text>
          </LinearGradient>
        </Pressable>
      </View>
    </View>
  )
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: BG },

  progressTrack: {
    height: 3, backgroundColor: 'rgba(255,255,255,0.08)', marginHorizontal: 24, borderRadius: 99,
  },
  progressFill: {
    height: '100%', borderRadius: 99,
    backgroundColor: ACCENT,
  },

  stepLabelRow: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 24, paddingVertical: 12,
  },
  stepLabel: { color: 'rgba(255,255,255,0.35)', fontSize: 12, fontWeight: '600' },
  skipText: { color: 'rgba(255,255,255,0.35)', fontSize: 13 },

  scrollContent: { paddingHorizontal: 24, paddingTop: 12, flexGrow: 1 },

  gemRow: { marginBottom: 20 },
  gem: { width: 52, height: 52, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  gemEmoji: { fontSize: 24 },

  stepTitle: { color: '#fff', fontSize: 28, fontWeight: '800', letterSpacing: -0.6, lineHeight: 34, marginBottom: 8 },
  stepSub: { color: 'rgba(255,255,255,0.42)', fontSize: 15, lineHeight: 22, marginBottom: 28 },

  inputWrap: { marginTop: 8 },
  input: {
    height: 54, backgroundColor: 'rgba(255,255,255,0.06)',
    borderWidth: 1, borderColor: BORDER, borderRadius: 16,
    paddingHorizontal: 18, color: '#fff', fontSize: 17,
  },

  goalsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  goalCard: {
    width: (SW - 60) / 2,
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: 1, borderColor: BORDER, borderRadius: 18,
    padding: 16, gap: 4,
  },
  goalCardActive: {
    backgroundColor: ACCENT_DIM, borderColor: ACCENT_BORDER,
  },
  goalEmoji: { fontSize: 24, marginBottom: 4 },
  goalLabel: { color: 'rgba(255,255,255,0.75)', fontSize: 13, fontWeight: '700' },
  goalLabelActive: { color: '#fff' },
  goalDesc: { color: 'rgba(255,255,255,0.35)', fontSize: 11, lineHeight: 15 },
  goalCheck: {
    position: 'absolute', top: 10, right: 10,
    width: 20, height: 20, borderRadius: 999,
    backgroundColor: ACCENT, alignItems: 'center', justifyContent: 'center',
  },
  goalCheckText: { color: '#fff', fontSize: 11, fontWeight: '800' },

  reminderGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  reminderChip: {
    paddingHorizontal: 16, paddingVertical: 12,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderWidth: 1, borderColor: BORDER, borderRadius: 14,
  },
  reminderChipActive: {
    backgroundColor: ACCENT_DIM, borderColor: ACCENT_BORDER,
  },
  reminderText: { color: 'rgba(255,255,255,0.5)', fontSize: 14, fontWeight: '600' },
  reminderTextActive: { color: ACCENT },

  bottomCta: {
    paddingHorizontal: 24, paddingTop: 12,
    backgroundColor: 'rgba(8,8,15,0.95)',
    borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.06)',
  },
  nextBtn: { borderRadius: 18, overflow: 'hidden' },
  nextGrad: { height: 58, alignItems: 'center', justifyContent: 'center' },
  nextText: { color: '#fff', fontSize: 16, fontWeight: '800', letterSpacing: 0.1 },
})
