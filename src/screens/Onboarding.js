// Onboarding — 3 questions from the approved mockups:
// Q1 beard goal, Q2 what slows you down, Q3 how long growing (+ name).
// Answers personalize the plan: goal picks the featured guide, the
// start date comes from Q3, the struggle highlights a fix guide.
import React, { useState } from 'react';
import {
  View, Text, Pressable, ScrollView, TextInput, StyleSheet, Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { C, FONT } from '../theme';
import { GOALS, STRUGGLES, DURATIONS } from '../data';
import { saveProfile, startOfDay } from '../store';
import { MAN_DAY1 } from '../imagery';
import Icon, { BeardGlyph } from '../components/Icon';
import { Dots, PrimaryButton, GhostButton, Radio } from '../components/ui';

export default function Onboarding() {
  const [step, setStep] = useState(0);
  const [goal, setGoal] = useState('full');
  const [struggle, setStruggle] = useState('patchy');
  const [duration, setDuration] = useState('fresh');
  const [name, setName] = useState('');

  async function finish(useDefaults = false) {
    const dur = DURATIONS.find((d) => d.id === (useDefaults ? 'fresh' : duration));
    const start = startOfDay(new Date());
    start.setDate(start.getDate() - (dur ? dur.offsetDays : 0));
    await saveProfile({
      name: useDefaults ? '' : name.trim(),
      goal: useDefaults ? 'full' : goal,
      struggle: useDefaults ? null : struggle,
      startDateISO: start.toISOString(),
      onboarded: true,
    });
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <View style={styles.head}>
        <Dots step={step} />
        <Text style={styles.stepLabel}>Step {step + 1} of 3</Text>
      </View>
      <ScrollView style={styles.flex} contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {step === 0 && (
          <>
            <View style={styles.hero}>
              <Image source={MAN_DAY1} style={styles.heroImg} resizeMode="cover" />
              <View style={styles.heroSparkle}>
                <Icon name="sparkle" size={20} color={C.goldBright} />
              </View>
              <View style={styles.heroTag}>
                <Text style={styles.heroTagText}>Day 1 · Your start</Text>
              </View>
            </View>
            <Text style={styles.headline}>What’s your{'\n'}beard goal?</Text>
            <Text style={styles.sub}>Pick the style you’re growing toward.{'\n'}You can change it anytime.</Text>
            {GOALS.map((g) => {
              const sel = goal === g.id;
              return (
                <Pressable key={g.id} onPress={() => setGoal(g.id)} style={[styles.styleCard, sel && styles.selCard]}>
                  <View style={[styles.art, sel && styles.artSel]}>
                    <BeardGlyph style={g.glyph} size={46} />
                  </View>
                  <View style={styles.cardText}>
                    <Text style={styles.cardTitle}>{g.title}</Text>
                    <Text style={styles.cardBlurb}>{g.blurb}</Text>
                  </View>
                  <Radio selected={sel} />
                </Pressable>
              );
            })}
          </>
        )}

        {step === 1 && (
          <>
            <Text style={styles.headline}>What slows{'\n'}you down?</Text>
            <Text style={styles.sub}>Be honest — we’ll build your guide{'\n'}around it.</Text>
            {STRUGGLES.map((s) => {
              const sel = struggle === s.id;
              return (
                <Pressable key={s.id} onPress={() => setStruggle(s.id)} style={[styles.opt, sel && styles.selCard]}>
                  <View style={[styles.oic, sel && styles.artSel]}>
                    <Icon name={s.icon} size={22} color={sel ? C.accentDeep : C.ink} />
                  </View>
                  <View style={styles.cardText}>
                    <Text style={styles.optTitle}>{s.title}</Text>
                    <Text style={styles.cardBlurb}>{s.blurb}</Text>
                  </View>
                  <Radio selected={sel} />
                </Pressable>
              );
            })}
            <View style={styles.note}>
              <Icon name="star" size={20} color={C.goldBright} />
              <Text style={styles.noteText}>
                Most guys quit in <Text style={styles.noteBold}>week 3</Text>. Your plan is built to
                get you past it — patches fill in more than you think.
              </Text>
            </View>
          </>
        )}

        {step === 2 && (
          <>
            <Text style={styles.headline}>How long have{'\n'}you been growing?</Text>
            <Text style={styles.sub}>This sets your Day 1, so your counter{'\n'}and photos line up.</Text>
            {DURATIONS.map((d) => {
              const sel = duration === d.id;
              return (
                <Pressable key={d.id} onPress={() => setDuration(d.id)} style={[styles.opt, sel && styles.selCard]}>
                  <View style={[styles.oic, sel && styles.artSel]}>
                    <Icon name="calendar" size={22} color={sel ? C.accentDeep : C.ink} />
                  </View>
                  <View style={styles.cardText}>
                    <Text style={styles.optTitle}>{d.title}</Text>
                    <Text style={styles.cardBlurb}>{d.blurb}</Text>
                  </View>
                  <Radio selected={sel} />
                </Pressable>
              );
            })}
            <Text style={styles.nameLabel}>Your name (optional)</Text>
            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="So the app can say it back"
              placeholderTextColor={C.faint}
              style={styles.nameInput}
              returnKeyType="done"
              autoCapitalize="words"
            />
          </>
        )}
      </ScrollView>

      <View style={styles.foot}>
        {step > 0 && (
          <Pressable onPress={() => setStep(step - 1)} style={styles.backBtn} hitSlop={8}>
            <Icon name="chevL" size={18} color={C.accent} strokeWidth={2.4} />
            <Text style={styles.backText}>Back</Text>
          </Pressable>
        )}
        <PrimaryButton
          label={step === 2 ? 'Start growing' : step === 1 ? 'Continue' : 'Continue'}
          onPress={() => (step === 2 ? finish(false) : setStep(step + 1))}
        />
        <GhostButton label="Skip for now" onPress={() => finish(true)} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },
  flex: { flex: 1 },
  scroll: { paddingHorizontal: 20, paddingBottom: 12 },
  head: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  stepLabel: { fontFamily: FONT.semibold, fontSize: 13, color: C.muted },
  headline: {
    fontFamily: FONT.serifBold,
    fontSize: 31,
    lineHeight: 35,
    letterSpacing: -0.2,
    color: C.ink,
    marginTop: 16,
  },
  sub: { fontFamily: FONT.regular, color: C.muted, fontSize: 14.5, lineHeight: 21, marginTop: 10 },
  styleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: C.surface,
    borderWidth: 1.5,
    borderColor: C.line,
    borderRadius: 20,
    padding: 16,
    marginTop: 12,
  },
  opt: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    backgroundColor: C.surface,
    borderWidth: 1.5,
    borderColor: C.line,
    borderRadius: 18,
    paddingVertical: 15,
    paddingHorizontal: 16,
    marginTop: 11,
  },
  selCard: {
    borderColor: C.accent,
    backgroundColor: C.warmCard,
    shadowColor: C.accent,
    shadowOpacity: 0.1,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 6 },
    elevation: 2,
  },
  art: {
    width: 64,
    height: 64,
    borderRadius: 16,
    backgroundColor: C.inkSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  artSel: { backgroundColor: C.accentSoft },
  oic: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: C.inkSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardText: { flex: 1 },
  cardTitle: { fontFamily: FONT.bold, fontSize: 17, color: C.ink },
  optTitle: { fontFamily: FONT.bold, fontSize: 16, color: C.ink },
  cardBlurb: { fontFamily: FONT.regular, fontSize: 13.5, color: C.muted, lineHeight: 19, marginTop: 2 },
  hero: {
    marginTop: 14, height: 196, borderRadius: 28, overflow: 'hidden',
    backgroundColor: C.surface2, position: 'relative',
  },
  heroImg: { width: '100%', height: '100%' },
  heroSparkle: { position: 'absolute', top: 14, right: 14 },
  heroTag: {
    position: 'absolute', bottom: 12, left: 12,
    backgroundColor: 'rgba(20,21,25,0.72)', borderRadius: 999,
    paddingVertical: 6, paddingHorizontal: 12,
  },
  heroTagText: { fontFamily: FONT.bold, fontSize: 11.5, letterSpacing: 0.4, color: C.cream },
  note: {
    marginTop: 18,
    backgroundColor: C.surface,
    borderWidth: 1,
    borderColor: C.line,
    borderRadius: 20,
    paddingVertical: 16,
    paddingHorizontal: 18,
    flexDirection: 'row',
    gap: 12,
    alignItems: 'flex-start',
  },
  noteText: { flex: 1, fontFamily: FONT.regular, color: '#f3ecdc', fontSize: 14, lineHeight: 21 },
  noteBold: { fontFamily: FONT.bold, color: C.goldBright },
  nameLabel: {
    fontFamily: FONT.bold,
    fontSize: 12,
    letterSpacing: 1.4,
    textTransform: 'uppercase',
    color: C.accent,
    marginTop: 24,
    marginBottom: 8,
  },
  nameInput: {
    backgroundColor: C.surface,
    borderWidth: 1.5,
    borderColor: C.line,
    borderRadius: 16,
    paddingHorizontal: 16,
    height: 54,
    fontFamily: FONT.medium,
    fontSize: 16,
    color: C.ink,
  },
  foot: { paddingHorizontal: 20, paddingBottom: 10, paddingTop: 6 },
  backBtn: { flexDirection: 'row', alignItems: 'center', gap: 2, marginBottom: 10, alignSelf: 'flex-start' },
  backText: { fontFamily: FONT.semibold, fontSize: 16, color: C.accent },
});
