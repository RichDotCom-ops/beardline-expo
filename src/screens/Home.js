// Today (Home) — v2 premium dark, in the reference's language:
// greeting header with avatar + circular check-in button, a growth
// chart card with a glowing amber line, the guide as the one light
// peach hero card, then the Day card (anchored on Day 1), check-in,
// strip and milestone. All v1 behavior is unchanged.
import React, { useState } from 'react';
import { View, Text, Pressable, ScrollView, Image, StyleSheet } from 'react-native';
import Svg, { Polyline, Polygon, Circle, Line } from 'react-native-svg';
import { C, FONT, GLOW, phaseForDay, greetingForHour } from '../theme';
import { GOAL_DAYS, goalGuide, goalTitle } from '../data';
import {
  useStore, dayNumber, latestPhoto, photoForDay, photosByDayAsc,
  nextMilestone, saveCheckInPhoto,
} from '../store';
import { pickLibraryPhoto } from '../pick';
import { MAN_DAY1, guideCover } from '../imagery';
import Icon from '../components/Icon';
import { SectionHead, Chevron } from '../components/ui';

// Cumulative check-ins by day, drawn as the reference's glowing line
// chart. The line always starts at Day 1 — that is the product story.
function GrowthChart({ dayPhotos, today }) {
  const [w, setW] = useState(0);
  const H = 96;
  const win = Math.max(7, today);
  const total = dayPhotos.length;
  const yMax = Math.max(2, total);

  const pts = [];
  for (let d = 1; d <= win; d += 1) {
    const cum = dayPhotos.filter((p) => p.day <= d).length;
    pts.push({ d, v: cum });
  }
  const x = (d) => 6 + ((d - 1) / Math.max(1, win - 1)) * (w - 16);
  const y = (v) => H - 12 - (v / yMax) * (H - 30);
  const line = pts.map((p) => `${x(p.d)},${y(p.v)}`).join(' ');
  const area = `${x(1)},${H - 4} ${line} ${x(win)},${H - 4}`;
  const last = pts[pts.length - 1];

  return (
    <View>
      <View onLayout={(e) => setW(e.nativeEvent.layout.width)}>
        {w > 0 && (
          <Svg width={w} height={H}>
            <Line x1="6" y1={y(0)} x2={w - 10} y2={y(0)} stroke="rgba(247,242,231,0.07)" strokeWidth="1" strokeDasharray="3 5" />
            <Line x1="6" y1={y(yMax)} x2={w - 10} y2={y(yMax)} stroke="rgba(247,242,231,0.05)" strokeWidth="1" strokeDasharray="3 5" />
            <Polygon points={area} fill={C.accent} opacity={0.14} />
            <Polyline points={line} fill="none" stroke={C.accent} strokeWidth={2.4} strokeLinejoin="round" strokeLinecap="round" />
            <Circle cx={x(1)} cy={y(pts[0].v)} r={3} fill={C.cream} />
            <Circle cx={x(last.d)} cy={y(last.v)} r={9} fill={C.accent} opacity={0.3} />
            <Circle cx={x(last.d)} cy={y(last.v)} r={4} fill={C.accentBright} />
          </Svg>
        )}
      </View>
      <View style={styles.chartAxis}>
        <Text style={styles.axisLbl}>Day 1</Text>
        <Text style={styles.axisLbl}>{total === 0 ? 'Your line starts with one photo' : `${total} check-in${total === 1 ? '' : 's'} so far`}</Text>
        <Text style={styles.axisLbl}>Today</Text>
      </View>
    </View>
  );
}

export default function Home({ onOpenCamera, onOpenGuide, onGoProgress, showToast }) {
  const { profile, photos } = useStore();
  const day = dayNumber();
  const phase = phaseForDay(day);
  const latest = latestPhoto();
  const todayPhoto = photoForDay(day);
  const guide = goalGuide(profile?.goal);
  const mile = nextMilestone(day);
  const dayPhotos = photosByDayAsc();
  const strip = dayPhotos.slice(-3);
  const progress = Math.min(day / GOAL_DAYS, 1);
  const cover = guideCover(guide);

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
      {/* Greeting header — avatar, name, circular + (reference) */}
      <View style={styles.top}>
        <Image source={latest ? { uri: latest.uri } : MAN_DAY1} style={styles.avatar} />
        <View style={styles.topText}>
          <View style={styles.nameRow}>
            <Text style={styles.name} numberOfLines={1}>
              Hi, {profile?.name ? profile.name : 'there'}
            </Text>
            <Icon name="sparkle" size={15} color={C.gold} />
          </View>
          <Text style={styles.greetSub}>{greetingForHour()}</Text>
        </View>
        <Pressable
          onPress={onOpenCamera}
          style={({ pressed }) => [styles.plusBtn, pressed && styles.pressed]}
          accessibilityLabel="Take a check-in photo"
        >
          <Icon name="plus" size={20} color={C.cream} strokeWidth={2.1} />
        </Pressable>
      </View>

      {/* Growth chart card */}
      <View style={styles.chartCard}>
        <View style={styles.chartHead}>
          <Text style={styles.chartTitle}>Your growth</Text>
          <View style={styles.dayChip}>
            <View style={styles.dayChipDot} />
            <Text style={styles.dayChipText}>Day {day}</Text>
          </View>
        </View>
        <GrowthChart dayPhotos={dayPhotos} today={day} />
      </View>

      {/* The guide — the one light peach hero card (reference) */}
      <Pressable onPress={() => onOpenGuide(guide.id)} style={({ pressed }) => [styles.hero, pressed && styles.pressed]}>
        <View style={styles.heroText}>
          <Text style={styles.heroKicker}>Your guide · {goalTitle(profile?.goal)}</Text>
          <Text style={styles.heroTitle}>{guide.title}</Text>
          <Text style={styles.heroSub}>
            {guide.stages.length} stages · {guide.readTime} read
          </Text>
          <View style={styles.heroPill}>
            <Text style={styles.heroPillText}>Start reading</Text>
            <View style={styles.heroPillIcon}>
              <Icon name="chevR" size={14} color={C.inkDark} strokeWidth={2.6} />
            </View>
          </View>
        </View>
        {cover ? (
          <Image source={cover} style={styles.heroImg} resizeMode="cover" />
        ) : null}
      </Pressable>

      {/* Day card — the journey, anchored on Day 1 */}
      <View style={styles.daycard}>
        <View style={styles.dayLeft}>
          <Text style={styles.dayLbl}>Day {day} of growing</Text>
          <Text style={styles.dayBig}>Day {day}</Text>
          <Text style={styles.dayText}>{phase.line}</Text>
          <View style={styles.bar}>
            <View style={[styles.barFill, { width: `${Math.max(progress * 100, 3)}%` }]} />
          </View>
          <View style={styles.barRow}>
            <Text style={styles.barLbl}>Day 1 · start</Text>
            <Text style={styles.barLbl}>Day {GOAL_DAYS} · goal</Text>
          </View>
        </View>
        <View>
          <Image source={latest ? { uri: latest.uri } : MAN_DAY1} style={styles.dayPhoto} />
          {!latest && (
            <View style={styles.sampleTag}>
              <Text style={styles.sampleTagText}>Sample</Text>
            </View>
          )}
        </View>
      </View>

      {/* Check-in card */}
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
          <Icon name="plus" size={18} color="#fff8ec" strokeWidth={2} />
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
      <View style={{ height: 20 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scroll: { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 8 },
  pressed: { opacity: 0.85 },
  cardText: { flex: 1 },

  top: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatar: { width: 46, height: 46, borderRadius: 23, backgroundColor: C.surface2 },
  topText: { flex: 1 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  name: { fontFamily: FONT.semibold, fontSize: 17.5, color: C.ink },
  greetSub: { fontFamily: FONT.regular, fontSize: 13, color: C.muted, marginTop: 1 },
  plusBtn: {
    width: 46, height: 46, borderRadius: 23, backgroundColor: C.surface,
    borderWidth: 1, borderColor: C.line,
    alignItems: 'center', justifyContent: 'center',
  },

  chartCard: {
    marginTop: 16, backgroundColor: C.surface, borderWidth: 1, borderColor: C.line,
    borderRadius: 28, paddingTop: 16, paddingBottom: 12, paddingHorizontal: 18,
  },
  chartHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  chartTitle: { fontFamily: FONT.serifBold, fontSize: 17.5, color: C.ink },
  dayChip: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: C.surface2, borderRadius: 999, paddingVertical: 5, paddingHorizontal: 11,
  },
  dayChipDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: C.accent },
  dayChipText: { fontFamily: FONT.bold, fontSize: 11.5, color: C.cream },
  chartAxis: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 2 },
  axisLbl: { fontFamily: FONT.medium, fontSize: 10.5, color: C.faint },

  hero: {
    marginTop: 14, backgroundColor: C.peach, borderRadius: 28,
    flexDirection: 'row', overflow: 'hidden',
  },
  heroText: { flex: 1, paddingVertical: 18, paddingLeft: 20, paddingRight: 8 },
  heroKicker: {
    fontFamily: FONT.bold, fontSize: 10.5, letterSpacing: 1.4,
    textTransform: 'uppercase', color: '#b45f16',
  },
  heroTitle: { fontFamily: FONT.serifBold, fontSize: 22, lineHeight: 26, color: C.peachInk, marginTop: 6 },
  heroSub: { fontFamily: FONT.regular, fontSize: 13, color: C.peachMuted, marginTop: 5 },
  heroPill: {
    alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: 9,
    marginTop: 14, backgroundColor: C.accent, borderRadius: 999,
    paddingVertical: 6, paddingLeft: 16, paddingRight: 6,
  },
  heroPillText: { fontFamily: FONT.semibold, fontSize: 14, color: '#fff8ec' },
  heroPillIcon: {
    width: 30, height: 30, borderRadius: 15, backgroundColor: '#fff8ec',
    alignItems: 'center', justifyContent: 'center',
  },
  heroImg: { width: 118, height: '100%', minHeight: 168 },

  daycard: {
    marginTop: 14, backgroundColor: C.surface, borderWidth: 1, borderColor: C.line,
    borderRadius: 28, paddingVertical: 18, paddingHorizontal: 20,
    flexDirection: 'row', gap: 16,
  },
  dayLeft: { flex: 1 },
  dayLbl: {
    fontFamily: FONT.bold, fontSize: 11, letterSpacing: 1.6,
    textTransform: 'uppercase', color: C.gold,
  },
  dayBig: { fontFamily: FONT.serifBold, fontSize: 44, lineHeight: 46, color: C.cream, marginTop: 7 },
  dayText: { fontFamily: FONT.regular, fontSize: 13.5, color: C.creamDim, lineHeight: 20, marginTop: 6 },
  bar: { height: 7, borderRadius: 4, backgroundColor: C.barTrack, marginTop: 14, overflow: 'hidden' },
  barFill: { height: '100%', backgroundColor: C.accent, borderRadius: 4 },
  barRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 6 },
  barLbl: { fontFamily: FONT.semibold, fontSize: 11.5, color: C.muted },
  dayPhoto: { width: 100, height: 124, borderRadius: 18, backgroundColor: C.surface2 },
  sampleTag: {
    position: 'absolute', bottom: 8, left: 8,
    backgroundColor: 'rgba(20,21,25,0.72)', borderRadius: 999,
    paddingVertical: 3, paddingHorizontal: 8,
  },
  sampleTagText: {
    fontFamily: FONT.bold, fontSize: 9, letterSpacing: 0.8,
    textTransform: 'uppercase', color: C.cream,
  },

  checkin: {
    marginTop: 14, backgroundColor: C.surface, borderWidth: 1, borderColor: C.line,
    borderRadius: 28, paddingVertical: 16, paddingHorizontal: 18,
  },
  checkinHead: { flexDirection: 'row', gap: 12, alignItems: 'center' },
  camTile: {
    width: 46, height: 46, borderRadius: 23, backgroundColor: C.accentSoft,
    alignItems: 'center', justifyContent: 'center',
  },
  checkinTitle: { fontFamily: FONT.bold, fontSize: 17, color: C.ink },
  checkinText: { fontFamily: FONT.regular, fontSize: 13.5, color: C.muted, lineHeight: 20, marginTop: 3 },
  cambtn: {
    marginTop: 12, backgroundColor: C.accent, borderRadius: 999, height: 48,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, ...GLOW,
  },
  cambtnText: { fontFamily: FONT.semibold, fontSize: 15, color: '#fff8ec' },
  libBtn: { alignItems: 'center', paddingTop: 10 },
  libText: { fontFamily: FONT.semibold, fontSize: 13.5, color: C.accent },

  emptyStrip: {
    marginTop: 8, borderWidth: 1.6, borderStyle: 'dashed', borderColor: C.dash,
    borderRadius: 20, backgroundColor: C.surface, paddingVertical: 16, paddingHorizontal: 15,
    flexDirection: 'row', alignItems: 'center', gap: 10,
  },
  emptyStripText: { flex: 1, fontFamily: FONT.medium, fontSize: 13.5, color: C.ink2 },
  strip: { flexDirection: 'row', gap: 10, marginTop: 8 },
  stripItem: { flex: 1, maxWidth: '31%' },
  stripImg: { width: '100%', height: 96, borderRadius: 16, backgroundColor: C.surface2 },
  stripCap: { fontFamily: FONT.semibold, fontSize: 12, color: C.ink2, marginTop: 6, textAlign: 'center' },
  stripEmpty: {
    height: 96, borderWidth: 1.6, borderStyle: 'dashed', borderColor: C.dash, borderRadius: 16,
    alignItems: 'center', justifyContent: 'center', gap: 4, backgroundColor: C.surface,
  },
  stripToday: { fontFamily: FONT.bold, fontSize: 11, color: C.accent, letterSpacing: 0.6 },

  cardRow: {
    marginTop: 14, backgroundColor: C.surface, borderWidth: 1, borderColor: C.line,
    borderRadius: 24, paddingVertical: 13, paddingHorizontal: 16,
    flexDirection: 'row', alignItems: 'center', gap: 13,
  },
  mileTile: {
    width: 44, height: 44, borderRadius: 22, backgroundColor: C.accentSoft,
    alignItems: 'center', justifyContent: 'center',
  },
  rowTitle: { fontFamily: FONT.bold, fontSize: 15.5, color: C.ink },
  rowText: { fontFamily: FONT.regular, fontSize: 13, color: C.muted, lineHeight: 19, marginTop: 2 },
});
