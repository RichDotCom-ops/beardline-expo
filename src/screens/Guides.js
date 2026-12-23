// Guides — the user's goal guide featured first (personalized from
// onboarding), the other two style guides, the fix-a-problem guides
// (the user's struggle is badged "For you"), and the tips list.
import React from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet, Image } from 'react-native';
import { C, FONT } from '../theme';
import { GUIDES, TIPS, goalGuide, goalTitle } from '../data';
import { useStore } from '../store';
import { guideCover } from '../imagery';
import Icon, { BeardGlyph } from '../components/Icon';
import { Kicker, SerifTitle, SectionHead, Chevron } from '../components/ui';

const SHORT = {
  full: 'Weeks 1–8, stage by stage',
  chin: 'Grow the chin, cheeks clean',
  top: 'Shape and thicken the top',
};

const STRUGGLE_TO_FIX = {
  patchy: 'fix-patchy',
  itch: 'fix-itch',
  dry: 'fix-dry',
  slow: 'fix-patchy',
};

export default function Guides({ onOpenGuide }) {
  const { profile } = useStore();
  const featured = goalGuide(profile?.goal);
  const otherStyles = GUIDES.filter((g) => g.kind === 'style' && g.id !== featured.id);
  const fixes = GUIDES.filter((g) => g.kind === 'fix');
  const myFix = profile?.struggle ? STRUGGLE_TO_FIX[profile.struggle] : null;

  return (
    <ScrollView style={styles.flex} contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
      <Kicker style={{ marginTop: 4 }}>For your goal · {goalTitle(profile?.goal)}</Kicker>
      <SerifTitle style={{ marginTop: 3 }}>Guides</SerifTitle>

      <Pressable onPress={() => onOpenGuide(featured.id)} style={({ pressed }) => [styles.feat, pressed && styles.pressed]}>
        <View style={styles.featText}>
          <Text style={styles.featLbl}>Your guide</Text>
          <Text style={styles.featTitle}>{featured.title}</Text>
          <Text style={styles.featSub}>{featured.subtitle}</Text>
          <View style={styles.featGo}>
            <Text style={styles.featGoText}>Start reading</Text>
            <Icon name="chevR" size={14} color="#fff8ec" strokeWidth={2.4} />
          </View>
        </View>
        {guideCover(featured) ? (
          <Image source={guideCover(featured)} style={styles.featArt} resizeMode="cover" />
        ) : (
          <View style={styles.featArtGlyph}>
            <BeardGlyph style={featured.glyph} size={84} />
          </View>
        )}
      </Pressable>

      {otherStyles.map((g) => (
        <Pressable
          key={g.id}
          onPress={() => onOpenGuide(g.id)}
          style={({ pressed }) => [styles.row, pressed && styles.pressed]}
        >
          <View style={styles.rowArt}>
            <BeardGlyph style={g.glyph} size={38} />
          </View>
          <View style={styles.cardText}>
            <Text style={styles.rowTitle}>{g.title}</Text>
            <Text style={styles.rowText}>{SHORT[g.goalId]} · {g.readTime}</Text>
          </View>
          <Chevron />
        </Pressable>
      ))}

      <SectionHead title="Fix a problem" />
      <View style={styles.fixRow}>
        {fixes.map((g) => {
          const mine = g.id === myFix;
          return (
            <Pressable
              key={g.id}
              onPress={() => onOpenGuide(g.id)}
              style={({ pressed }) => [styles.fix, mine && styles.fixMine, pressed && styles.pressed]}
            >
              <View style={styles.fixIcon}>
                <Icon name={g.glyph} size={18} color={C.accentDeep} />
              </View>
              <Text style={styles.fixTitle}>{g.title}</Text>
              <Text style={styles.fixSub}>{g.heroTag}</Text>
              {mine && (
                <View style={styles.forYou}>
                  <Text style={styles.forYouText}>For you</Text>
                </View>
              )}
            </Pressable>
          );
        })}
      </View>

      <SectionHead title="Worth knowing" />
      <View>
        {TIPS.map((t, i) => (
          <View key={i} style={[styles.tip, i === TIPS.length - 1 && { borderBottomWidth: 0 }]}>
            <View style={{ marginTop: 2 }}>
              <Icon name="star" size={17} color={C.accent} />
            </View>
            <Text style={styles.tipText}>
              <Text style={styles.tipBold}>{t.title}</Text> {t.body}
            </Text>
          </View>
        ))}
      </View>
      <View style={{ height: 18 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scroll: { paddingHorizontal: 20, paddingTop: 6, paddingBottom: 8 },
  cardText: { flex: 1 },
  pressed: { opacity: 0.85 },
  feat: {
    marginTop: 12, backgroundColor: C.surface, borderWidth: 1, borderColor: C.line,
    borderRadius: 28, overflow: 'hidden',
    flexDirection: 'row',
  },
  featText: { flex: 1, paddingVertical: 14, paddingLeft: 18, paddingRight: 6 },
  featLbl: {
    fontFamily: FONT.bold, fontSize: 11, letterSpacing: 1.6,
    textTransform: 'uppercase', color: C.gold,
  },
  featTitle: { fontFamily: FONT.serifBold, fontSize: 21, lineHeight: 24, color: C.cream, marginTop: 5 },
  featSub: { fontFamily: FONT.regular, fontSize: 13, color: C.creamDim, lineHeight: 19, marginTop: 5 },
  featGo: {
    alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: 6,
    marginTop: 10, backgroundColor: C.accent, borderRadius: 11,
    paddingVertical: 8, paddingHorizontal: 14,
  },
  featGoText: { fontFamily: FONT.semibold, fontSize: 13.5, color: '#fff8ec' },
  featArt: { width: 118, height: '100%', minHeight: 158, backgroundColor: C.surface2 },
  featArtGlyph: {
    width: 118, backgroundColor: C.inkSoft, alignItems: 'center', justifyContent: 'center',
  },
  row: {
    marginTop: 9, backgroundColor: C.surface, borderWidth: 1, borderColor: C.line,
    borderRadius: 20, paddingVertical: 11, paddingHorizontal: 16,
    flexDirection: 'row', alignItems: 'center', gap: 13,
  },
  rowArt: {
    width: 46, height: 46, borderRadius: 14, backgroundColor: C.inkSoft,
    alignItems: 'center', justifyContent: 'center',
  },
  rowTitle: { fontFamily: FONT.bold, fontSize: 15.5, color: C.ink },
  rowText: { fontFamily: FONT.regular, fontSize: 12.5, color: C.muted, lineHeight: 18, marginTop: 2 },
  fixRow: { flexDirection: 'row', gap: 9, marginTop: 6 },
  fix: {
    flex: 1, backgroundColor: C.surface, borderWidth: 1, borderColor: C.line,
    borderRadius: 16, paddingVertical: 10, paddingHorizontal: 11,
  },
  fixMine: { borderColor: C.accent, backgroundColor: C.warmCard },
  fixIcon: {
    width: 32, height: 32, borderRadius: 11, backgroundColor: C.accentSoft,
    alignItems: 'center', justifyContent: 'center', marginBottom: 6,
  },
  fixTitle: { fontFamily: FONT.bold, fontSize: 13.5, color: C.ink, lineHeight: 17 },
  fixSub: { fontFamily: FONT.regular, fontSize: 11.5, color: C.muted, marginTop: 1 },
  forYou: {
    alignSelf: 'flex-start', marginTop: 7, backgroundColor: C.accent,
    borderRadius: 7, paddingHorizontal: 7, paddingVertical: 3,
  },
  forYouText: {
    fontFamily: FONT.bold, fontSize: 9.5, letterSpacing: 0.8,
    textTransform: 'uppercase', color: '#fff8ec',
  },
  tip: {
    flexDirection: 'row', gap: 11, paddingVertical: 9,
    borderBottomWidth: 1, borderBottomColor: C.line, alignItems: 'flex-start',
  },
  tipText: { flex: 1, fontFamily: FONT.regular, fontSize: 13.5, lineHeight: 20, color: C.ink2 },
  tipBold: { fontFamily: FONT.bold, color: C.ink },
});
