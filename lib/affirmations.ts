/**
 * Aura — Daily Affirmations
 * Complete affirmations database with categories, quotes, and helpers.
 */

import { CATEGORY_GRADIENTS } from './theme'

// ─── Types ────────────────────────────────────────────────────────────────────

export type CategoryId =
  | 'confidence' | 'gratitude' | 'health' | 'love'
  | 'success' | 'peace' | 'joy' | 'growth' | 'morning' | 'strength'

export type AffirmationCategory = {
  id: CategoryId
  name: string
  emoji: string
  tagline: string
  gradient: [string, string, string]
  isPremium: boolean
}

export type Affirmation = {
  id: string
  categoryId: CategoryId
  text: string
}

export type UserGoal = {
  id: CategoryId
  label: string
  emoji: string
  description: string
}

// ─── Categories ───────────────────────────────────────────────────────────────

export const CATEGORIES: AffirmationCategory[] = [
  {
    id: 'confidence',
    name: 'Confidence',
    emoji: '⚡',
    tagline: 'Believe in your power',
    gradient: CATEGORY_GRADIENTS.confidence,
    isPremium: false,
  },
  {
    id: 'gratitude',
    name: 'Gratitude',
    emoji: '✨',
    tagline: 'Celebrate all you have',
    gradient: CATEGORY_GRADIENTS.gratitude,
    isPremium: false,
  },
  {
    id: 'health',
    name: 'Health',
    emoji: '🌿',
    tagline: 'Honor your body & mind',
    gradient: CATEGORY_GRADIENTS.health,
    isPremium: false,
  },
  {
    id: 'love',
    name: 'Love',
    emoji: '💜',
    tagline: 'Open your heart fully',
    gradient: CATEGORY_GRADIENTS.love,
    isPremium: false,
  },
  {
    id: 'success',
    name: 'Success',
    emoji: '🏆',
    tagline: 'Achieve your dreams',
    gradient: CATEGORY_GRADIENTS.success,
    isPremium: false,
  },
  {
    id: 'peace',
    name: 'Peace',
    emoji: '🌊',
    tagline: 'Find your inner calm',
    gradient: CATEGORY_GRADIENTS.peace,
    isPremium: false,
  },
  {
    id: 'joy',
    name: 'Joy',
    emoji: '🌟',
    tagline: 'Choose happiness today',
    gradient: CATEGORY_GRADIENTS.joy,
    isPremium: true,
  },
  {
    id: 'growth',
    name: 'Growth',
    emoji: '🌱',
    tagline: 'Evolve every single day',
    gradient: CATEGORY_GRADIENTS.growth,
    isPremium: true,
  },
  {
    id: 'morning',
    name: 'Morning',
    emoji: '🌅',
    tagline: 'Start each day with light',
    gradient: CATEGORY_GRADIENTS.morning,
    isPremium: true,
  },
  {
    id: 'strength',
    name: 'Strength',
    emoji: '🔥',
    tagline: 'You are unstoppable',
    gradient: CATEGORY_GRADIENTS.strength,
    isPremium: true,
  },
]

// ─── Goals for onboarding ─────────────────────────────────────────────────────

export const USER_GOALS: UserGoal[] = [
  { id: 'confidence', label: 'Build Confidence',    emoji: '⚡', description: 'Believe in yourself' },
  { id: 'gratitude',  label: 'Practice Gratitude',  emoji: '✨', description: 'Appreciate every moment' },
  { id: 'health',     label: 'Improve Health',       emoji: '🌿', description: 'Nurture body & mind' },
  { id: 'love',       label: 'Attract Love',         emoji: '💜', description: 'Open your heart' },
  { id: 'success',    label: 'Achieve Success',      emoji: '🏆', description: 'Reach your goals' },
  { id: 'peace',      label: 'Find Peace',           emoji: '🌊', description: 'Calm your thoughts' },
]

// ─── Affirmations database ────────────────────────────────────────────────────

export const AFFIRMATIONS: Affirmation[] = [
  // ── Confidence (20) ──
  { id: 'c01', categoryId: 'confidence', text: 'I am worthy of all the good things life has to offer.' },
  { id: 'c02', categoryId: 'confidence', text: 'I believe in my abilities and trust my instincts completely.' },
  { id: 'c03', categoryId: 'confidence', text: 'I am confident and capable in everything I set my mind to.' },
  { id: 'c04', categoryId: 'confidence', text: 'My potential is limitless and my future is brilliantly bright.' },
  { id: 'c05', categoryId: 'confidence', text: 'I speak my truth with clarity, grace, and unwavering confidence.' },
  { id: 'c06', categoryId: 'confidence', text: 'I am deserving of success and I celebrate every achievement.' },
  { id: 'c07', categoryId: 'confidence', text: 'Every challenge I face makes me stronger and wiser than before.' },
  { id: 'c08', categoryId: 'confidence', text: 'I radiate confidence and others are inspired by who I am.' },
  { id: 'c09', categoryId: 'confidence', text: 'I am enough, exactly as I am, right here, right now.' },
  { id: 'c10', categoryId: 'confidence', text: 'I trust myself completely to make the right decisions.' },
  { id: 'c11', categoryId: 'confidence', text: 'My voice matters and I am never afraid to use it powerfully.' },
  { id: 'c12', categoryId: 'confidence', text: 'I face every fear with incredible courage and determination.' },
  { id: 'c13', categoryId: 'confidence', text: 'I am a powerful creator of my own beautiful reality.' },
  { id: 'c14', categoryId: 'confidence', text: 'My confidence grows exponentially with every bold step I take.' },
  { id: 'c15', categoryId: 'confidence', text: 'I stand tall, knowing exactly who I am and what I believe.' },
  { id: 'c16', categoryId: 'confidence', text: 'I am bold, brave, brilliant, and absolutely unstoppable.' },
  { id: 'c17', categoryId: 'confidence', text: 'Success flows to me naturally and abundantly in all I do.' },
  { id: 'c18', categoryId: 'confidence', text: 'I am immensely proud of how far I have already come.' },
  { id: 'c19', categoryId: 'confidence', text: 'I attract incredible opportunities effortlessly and joyfully.' },
  { id: 'c20', categoryId: 'confidence', text: 'I am the master of my thoughts and the architect of my destiny.' },

  // ── Gratitude (20) ──
  { id: 'g01', categoryId: 'gratitude', text: 'I am grateful for this beautiful new day and all it brings me.' },
  { id: 'g02', categoryId: 'gratitude', text: 'My heart overflows with deep appreciation for life\'s precious gifts.' },
  { id: 'g03', categoryId: 'gratitude', text: 'I find profound joy and wonder in the smallest, simplest things.' },
  { id: 'g04', categoryId: 'gratitude', text: 'I am truly thankful for the people who love and support me.' },
  { id: 'g05', categoryId: 'gratitude', text: 'Every single experience in my life teaches me something of great value.' },
  { id: 'g06', categoryId: 'gratitude', text: 'I appreciate my incredible body and everything it does for me.' },
  { id: 'g07', categoryId: 'gratitude', text: 'I am blessed beyond measure in more ways than I can even count.' },
  { id: 'g08', categoryId: 'gratitude', text: 'Gratitude opens my heart wide to receive even more abundance.' },
  { id: 'g09', categoryId: 'gratitude', text: 'I give thanks for every challenge that beautifully helped me grow.' },
  { id: 'g10', categoryId: 'gratitude', text: 'My life is overflowing with extraordinary beauty and deep meaning.' },
  { id: 'g11', categoryId: 'gratitude', text: 'I appreciate this present moment and everything it lovingly contains.' },
  { id: 'g12', categoryId: 'gratitude', text: 'I am profoundly grateful for my health, my strength, and my vitality.' },
  { id: 'g13', categoryId: 'gratitude', text: 'The entire universe conspires generously to bring me wonderful things.' },
  { id: 'g14', categoryId: 'gratitude', text: 'I notice and joyfully celebrate the miracles woven into everyday life.' },
  { id: 'g15', categoryId: 'gratitude', text: 'My deep gratitude magnifies every single good thing in my life.' },
  { id: 'g16', categoryId: 'gratitude', text: 'I am beautifully surrounded by so very much to be grateful for.' },
  { id: 'g17', categoryId: 'gratitude', text: 'I give heartfelt thanks for the miraculous gift of each new beginning.' },
  { id: 'g18', categoryId: 'gratitude', text: 'Gratitude is my greatest superpower and I wield it with love.' },
  { id: 'g19', categoryId: 'gratitude', text: 'I am deeply, wholeheartedly appreciative of all I have achieved.' },
  { id: 'g20', categoryId: 'gratitude', text: 'With a grateful heart, abundance of every kind flows freely into my life.' },

  // ── Health (20) ──
  { id: 'h01', categoryId: 'health', text: 'I am healthy, strong, and radiating with vibrant energy today.' },
  { id: 'h02', categoryId: 'health', text: 'My body is a sacred temple and I treat it with deep love.' },
  { id: 'h03', categoryId: 'health', text: 'I lovingly nourish my body with everything it needs to fully thrive.' },
  { id: 'h04', categoryId: 'health', text: 'Every single cell in my body radiates perfect health and vitality.' },
  { id: 'h05', categoryId: 'health', text: 'I make mindful choices that honor my physical and mental well-being.' },
  { id: 'h06', categoryId: 'health', text: 'My body heals and beautifully restores itself naturally and completely.' },
  { id: 'h07', categoryId: 'health', text: 'I am endlessly grateful for my remarkable, resilient, capable body.' },
  { id: 'h08', categoryId: 'health', text: 'I move my body with pure joy and deep appreciation for its strength.' },
  { id: 'h09', categoryId: 'health', text: 'Healthy and nourishing habits come to me naturally and effortlessly.' },
  { id: 'h10', categoryId: 'health', text: 'I am energized, deeply refreshed, and fully ready for every new day.' },
  { id: 'h11', categoryId: 'health', text: 'My mind is crystal clear, powerfully focused, and beautifully sharp.' },
  { id: 'h12', categoryId: 'health', text: 'I release all stress with ease and warmly welcome peace into my body.' },
  { id: 'h13', categoryId: 'health', text: 'Restful sleep completely restores me and I wake refreshed and renewed.' },
  { id: 'h14', categoryId: 'health', text: 'I fuel my wonderful body with wholesome, life-giving, nourishing foods.' },
  { id: 'h15', categoryId: 'health', text: 'My mental health matters deeply and I invest in it with care every day.' },
  { id: 'h16', categoryId: 'health', text: 'I listen attentively to my body\'s profound wisdom and honor its needs.' },
  { id: 'h17', categoryId: 'health', text: 'I am becoming healthier, stronger, and more vibrant with every single day.' },
  { id: 'h18', categoryId: 'health', text: 'My immune system is powerfully strong and perfectly protects my whole body.' },
  { id: 'h19', categoryId: 'health', text: 'I radiate total wellness in every single thing I think, say, and do.' },
  { id: 'h20', categoryId: 'health', text: 'Boundless health and sparkling vitality flow through me in pure abundance.' },

  // ── Love (20) ──
  { id: 'l01', categoryId: 'love', text: 'I give and receive love freely, openly, and without any reservation.' },
  { id: 'l02', categoryId: 'love', text: 'I am completely deserving of the deepest, most unconditional love.' },
  { id: 'l03', categoryId: 'love', text: 'Love flows through me like a beautiful, endless river of pure light.' },
  { id: 'l04', categoryId: 'love', text: 'I effortlessly attract loving, warm, and deeply supportive relationships.' },
  { id: 'l05', categoryId: 'love', text: 'My heart is wide open and beautifully ready to give and receive love.' },
  { id: 'l06', categoryId: 'love', text: 'I love myself completely and unconditionally, just as I perfectly am.' },
  { id: 'l07', categoryId: 'love', text: 'I am beautifully surrounded by warmth, genuine kindness, and pure love.' },
  { id: 'l08', categoryId: 'love', text: 'All my relationships are built on deep trust and meaningful connection.' },
  { id: 'l09', categoryId: 'love', text: 'I communicate always with love, compassion, and heartfelt understanding.' },
  { id: 'l10', categoryId: 'love', text: 'I radiate love and that same love is magnetically drawn back to me.' },
  { id: 'l11', categoryId: 'love', text: 'I forgive myself and others with grace, and I always choose love.' },
  { id: 'l12', categoryId: 'love', text: 'Love is my deepest, most natural state of being and greatest strength.' },
  { id: 'l13', categoryId: 'love', text: 'I am completely worthy of all the love my heart has ever desired.' },
  { id: 'l14', categoryId: 'love', text: 'I nurture every relationship in my life with genuine care and intention.' },
  { id: 'l15', categoryId: 'love', text: 'I am magnetic and effortlessly attract beautiful, soulful connections.' },
  { id: 'l16', categoryId: 'love', text: 'Love multiplies endlessly and beautifully each time I give it away.' },
  { id: 'l17', categoryId: 'love', text: 'I am truly cherished, deeply valued, and profoundly loved each day.' },
  { id: 'l18', categoryId: 'love', text: 'My heart heals, expands, and grows more open with each passing day.' },
  { id: 'l19', categoryId: 'love', text: 'I consciously choose love over fear in every single life situation.' },
  { id: 'l20', categoryId: 'love', text: 'I am a brilliant, steady beacon of love and pure light in the world.' },

  // ── Success (20) ──
  { id: 's01', categoryId: 'success', text: 'I am intentionally creating the extraordinary life of my deepest dreams.' },
  { id: 's02', categoryId: 'success', text: 'Success is not a distant destination — it is fundamentally who I am.' },
  { id: 's03', categoryId: 'success', text: 'I accomplish every single one of my goals with unwavering determination.' },
  { id: 's04', categoryId: 'success', text: 'Every action I take moves me powerfully closer to my greatest vision.' },
  { id: 's05', categoryId: 'success', text: 'I am a powerful magnet for incredible and abundant opportunities.' },
  { id: 's06', categoryId: 'success', text: 'My work has immense value and my every effort is richly rewarded.' },
  { id: 's07', categoryId: 'success', text: 'I break through every limitation and consistently exceed my expectations.' },
  { id: 's08', categoryId: 'success', text: 'Money, abundance, and prosperity flow to me easily and effortlessly.' },
  { id: 's09', categoryId: 'success', text: 'I am brilliantly resourceful and endlessly creative in achieving my goals.' },
  { id: 's10', categoryId: 'success', text: 'I powerfully turn my deepest vision into beautiful reality through action.' },
  { id: 's11', categoryId: 'success', text: 'My success generously inspires and uplifts everyone around me beautifully.' },
  { id: 's12', categoryId: 'success', text: 'I am exactly where I need to be on my perfectly unfolding journey.' },
  { id: 's13', categoryId: 'success', text: 'Magnificent doors open wide for me effortlessly wherever I go in life.' },
  { id: 's14', categoryId: 'success', text: 'I fully deserve extraordinary abundance in every single area of my life.' },
  { id: 's15', categoryId: 'success', text: 'I make bold, inspired decisions that align perfectly with my life purpose.' },
  { id: 's16', categoryId: 'success', text: 'Every single setback becomes a powerful setup for an even greater comeback.' },
  { id: 's17', categoryId: 'success', text: 'I already have everything I need to succeed brilliantly starting right now.' },
  { id: 's18', categoryId: 'success', text: 'My future is immeasurably bright and filled with infinite beautiful possibility.' },
  { id: 's19', categoryId: 'success', text: 'I am powerfully disciplined, passionately driven, and deeply motivated daily.' },
  { id: 's20', categoryId: 'success', text: 'Success flows naturally and abundantly when I align with my true purpose.' },

  // ── Peace (20) ──
  { id: 'p01', categoryId: 'peace', text: 'I am completely calm, perfectly centered, and deeply at peace right now.' },
  { id: 'p02', categoryId: 'peace', text: 'I peacefully release what I cannot control and trust the beautiful process.' },
  { id: 'p03', categoryId: 'peace', text: 'Peace is my most natural state, always beautifully available within me.' },
  { id: 'p04', categoryId: 'peace', text: 'I breathe deeply, slowly, and I lovingly let go of every tension.' },
  { id: 'p05', categoryId: 'peace', text: 'My mind is beautifully quiet, and my heart rests in profound stillness.' },
  { id: 'p06', categoryId: 'peace', text: 'I am completely free from worry and perfectly at ease in this moment.' },
  { id: 'p07', categoryId: 'peace', text: 'I trust with complete certainty that everything is unfolding perfectly for me.' },
  { id: 'p08', categoryId: 'peace', text: 'I consciously choose peace over chaos in absolutely every single situation.' },
  { id: 'p09', categoryId: 'peace', text: 'Beautiful stillness restores, replenishes, and nourishes my entire spirit.' },
  { id: 'p10', categoryId: 'peace', text: 'I gracefully let go of all the past and warmly embrace the present now.' },
  { id: 'p11', categoryId: 'peace', text: 'My inner peace is completely unshakeable and eternally ever-present.' },
  { id: 'p12', categoryId: 'peace', text: 'I move effortlessly through life with divine grace and beautiful ease.' },
  { id: 'p13', categoryId: 'peace', text: 'I am a steady, unwavering vessel of profound calm amid any storm.' },
  { id: 'p14', categoryId: 'peace', text: 'I fully release all anxiety with ease and warmly welcome tranquility.' },
  { id: 'p15', categoryId: 'peace', text: 'The universe fully supports me in all things and I am completely safe.' },
  { id: 'p16', categoryId: 'peace', text: 'I accept what is with grace and flow beautifully with life\'s rhythm.' },
  { id: 'p17', categoryId: 'peace', text: 'Serenity is my birthright and I claim it powerfully and completely.' },
  { id: 'p18', categoryId: 'peace', text: 'I am deeply grounded, beautifully stable, and at absolute perfect peace.' },
  { id: 'p19', categoryId: 'peace', text: 'I find exquisite stillness and presence in every single moment of my day.' },
  { id: 'p20', categoryId: 'peace', text: 'My soul rests completely at peace and my mind is serene and clear.' },

  // ── Joy (20) ──
  { id: 'j01', categoryId: 'joy', text: 'I choose happiness joyfully today and it multiplies throughout my life.' },
  { id: 'j02', categoryId: 'joy', text: 'Joy is my beautiful birthright and I claim it fully and completely today.' },
  { id: 'j03', categoryId: 'joy', text: 'I find pure delight in the extraordinary magic of ordinary precious moments.' },
  { id: 'j04', categoryId: 'joy', text: 'Laughter and joyful lightness fill every single one of my bright days.' },
  { id: 'j05', categoryId: 'joy', text: 'I am a powerful, radiant source of positive energy and uplifting joy.' },
  { id: 'j06', categoryId: 'joy', text: 'My happiness flows freely from within and beautifully touches all I meet.' },
  { id: 'j07', categoryId: 'joy', text: 'I celebrate life with deep enthusiasm and embrace all its wonderful surprises.' },
  { id: 'j08', categoryId: 'joy', text: 'Every single beautiful day holds magic, wonder, and countless reasons to smile.' },
  { id: 'j09', categoryId: 'joy', text: 'I am playful, gloriously joyful, and completely, beautifully free today.' },
  { id: 'j10', categoryId: 'joy', text: 'My spirit is wonderfully light and my heart is completely full of joy.' },
  { id: 'j11', categoryId: 'joy', text: 'I effortlessly attract joyful experiences and wonderful, uplifting people.' },
  { id: 'j12', categoryId: 'joy', text: 'I consciously choose to see the very best good in every single situation.' },
  { id: 'j13', categoryId: 'joy', text: 'My happiness is entirely my own beautiful responsibility and I embrace it.' },
  { id: 'j14', categoryId: 'joy', text: 'I live fully, presently, and embrace every single precious, fleeting moment.' },
  { id: 'j15', categoryId: 'joy', text: 'Abundant joy, infectious laughter, and pure fun fill every corner of my life.' },
  { id: 'j16', categoryId: 'joy', text: 'I radiate with genuine happiness and a luminous inner glow that shines bright.' },
  { id: 'j17', categoryId: 'joy', text: 'I effortlessly spread contagious joy wherever I beautifully go each day.' },
  { id: 'j18', categoryId: 'joy', text: 'I am grateful for every wonderful reason to smile that this day brings.' },
  { id: 'j19', categoryId: 'joy', text: 'My boundless enthusiasm for this beautiful life is wonderfully contagious.' },
  { id: 'j20', categoryId: 'joy', text: 'I thrive magnificently in happiness and create even more of it every day.' },

  // ── Growth (20) ──
  { id: 'gr01', categoryId: 'growth', text: 'I am constantly and beautifully evolving into my most magnificent self.' },
  { id: 'gr02', categoryId: 'growth', text: 'Every single day I become a better, wiser, stronger version of me.' },
  { id: 'gr03', categoryId: 'growth', text: 'I embrace change wholeheartedly as my most powerful pathway to transformation.' },
  { id: 'gr04', categoryId: 'growth', text: 'Beautiful growth is happening within me even when I cannot yet see it.' },
  { id: 'gr05', categoryId: 'growth', text: 'I am beautifully open to learning something extraordinary and new every day.' },
  { id: 'gr06', categoryId: 'growth', text: 'Each of my mistakes becomes one of my most powerful and gracious teachers.' },
  { id: 'gr07', categoryId: 'growth', text: 'I step courageously outside my comfort zone and expand magnificently.' },
  { id: 'gr08', categoryId: 'growth', text: 'The very best version of me is always beautifully emerging right now.' },
  { id: 'gr09', categoryId: 'growth', text: 'I am deeply committed to my extraordinary personal evolution every single day.' },
  { id: 'gr10', categoryId: 'growth', text: 'Fresh new experiences expand my mind and richly enrich my beautiful soul.' },
  { id: 'gr11', categoryId: 'growth', text: 'I gratefully let go of who I was to become who I was always meant to be.' },
  { id: 'gr12', categoryId: 'growth', text: 'My unique journey is beautiful, purposeful, and unfolding exactly as it should.' },
  { id: 'gr13', categoryId: 'growth', text: 'I invest deeply in myself each day because I am completely worth it.' },
  { id: 'gr14', categoryId: 'growth', text: 'Progress, not perfection, is my daily focus and my beautiful compass.' },
  { id: 'gr15', categoryId: 'growth', text: 'I plant seeds of profound growth that blossom into extraordinary beauty.' },
  { id: 'gr16', categoryId: 'growth', text: 'Every single day brings fresh, exciting opportunities to expand and grow.' },
  { id: 'gr17', categoryId: 'growth', text: 'I am always divinely guided to the right place at exactly the right time.' },
  { id: 'gr18', categoryId: 'growth', text: 'My limitless potential expands magnificently with every single bold step.' },
  { id: 'gr19', categoryId: 'growth', text: 'I am beautifully resilient and always bounce back stronger than ever before.' },
  { id: 'gr20', categoryId: 'growth', text: 'Growth is my greatest superpower and I wield it with wisdom every day.' },

  // ── Morning (20) ──
  { id: 'm01', categoryId: 'morning', text: 'Good morning! Today I choose joy, abundance, and extraordinary possibility.' },
  { id: 'm02', categoryId: 'morning', text: 'I wake each morning filled with purpose, gratitude, and beautiful energy.' },
  { id: 'm03', categoryId: 'morning', text: 'This new day is a divine gift and I receive it with wide open arms.' },
  { id: 'm04', categoryId: 'morning', text: 'I rise this morning as the best possible version of my beautiful self.' },
  { id: 'm05', categoryId: 'morning', text: 'Today I will create, achieve, and inspire in ways that truly matter.' },
  { id: 'm06', categoryId: 'morning', text: 'My morning sets the tone for a spectacular, extraordinary, beautiful day.' },
  { id: 'm07', categoryId: 'morning', text: 'I begin this day with a heart full of love and a mind full of peace.' },
  { id: 'm08', categoryId: 'morning', text: 'Today brings wonderful opportunities and I am fully ready to embrace them.' },
  { id: 'm09', categoryId: 'morning', text: 'I am awake, alive, and grateful for the miracle of this new morning.' },
  { id: 'm10', categoryId: 'morning', text: 'Each morning I receive the beautiful chance to start fresh and shine.' },
  { id: 'm11', categoryId: 'morning', text: 'Today I am focused, energized, and completely ready for all great things.' },
  { id: 'm12', categoryId: 'morning', text: 'I greet this morning with enthusiasm, excitement, and deep gratitude.' },
  { id: 'm13', categoryId: 'morning', text: 'Every morning is a miraculous new beginning filled with endless promise.' },
  { id: 'm14', categoryId: 'morning', text: 'I step into this day with confidence, clarity, and beautiful intention.' },
  { id: 'm15', categoryId: 'morning', text: 'This morning I choose positivity and that choice transforms my whole day.' },
  { id: 'm16', categoryId: 'morning', text: 'I wake up grateful, powerful, and fully ready to make today magnificent.' },
  { id: 'm17', categoryId: 'morning', text: 'Today I will be kind to myself and to every single person I meet.' },
  { id: 'm18', categoryId: 'morning', text: 'Morning is my sacred time to set beautiful intentions for a powerful day.' },
  { id: 'm19', categoryId: 'morning', text: 'I greet each new morning as the extraordinary opportunity it truly is.' },
  { id: 'm20', categoryId: 'morning', text: 'Today I rise with strength, shine with light, and live with deep purpose.' },

  // ── Strength (20) ──
  { id: 'st01', categoryId: 'strength', text: 'I am stronger than any challenge that has ever or will ever come my way.' },
  { id: 'st02', categoryId: 'strength', text: 'My inner strength is a deep, vast, and completely unshakeable wellspring.' },
  { id: 'st03', categoryId: 'strength', text: 'I have survived every single hard day so far and I will thrive today.' },
  { id: 'st04', categoryId: 'strength', text: 'Resilience flows through my veins and I rise above every obstacle I meet.' },
  { id: 'st05', categoryId: 'strength', text: 'I am powerful beyond measure and I own that power completely and fully.' },
  { id: 'st06', categoryId: 'strength', text: 'My strength grows exponentially greater with every challenge I beautifully overcome.' },
  { id: 'st07', categoryId: 'strength', text: 'I am a warrior of light and I meet every storm with unwavering courage.' },
  { id: 'st08', categoryId: 'strength', text: 'Nothing has the power to break what has already survived so much.' },
  { id: 'st09', categoryId: 'strength', text: 'I am tenacious, courageous, and built for far greater things than I know.' },
  { id: 'st10', categoryId: 'strength', text: 'I rise with power every single time life tries to bring me down.' },
  { id: 'st11', categoryId: 'strength', text: 'I carry my strength with quiet dignity and beautiful, unshakeable grace.' },
  { id: 'st12', categoryId: 'strength', text: 'I have faced the impossible before and I am still magnificently standing.' },
  { id: 'st13', categoryId: 'strength', text: 'Difficulty reveals the extraordinary depth of my remarkable inner strength.' },
  { id: 'st14', categoryId: 'strength', text: 'I am not defeated by hard times — I am forged and refined by them.' },
  { id: 'st15', categoryId: 'strength', text: 'My strength is infinite, renewable, and always available to me right now.' },
  { id: 'st16', categoryId: 'strength', text: 'I choose courage over comfort every single day and it makes me stronger.' },
  { id: 'st17', categoryId: 'strength', text: 'I am built from strength, resilience, faith, and absolute determination.' },
  { id: 'st18', categoryId: 'strength', text: 'Every scar I carry is a beautiful testament to my incredible survival.' },
  { id: 'st19', categoryId: 'strength', text: 'I am unstoppable, unbreakable, and completely unlimited in my potential.' },
  { id: 'st20', categoryId: 'strength', text: 'I stand in my power fully, proudly, and with absolute, unwavering strength.' },
]

// ─── Helpers ──────────────────────────────────────────────────────────────────

export function getCategoryById(id: string): AffirmationCategory | undefined {
  return CATEGORIES.find((c) => c.id === id)
}

export function getAffirmationsByCategory(categoryId: CategoryId): Affirmation[] {
  return AFFIRMATIONS.filter((a) => a.categoryId === categoryId)
}

export function getDailyAffirmation(): Affirmation {
  const today = new Date()
  const dayOfYear = Math.floor(
    (today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 86400000
  )
  const freeAffirmations = AFFIRMATIONS.filter((a) => {
    const category = getCategoryById(a.categoryId)
    return !category?.isPremium
  })
  return freeAffirmations[dayOfYear % freeAffirmations.length]
}

export function getRandomAffirmations(count: number, categoryId?: CategoryId): Affirmation[] {
  const pool = categoryId
    ? AFFIRMATIONS.filter((a) => a.categoryId === categoryId)
    : AFFIRMATIONS
  const shuffled = [...pool].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, count)
}
