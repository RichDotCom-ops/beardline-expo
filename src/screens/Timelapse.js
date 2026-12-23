// Timelapse — plays the day-ordered check-in photos in sequence on
// a dark stage, with play/pause and a day counter.
import React, { useEffect, useRef, useState } from 'react';
import { View, Text, Pressable, Image, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { C, FONT } from '../theme';
import { photosByDayAsc } from '../store';
import Icon from '../components/Icon';

export default function Timelapse({ onClose }) {
  const items = photosByDayAsc();
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const timer = useRef(null);

  useEffect(() => {
    if (!playing || items.length < 2) return undefined;
    timer.current = setInterval(() => {
      setIdx((i) => (i + 1) % items.length);
    }, 750);
    return () => clearInterval(timer.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing]);

  if (items.length === 0) {
    return (
      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
        <Text style={styles.empty}>No check-ins yet — take your first photo to start the story.</Text>
        <Pressable onPress={onClose} style={styles.doneBtn}>
          <Text style={styles.doneText}>Done</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  const current = items[Math.min(idx, items.length - 1)];
  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <View style={styles.topRow}>
        <Text style={styles.title}>Your beard, day by day</Text>
        <Pressable onPress={onClose} style={styles.roundBtn} hitSlop={8}>
          <Icon name="x" size={18} color={C.cream} strokeWidth={2.2} />
        </Pressable>
      </View>

      <View style={styles.stage}>
        <Image source={{ uri: current.uri }} style={styles.img} resizeMode="cover" />
        <View style={styles.dayTag}>
          <Text style={styles.dayTagText}>Day {current.day}</Text>
        </View>
      </View>

      <View style={styles.dots}>
        {items.map((p, i) => (
          <View key={p.id} style={[styles.dot, i === idx && styles.dotOn]} />
        ))}
      </View>

      <Pressable
        onPress={() => setPlaying((p) => !p)}
        style={({ pressed }) => [styles.playBtn, pressed && { opacity: 0.85 }]}
      >
        <Icon name={playing ? 'pause' : 'play'} size={16} color={C.inkDark} />
        <Text style={styles.playText}>
          {playing ? 'Pause' : 'Play'} · {idx + 1} of {items.length}
        </Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0e0e11', paddingHorizontal: 20 },
  topRow: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 6,
  },
  title: { fontFamily: FONT.serifBold, fontSize: 21, color: C.cream },
  roundBtn: {
    width: 38, height: 38, borderRadius: 19, backgroundColor: 'rgba(253,249,240,0.14)',
    alignItems: 'center', justifyContent: 'center',
  },
  stage: {
    marginTop: 16, borderRadius: 24, overflow: 'hidden', position: 'relative',
    aspectRatio: 3 / 4, backgroundColor: C.surface2,
  },
  img: { width: '100%', height: '100%' },
  dayTag: {
    position: 'absolute', bottom: 12, left: 12,
    backgroundColor: 'rgba(23,19,16,0.72)', borderRadius: 999,
    paddingVertical: 6, paddingHorizontal: 13,
  },
  dayTagText: { fontFamily: FONT.bold, fontSize: 13, color: C.cream },
  dots: { flexDirection: 'row', flexWrap: 'wrap', gap: 5, justifyContent: 'center', marginTop: 16 },
  dot: { width: 7, height: 7, borderRadius: 4, backgroundColor: 'rgba(253,249,240,0.3)' },
  dotOn: { backgroundColor: C.accent },
  playBtn: {
    alignSelf: 'center', marginTop: 18, flexDirection: 'row', alignItems: 'center', gap: 8,
    backgroundColor: C.cream, borderRadius: 999, paddingVertical: 12, paddingHorizontal: 20,
  },
  playText: { fontFamily: FONT.semibold, fontSize: 15, color: C.inkDark },
  empty: {
    fontFamily: FONT.regular, fontSize: 15, color: C.creamDim, textAlign: 'center',
    marginTop: 60, lineHeight: 22,
  },
  doneBtn: { alignSelf: 'center', marginTop: 20, backgroundColor: C.accent, borderRadius: 12, paddingVertical: 12, paddingHorizontal: 22 },
  doneText: { fontFamily: FONT.semibold, fontSize: 15, color: '#fff8ec' },
});
