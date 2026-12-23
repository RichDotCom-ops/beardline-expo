// Today (Home) — the tracker screen from the mockups: day counter
// card, today's photo check-in, check-in strip, next milestone,
// and the featured guide for the user's goal.
import React from 'react';
import { View, Text, Pressable, ScrollView, Image, StyleSheet } from 'react-native';
import { C, FONT, phaseForDay } from '../theme';
import { GOAL_DAYS, goalGuide, goalTitle } from '../data';
import {
  useStore, dayNumber, latestPhoto, photoForDay, photosByDayAsc,
  nextMilestone, saveCheckInPhoto,
} from '../store';
import { pickLibraryPhoto } from '../pick';
import Icon, { BeardGlyph } from '../components/Icon';
import { Kicker, SectionHead, Chevron } from '../components/ui';

export default function Home({ onOpenCamera, onOpenGuide, onGoProgress, showToast }) {
  const { profile, photos } = useStore();
  const day = dayNumber();
  const phase = phaseForDay(day);
  const latest = latestPhoto();
  const todayPhoto = photoForDay(day);
  const guide = goalGuide(profile?.goal);
  const mile = nextMilestone(day);
  const strip = photosByDayAsc().slice(-3);
  const progress = Math.min(day / GOAL_DAYS, 1);

  const todayLabel = new Date().toLocaleDateString('en-US', {
    weekday: 'long', month: 'short', day: 'numeric',
  });

  async function pickFromLibrary() {
    const r = await pickLibraryPhoto();
    if (r.ok) {
      const entry = await saveCheckInPhoto(r.uri);
      showToast(`Day ${entry.day} check-in saved`);
    } else if (r.reason === 'denied') {
      showToast('Photo access is off — enable it in iOS Settings');
    }
  }

  return (
    <ScrollView style={styles.flex} contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
      <View style={styles.top}>
        <View style={styles.topText}>
          <Kicker>{todayLabel}</Kicker>
          <Text style={styles.greeting}>
            {profile?.name ? `${profile.name}, keep growing.` : 'Morning, keep growing.'}
          </Text>
        </View>
        {latest ? (
          <Image source={{ uri: latest.uri }} style={styles.avatar} />
        ) : (
          <View style={[styles.avatar, styles.avatarEmpty]}>
            <BeardGlyph style={profile?.goal || 'full'} size={30} />
          </View>
        )}
      </View>

      <View style={styles.daycard}>
        <View style={styles.dayLeft}>
          <Text style={styles.dayLbl}>Day {day} of growing</Text>
          <Text style={styles.dayBig}>Day {day}</Text>
          <Text style={styles.dayText}>
            {goalTitle(profile?.goal)} goal · {GOAL_DAYS} days.{'\n'}{phase.line}
          </Text>
          <View style={styles.bar}>
            <View style={[styles.barFill, { width: `${Math.max(progress * 100, 3)}%` }]} />
          </View>
          <View style={styles.barRow}>
            <Text style={styles.barLbl}>Day 1</Text>
            <Text style={styles.barLbl}>Day {GOAL_DAYS} goal</Text>
          </View>
        </View>
        {latest ? (
          <Image source={{ uri: latest.uri }} style={styles.dayPhoto} />
        ) : (
          <View style={[styles.dayPhoto, styles.dayPhotoEmpty]}>
            <BeardGlyph style={profile?.goal || 'full'} size={64} />
            <Text style={styles.dayPhotoText}>No photo yet</Text>
          </View>
        )}
      </View>

      <View style={styles.checkin}>
        <View style={styles.checkinHead}>
          <View style={styles.camTile}>
            <Icon name="camera" size={23} color={C.accentDeep} />
          </View>
          <View style={styles.cardText}>
            <Text style={styles.checkinTitle}>
              {todayPhoto ? "Today's photo is in" : "Take today's photo"}
            </Text>
            <Text style={styles.checkinText}>
              {todayPhoto
                ? `Day ${day} is on the board. Add another angle if you like.`
                : "Same light, same angle — that's how you actually see it grow."}
            </Text>
          </View>
        </View>
        <Pressable onPress={onOpenCamera} style={({ pressed }) => [styles.cambtn, pressed && styles.pressed]}>
          <Icon name="plus" size={18} color={C.cream} strokeWidth={2} />
          <Text style={styles.cambtnText}>Open camera</Text>
        </Pressable>
        <Pressable onPress={pickFromLibrary} hitSlop={6} style={styles.libBtn}>
          <Text style={styles.libText}>or pick from your library</Text>
        </Pressable>
      </View>

      <SectionHead title="Your check-ins" action={photos.length ? 'See all' : undefined} onAction={onGoProgress} />
      {photos.length === 0 ? (
        <Pressable onPress={onOpenCamera} style={styles.emptyStrip}>
          <Icon name="camera" size={20} color={C.accent} />
          <Text style={styles.emptyStripText}>No check-ins yet — Day 1 starts with one photo.</Text>
        </Pressable>
      ) : (
        <View style={styles.strip}>
          {strip.map((p) => (
            <Pressable key={p.id} onPress={onGoProgress} style={styles.stripItem}>
              <Image source={{ uri: p.uri }} style={styles.stripImg} />
              <Text style={styles.stripCap}>Day {p.day}</Text>
            </Pressable>
          ))}
          {!todayPhoto && (
            <Pressable onPress={onOpenCamera} style={styles.stripItem}>
              <View style={styles.stripEmpty}>
                <Icon name="plus" size={20} color={C.accent} strokeWidth={2} />
                <Text style={styles.stripToday}>TODAY</Text>
              </View>
              <Text style={[styles.stripCap, { color: C.accent }]}>Day {day}</Text>
            </Pressable>
          )}
        </View>
      )}

      <Pressable onPress={() => onOpenGuide(guide.id)} style={({ pressed }) => [styles.cardRow, pressed && styles.pressed]}>
        <View style={styles.mileTile}>
          <Icon name="flag" size={21} color={C.accentDeep} />
        </View>
        <View style={styles.cardText}>
          <Text style={styles.rowTitle}>
            {mile.daysTo === 0 ? `Milestone day · ${mile.label}` : `Next milestone · Day ${mile.day}`}
          </Text>
          <Text style={styles.rowText}>
            {mile.daysTo === 0 ? mile.note : `${mile.label} in ${mile.daysTo} day${mile.daysTo === 1 ? '' : 's'}. ${mile.note}`}
          </Text>
        </View>
        <Chevron />
      </Pressable>

      <SectionHead title="Your guide" />
      <Pressable onPress={() => onOpenGuide(guide.id)} style={({ pressed }) => [styles.cardRow, { marginTop: 6 }, pressed && styles.pressed]}>
        <View style={styles.guideArt}>
          <BeardGlyph style={guide.glyph} size={38} />
        </View>
        <View style={styles.cardText}>
          <Text style={styles.rowTitle}>{guide.title}</Text>
          <Text style={styles.rowText}>Stage by stage · {guide.readTime} read</Text>
        </View>
        <Chevron />
      </Pressable>
      <View style={{ height: 18 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scroll: { paddingHorizontal: 20, paddingTop: 6, paddingBottom: 8 },
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  topText: { flex: 1, paddingRight: 12 },
  greeting: { fontFamily: FONT.serifBold, fontSize: 24, color: C.ink, marginTop: 3 },
  avatar: {
    width: 42, height: 42, borderRadius: 21, borderWidth: 2, borderColor: C.surface,
    backgroundColor: C.inkSoft,
  },
  avatarEmpty: { alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  daycard: {
    marginTop: 12,
    backgroundColor: C.ink,
    borderRadius: 24,
    paddingVertical: 16,
    paddingHorizontal: 18,
    flexDirection: 'row',
    gap: 16,
  },
  dayLeft: { flex: 1 },
  dayLbl: {
    fontFamily: FONT.bold, fontSize: 11, letterSpacing: 1.6,
    textTransform: 'uppercase', color: C.gold,
  },
  dayBig: { fontFamily: FONT.serifBold, fontSize: 44, lineHeight: 46, color: C.cream, marginTop: 7 },
  dayText: { fontFamily: FONT.regular, fontSize: 13.5, color: C.creamDim, lineHeight: 20, marginTop: 6 },
  bar: { height: 7, borderRadius: 4, backgroundColor: C.barTrack, marginTop: 12, overflow: 'hidden' },
  barFill: { height: '100%', backgroundColor: C.accent, borderRadius: 4 },
  barRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 6 },
  barLbl: { fontFamily: FONT.semibold, fontSize: 11.5, color: '#a99a7f' },
  dayPhoto: { width: 100, height: 122, borderRadius: 16 },
  dayPhotoEmpty: {
    backgroundColor: C.inkSoft, alignItems: 'center', justifyContent: 'center', gap: 4,
  },
  dayPhotoText: { fontFamily: FONT.semibold, fontSize: 11, color: C.muted },
  checkin: {
    marginTop: 12,
    backgroundColor: C.warmCard,
    borderWidth: 1.5,
    borderColor: C.accent,
    borderRadius: 22,
    paddingVertical: 14,
    paddingHorizontal: 18,
  },
  checkinHead: { flexDirection: 'row', gap: 12, alignItems: 'center' },
  camTile: {
    width: 46, height: 46, borderRadius: 23, backgroundColor: C.accentSoft,
    alignItems: 'center', justifyContent: 'center',
  },
  cardText: { flex: 1 },
  checkinTitle: { fontFamily: FONT.bold, fontSize: 17.5, color: C.ink },
  checkinText: { fontFamily: FONT.regular, fontSize: 13.5, color: C.muted, lineHeight: 20, marginTop: 3 },
  cambtn: {
    marginTop: 10, backgroundColor: C.ink, borderRadius: 13, height: 46,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
  },
  cambtnText: { fontFamily: FONT.semibold, fontSize: 15, color: C.cream },
  libBtn: { alignItems: 'center', paddingTop: 9 },
  libText: { fontFamily: FONT.semibold, fontSize: 13.5, color: C.accent },
  pressed: { opacity: 0.82 },
  emptyStrip: {
    marginTop: 8, borderWidth: 1.6, borderStyle: 'dashed', borderColor: C.dash,
    borderRadius: 16, backgroundColor: C.warmCard, paddingVertical: 16, paddingHorizontal: 15,
    flexDirection: 'row', alignItems: 'center', gap: 10,
  },
  emptyStripText: { flex: 1, fontFamily: FONT.medium, fontSize: 13.5, color: C.ink2 },
  strip: { flexDirection: 'row', gap: 10, marginTop: 8 },
  stripItem: { flex: 1, maxWidth: '31%' },
  stripImg: { width: '100%', height: 96, borderRadius: 15, backgroundColor: C.inkSoft },
  stripCap: { fontFamily: FONT.semibold, fontSize: 12, color: C.ink2, marginTop: 6, textAlign: 'center' },
  stripEmpty: {
    height: 96, borderWidth: 1.6, borderStyle: 'dashed', borderColor: C.dash, borderRadius: 15,
    alignItems: 'center', justifyContent: 'center', gap: 4, backgroundColor: C.warmCard,
  },
  stripToday: { fontFamily: FONT.bold, fontSize: 11, color: C.accent, letterSpacing: 0.6 },
  cardRow: {
    marginTop: 12, backgroundColor: C.surface, borderWidth: 1, borderColor: C.line,
    borderRadius: 20, paddingVertical: 13, paddingHorizontal: 16,
    flexDirection: 'row', alignItems: 'center', gap: 13,
  },
  mileTile: {
    width: 44, height: 44, borderRadius: 22, backgroundColor: C.inkSoft,
    alignItems: 'center', justifyContent: 'center',
  },
  guideArt: {
    width: 46, height: 46, borderRadius: 14, backgroundColor: C.inkSoft,
    alignItems: 'center', justifyContent: 'center',
  },
  rowTitle: { fontFamily: FONT.bold, fontSize: 15.5, color: C.ink },
  rowText: { fontFamily: FONT.regular, fontSize: 13, color: C.muted, lineHeight: 19, marginTop: 2 },
});
