// Progress — Day 1 vs latest compare with a drag slider, the
// timelapse entry, stats, and the full check-in timeline.
// Tapping a timeline photo makes it the "before" in the compare;
// long-press deletes a check-in (with confirm).
import React, { useState } from 'react';
import {
  View, Text, Pressable, ScrollView, Image, StyleSheet, Alert,
} from 'react-native';
import { C, FONT } from '../theme';
import { goalTitle } from '../data';
import {
  useStore, dayNumber, photosByDayAsc, photoForDay, nextMilestone,
  formatDayDate, deletePhoto,
} from '../store';
import Icon from '../components/Icon';
import { SAMPLE_STAGES } from '../imagery';
import { Kicker, SerifTitle, Chip, SectionHead, PrimaryButton } from '../components/ui';

function CompareSlider({ before, after }) {
  const [w, setW] = useState(0);
  const [ratio, setRatio] = useState(0.5);

  const update = (x) => {
    if (w > 0) setRatio(Math.min(0.88, Math.max(0.12, x / w)));
  };

  const handleX = w * ratio;
  return (
    <View>
      <View
        style={styles.compare}
        onLayout={(e) => setW(e.nativeEvent.layout.width)}
        onStartShouldSetResponder={() => true}
        onMoveShouldSetResponder={() => true}
        onResponderGrant={(e) => update(e.nativeEvent.locationX)}
        onResponderMove={(e) => update(e.nativeEvent.locationX)}
      >
        <Image source={{ uri: after.uri }} style={styles.compareImg} resizeMode="cover" />
        {w > 0 && (
          <View style={[styles.compareClip, { width: handleX }]}>
            <Image source={{ uri: before.uri }} style={[styles.compareInner, { width: w }]} resizeMode="cover" />
          </View>
        )}
        <View style={[styles.handle, { left: handleX - 1 }]}>
          <View style={styles.knob}>
            <Icon name="chevL" size={13} color={C.inkDark} strokeWidth={2.4} />
            <Icon name="chevR" size={13} color={C.inkDark} strokeWidth={2.4} />
          </View>
        </View>
        <View style={styles.tagL}>
          <Chip label={`Day ${before.day}`} />
        </View>
        <View style={styles.tagR}>
          <Chip label={`Day ${after.day}`} accent />
        </View>
      </View>
      <Text style={styles.compareHint}>
        Drag to compare — Day {before.day} vs Day {after.day}, {after.day - before.day} days apart.
      </Text>
    </View>
  );
}

export default function Progress({ onOpenCamera, onOpenTimelapse }) {
  const { profile, photos } = useStore();
  const [beforeId, setBeforeId] = useState(null);
  const day = dayNumber();
  const dayPhotos = photosByDayAsc();
  const todayPhoto = photoForDay(day);
  const mile = nextMilestone(day);

  const first = dayPhotos[0] || null;
  const latest = dayPhotos[dayPhotos.length - 1] || null;
  const before = (beforeId && dayPhotos.find((p) => p.id === beforeId)) || first;

  function confirmDelete(p) {
    Alert.alert(
      `Delete the Day ${p.day} check-in?`,
      'The photo will be removed from this phone.',
      [
        { text: 'Keep it', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            if (beforeId === p.id) setBeforeId(null);
            await deletePhoto(p.id);
          },
        },
      ]
    );
  }

  return (
    <ScrollView style={styles.flex} contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
      <Kicker style={{ marginTop: 4 }}>{goalTitle(profile?.goal)} · Day 1 → today</Kicker>
      <SerifTitle style={{ marginTop: 4 }}>Your progress</SerifTitle>

      {dayPhotos.length === 0 && (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyTitle}>It starts on Day 1</Text>
          <Text style={styles.emptyText}>
            Your progress story starts with one photo. Same light, same angle — future you
            will thank you for starting today.
          </Text>
          <View style={styles.sampleRow}>
            {SAMPLE_STAGES.map((s) => (
              <View key={s.day} style={styles.sampleItem}>
                <Image source={s.img} style={styles.sampleImg} />
                <Text style={styles.sampleCap}>Day {s.day}</Text>
              </View>
            ))}
          </View>
          <Text style={styles.sampleNote}>A sample journey — yours will be your own photos.</Text>
          <PrimaryButton
            label="Take your first photo"
            onPress={onOpenCamera}
            icon={<Icon name="camera" size={19} color={C.inkDark} />}
            style={{ marginTop: 14 }}
          />
        </View>
      )}

      {dayPhotos.length === 1 && (
        <View style={styles.singleWrap}>
          <Image source={{ uri: first.uri }} style={styles.singleImg} />
          <View style={styles.tagL}>
            <Chip label={`Day ${first.day}`} />
          </View>
        </View>
      )}
      {dayPhotos.length === 1 && (
        <Text style={styles.compareHint}>One more check-in and your Day 1 vs today compare unlocks.</Text>
      )}

      {dayPhotos.length >= 2 && before && latest && before.id !== latest.id && (
        <CompareSlider before={before} after={latest} />
      )}

      {dayPhotos.length >= 2 && (
        <Pressable onPress={onOpenTimelapse} style={({ pressed }) => [styles.lapse, pressed && styles.pressed]}>
          <View style={styles.lapseIcon}>
            <Icon name="play" size={18} color="#fff8ec" />
          </View>
          <View style={styles.cardText}>
            <Text style={styles.rowTitle}>Watch your timelapse</Text>
            <Text style={styles.rowText}>
              {dayPhotos.length} check-ins · plays in about {Math.max(2, Math.round(dayPhotos.length * 0.8))} seconds
            </Text>
          </View>
          <Icon name="chevR" size={18} color={C.chevron} strokeWidth={2.2} />
        </Pressable>
      )}

      <View style={styles.stats}>
        <View style={styles.stat}>
          <Text style={styles.statBig}>{day}</Text>
          <Text style={styles.statLbl}>days growing</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statBig}>{photos.length}</Text>
          <Text style={styles.statLbl}>check-ins</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statBig}>{mile.daysTo}</Text>
          <Text style={styles.statLbl}>days to Day {mile.day}</Text>
        </View>
      </View>

      {dayPhotos.length > 0 && (
        <>
          <SectionHead title="All check-ins" />
          <View style={styles.grid}>
            {dayPhotos.map((p) => (
              <Pressable
                key={p.id}
                style={styles.gridItem}
                onPress={() => setBeforeId(p.id)}
                onLongPress={() => confirmDelete(p)}
              >
                <Image source={{ uri: p.uri }} style={styles.gridImg} />
                <Text style={styles.gridCap}>Day {p.day} · {formatDayDate(p.day)}</Text>
              </Pressable>
            ))}
          </View>
          <Text style={styles.gridHint}>Tap a photo to compare it against your latest. Long-press to delete.</Text>
        </>
      )}

      {!todayPhoto && dayPhotos.length > 0 && (
        <Pressable onPress={onOpenCamera} style={({ pressed }) => [styles.todayRow, pressed && styles.pressed]}>
          <Icon name="plus" size={19} color={C.accent} strokeWidth={2} />
          <View style={styles.cardText}>
            <Text style={styles.todayTitle}>Day {day} · Today</Text>
            <Text style={styles.rowText}>No photo yet — take today’s check-in</Text>
          </View>
          <Icon name="chevR" size={17} color={C.chevron} strokeWidth={2.2} />
        </Pressable>
      )}
      <View style={{ height: 18 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scroll: { paddingHorizontal: 20, paddingTop: 6, paddingBottom: 8 },
  cardText: { flex: 1 },
  rowTitle: { fontFamily: FONT.bold, fontSize: 15.5, color: C.ink },
  rowText: { fontFamily: FONT.regular, fontSize: 13, color: C.muted, lineHeight: 19, marginTop: 2 },
  pressed: { opacity: 0.82 },
  emptyCard: {
    marginTop: 16, backgroundColor: C.surface, borderWidth: 1, borderColor: C.line,
    borderRadius: 22, padding: 20,
  },
  emptyTitle: { fontFamily: FONT.serifBold, fontSize: 21, color: C.ink },
  emptyText: { fontFamily: FONT.regular, fontSize: 14, color: C.muted, lineHeight: 21, marginTop: 6 },
  sampleRow: { flexDirection: 'row', gap: 8, marginTop: 14 },
  sampleItem: { flex: 1 },
  sampleImg: { width: '100%', height: 92, borderRadius: 14, backgroundColor: C.surface2 },
  sampleCap: { fontFamily: FONT.semibold, fontSize: 11, color: C.ink2, marginTop: 5, textAlign: 'center' },
  sampleNote: { fontFamily: FONT.regular, fontSize: 12, color: C.faint, marginTop: 8 },
  compare: {
    height: 220, borderRadius: 22, overflow: 'hidden', marginTop: 14,
    borderWidth: 1, borderColor: C.line, backgroundColor: C.inkSoft, position: 'relative',
  },
  compareImg: { position: 'absolute', left: 0, top: 0, right: 0, bottom: 0, width: '100%', height: '100%' },
  compareClip: { position: 'absolute', left: 0, top: 0, bottom: 0, overflow: 'hidden' },
  compareInner: { height: 220 },
  handle: {
    position: 'absolute', top: 0, bottom: 0, width: 2,
    backgroundColor: 'rgba(253,249,240,0.9)',
  },
  knob: {
    position: 'absolute', top: '50%', left: '50%',
    width: 36, height: 36, borderRadius: 18, backgroundColor: C.cream,
    transform: [{ translateX: -18 }, { translateY: -18 }],
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    shadowColor: '#000', shadowOpacity: 0.25, shadowRadius: 10, shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  tagL: { position: 'absolute', bottom: 10, left: 10 },
  tagR: { position: 'absolute', bottom: 10, right: 10 },
  compareHint: {
    fontFamily: FONT.regular, textAlign: 'center', marginTop: 7,
    fontSize: 13, color: C.muted,
  },
  singleWrap: {
    marginTop: 14, height: 220, borderRadius: 22, overflow: 'hidden',
    borderWidth: 1, borderColor: C.line, position: 'relative', backgroundColor: C.inkSoft,
  },
  singleImg: { width: '100%', height: '100%' },
  lapse: {
    marginTop: 12, backgroundColor: C.surface, borderWidth: 1, borderColor: C.line,
    borderRadius: 20, paddingVertical: 12, paddingHorizontal: 16,
    flexDirection: 'row', alignItems: 'center', gap: 13,
  },
  lapseIcon: {
    width: 46, height: 46, borderRadius: 23, backgroundColor: C.accent,
    alignItems: 'center', justifyContent: 'center',
  },
  stats: { flexDirection: 'row', gap: 10, marginTop: 12 },
  stat: {
    flex: 1, backgroundColor: C.surface, borderWidth: 1, borderColor: C.line,
    borderRadius: 17, paddingVertical: 11, paddingHorizontal: 6, alignItems: 'center',
  },
  statBig: { fontFamily: FONT.serifBold, fontSize: 20, color: C.ink },
  statLbl: { fontFamily: FONT.semibold, fontSize: 11.5, color: C.muted, marginTop: 2, textAlign: 'center' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 6 },
  gridItem: { width: '31.5%' },
  gridImg: { width: '100%', height: 94, borderRadius: 14, backgroundColor: C.inkSoft },
  gridCap: { fontFamily: FONT.semibold, fontSize: 12, color: C.ink2, marginTop: 5, textAlign: 'center' },
  gridHint: { fontFamily: FONT.regular, fontSize: 12, color: C.faint, marginTop: 8 },
  todayRow: {
    marginTop: 12, borderWidth: 1.6, borderStyle: 'dashed', borderColor: C.dash,
    borderRadius: 16, backgroundColor: C.warmCard, paddingVertical: 13, paddingHorizontal: 15,
    flexDirection: 'row', alignItems: 'center', gap: 11,
  },
  todayTitle: { fontFamily: FONT.bold, fontSize: 14.5, color: C.ink },
});
