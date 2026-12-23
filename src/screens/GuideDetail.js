// Guide detail — stage-by-stage cards, do & don't, save to my plan.
// Opened as an overlay from Guides, Home, and Profile.
import React from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { C, FONT } from '../theme';
import { useStore, toggleSavedGuide } from '../store';
import { guideCover } from '../imagery';
import Icon, { BeardGlyph } from '../components/Icon';
import { Sub, Chip, PrimaryButton } from '../components/ui';

export default function GuideDetail({ guide, onBack, showToast }) {
  const { savedGuides, profile } = useStore();
  if (!guide) return null;
  const saved = savedGuides.includes(guide.id);
  const isMine = guide.kind === 'style' && guide.goalId === profile?.goal;

  async function onSave() {
    const nowSaved = await toggleSavedGuide(guide.id);
    showToast(nowSaved ? 'Saved to your plan' : 'Removed from your plan');
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Pressable onPress={onBack} style={styles.back} hitSlop={8}>
          <Icon name="chevL" size={19} color={C.accent} strokeWidth={2.4} />
          <Text style={styles.backText}>Guides</Text>
        </Pressable>

        <Text style={styles.title}>{guide.title}</Text>
        <Sub style={{ marginTop: 5 }}>{guide.subtitle}</Sub>

        {guideCover(guide) ? (
          <View style={styles.heroPhoto}>
            <Image source={guideCover(guide)} style={styles.heroImg} resizeMode="cover" />
            <View style={styles.heroTag}>
              <Chip label={guide.heroTag} light />
            </View>
            {isMine && (
              <View style={styles.heroMine}>
                <Chip label="Your guide" accent />
              </View>
            )}
          </View>
        ) : (
          <View style={styles.hero}>
            {guide.kind === 'style' ? (
              <BeardGlyph style={guide.glyph} size={76} />
            ) : (
              <Icon name={guide.glyph} size={54} color={C.accentDeep} />
            )}
            <View style={styles.heroTag}>
              <Chip label={guide.heroTag} light />
            </View>
            {isMine && (
              <View style={styles.heroMine}>
                <Chip label="Your guide" accent />
              </View>
            )}
          </View>
        )}

        {guide.stages.map((s, i) => (
          <View key={i} style={styles.stage}>
            <View style={styles.wk}>
              <Text style={styles.wkText}>{s.kicker.toUpperCase()}</Text>
            </View>
            <View style={styles.cardText}>
              <Text style={styles.stageTitle}>{s.title}</Text>
              <Text style={styles.stageBody}>{s.body}</Text>
            </View>
          </View>
        ))}

        <Text style={styles.secTitle}>Do &amp; don’t</Text>
        <View style={styles.dodont}>
          <View style={[styles.dd, styles.ddDo]}>
            <Text style={[styles.ddHead, { color: C.doInk }]}>Do</Text>
            {guide.dos.map((d, i) => (
              <Text key={i} style={styles.ddItem}>•  {d}</Text>
            ))}
          </View>
          <View style={[styles.dd, styles.ddDont]}>
            <Text style={[styles.ddHead, { color: C.dontInk }]}>Don’t</Text>
            {guide.donts.map((d, i) => (
              <Text key={i} style={styles.ddItem}>•  {d}</Text>
            ))}
          </View>
        </View>

        <PrimaryButton
          label={saved ? 'Saved to your plan' : 'Save to my plan'}
          accent
          onPress={onSave}
          icon={saved ? <Icon name="check" size={18} color="#fff8ec" strokeWidth={2.4} /> : null}
          style={{ marginTop: 16 }}
        />
        <View style={{ height: 14 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },
  scroll: { paddingHorizontal: 20, paddingTop: 4, paddingBottom: 10 },
  back: { flexDirection: 'row', alignItems: 'center', gap: 2, alignSelf: 'flex-start' },
  backText: { fontFamily: FONT.semibold, fontSize: 16, color: C.accent },
  title: { fontFamily: FONT.serifBold, fontSize: 27, lineHeight: 31, color: C.ink, marginTop: 8 },
  hero: {
    marginTop: 12, height: 118, borderRadius: 24, backgroundColor: C.inkSoft,
    borderWidth: 1, borderColor: C.line, alignItems: 'center', justifyContent: 'center',
    position: 'relative', overflow: 'hidden',
  },
  heroPhoto: {
    marginTop: 12, height: 216, borderRadius: 24, backgroundColor: C.surface2,
    position: 'relative', overflow: 'hidden',
  },
  heroImg: { width: '100%', height: '100%' },
  heroTag: { position: 'absolute', bottom: 9, left: 9 },
  heroMine: { position: 'absolute', top: 9, right: 9 },
  stage: {
    flexDirection: 'row', gap: 13, marginTop: 11,
    backgroundColor: C.surface, borderWidth: 1, borderColor: C.line,
    borderRadius: 20, paddingVertical: 12, paddingHorizontal: 15,
  },
  wk: { width: 74 },
  wkText: {
    backgroundColor: C.accentSoft, color: C.accentDeep, overflow: 'hidden',
    fontFamily: FONT.bold, fontSize: 10, letterSpacing: 0.2, textAlign: 'center',
    paddingVertical: 6, paddingHorizontal: 4, borderRadius: 9, lineHeight: 14,
  },
  cardText: { flex: 1 },
  stageTitle: { fontFamily: FONT.bold, fontSize: 15.5, color: C.ink },
  stageBody: { fontFamily: FONT.regular, fontSize: 13.5, color: C.muted, lineHeight: 20, marginTop: 3 },
  secTitle: { fontFamily: FONT.serifBold, fontSize: 19, color: C.ink, marginTop: 18 },
  dodont: { flexDirection: 'row', gap: 11, marginTop: 11 },
  dd: { flex: 1, borderRadius: 18, paddingVertical: 12, paddingHorizontal: 13, borderWidth: 1 },
  ddDo: { backgroundColor: C.doBg, borderColor: C.doLine },
  ddDont: { backgroundColor: C.dontBg, borderColor: C.dontLine },
  ddHead: {
    fontFamily: FONT.bold, fontSize: 12, letterSpacing: 1.2,
    textTransform: 'uppercase', marginBottom: 8,
  },
  ddItem: { fontFamily: FONT.regular, fontSize: 12.5, lineHeight: 18, color: C.ink2, marginBottom: 5 },
});
