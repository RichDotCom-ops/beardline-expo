// Profile — the settings tab: edit name, goal, start date; the
// photo-reminder toggle; saved guides; About; the privacy promise;
// and erase-everything. Everything here actually works.
import React, { useState } from 'react';
import {
  View, Text, Pressable, ScrollView, TextInput, Switch, Image, StyleSheet, Alert,
} from 'react-native';
import { C, FONT } from '../theme';
import { GOALS, DURATIONS, guideById } from '../data';
import {
  useStore, updateProfile, dayNumber, latestPhoto, setReminderEnabled,
  eraseEverything, startOfDay,
} from '../store';
import Icon, { BeardGlyph, LogoMark } from '../components/Icon';
import { Kicker, SerifTitle, SectionHead, Radio, Chevron } from '../components/ui';

export default function Profile({ showToast, onOpenGuide }) {
  const { profile, settings, savedGuides } = useStore();
  const [nameDraft, setNameDraft] = useState(null);
  const latest = latestPhoto();
  const day = dayNumber();
  const name = nameDraft !== null ? nameDraft : profile?.name || '';

  const startLabel = profile?.startDateISO
    ? new Date(profile.startDateISO).toLocaleDateString('en-US', {
        month: 'long', day: 'numeric', year: 'numeric',
      })
    : '';

  async function saveName() {
    await updateProfile({ name: name.trim() });
    setNameDraft(null);
    showToast('Name saved');
  }

  async function pickGoal(id) {
    if (id === profile?.goal) return;
    await updateProfile({ goal: id });
    showToast('Goal updated — your guide changed too');
  }

  async function pickStart(offsetDays) {
    const start = startOfDay(new Date());
    start.setDate(start.getDate() - offsetDays);
    await updateProfile({ startDateISO: start.toISOString() });
    showToast('Start date updated');
  }

  async function onReminder(v) {
    const res = await setReminderEnabled(v);
    if (v && !res.ok) {
      await setReminderEnabled(false);
      if (res.reason === 'denied') {
        showToast('Notifications are off — allow them for Beardline in iOS Settings');
      } else {
        showToast('Reminder could not be set on this device');
      }
    } else if (v) {
      showToast('Reminder on — every 2 days');
    }
  }

  function confirmErase() {
    Alert.alert(
      'Erase everything?',
      'Your profile, settings, and every check-in photo on this phone will be deleted. This cannot be undone.',
      [
        { text: 'Keep my beard', style: 'cancel' },
        {
          text: 'Erase everything',
          style: 'destructive',
          onPress: async () => {
            await eraseEverything();
          },
        },
      ]
    );
  }

  const saved = savedGuides.map(guideById).filter(Boolean);

  return (
    <ScrollView style={styles.flex} contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
      <Kicker style={{ marginTop: 4 }}>Your plan · Day {day}</Kicker>
      <SerifTitle style={{ marginTop: 3 }}>Profile</SerifTitle>

      <View style={styles.idCard}>
        {latest ? (
          <Image source={{ uri: latest.uri }} style={styles.idPhoto} />
        ) : (
          <View style={[styles.idPhoto, styles.idPhotoEmpty]}>
            <BeardGlyph style={profile?.goal || 'full'} size={40} />
          </View>
        )}
        <View style={styles.cardText}>
          <Text style={styles.idName}>{profile?.name ? profile.name : 'Beard in progress'}</Text>
          <Text style={styles.rowText}>Growing since {startLabel}</Text>
        </View>
      </View>

      <SectionHead title="Your name" />
      <View style={styles.nameRow}>
        <TextInput
          value={name}
          onChangeText={setNameDraft}
          placeholder="Add your name"
          placeholderTextColor={C.faint}
          style={styles.nameInput}
          returnKeyType="done"
          onSubmitEditing={saveName}
          autoCapitalize="words"
        />
        {nameDraft !== null && nameDraft.trim() !== (profile?.name || '') && (
          <Pressable onPress={saveName} style={styles.saveBtn}>
            <Text style={styles.saveBtnText}>Save</Text>
          </Pressable>
        )}
      </View>

      <SectionHead title="Your goal" />
      {GOALS.map((g) => {
        const sel = profile?.goal === g.id;
        return (
          <Pressable key={g.id} onPress={() => pickGoal(g.id)} style={[styles.optRow, sel && styles.optSel]}>
            <View style={[styles.optArt, sel && styles.optArtSel]}>
              <BeardGlyph style={g.glyph} size={34} />
            </View>
            <View style={styles.cardText}>
              <Text style={styles.optTitle}>{g.title}</Text>
            </View>
            <Radio selected={sel} />
          </Pressable>
        );
      })}

      <SectionHead title="I actually started…" />
      <View style={styles.chips}>
        {[{ id: 'today', title: 'Today', offsetDays: 0 }, ...DURATIONS.slice(1)].map((d) => (
          <Pressable key={d.id} onPress={() => pickStart(d.offsetDays)} style={styles.startChip}>
            <Text style={styles.startChipText}>{d.title}</Text>
          </Pressable>
        ))}
      </View>
      <Text style={styles.hint}>Day 1 is currently {startLabel}. Changing this moves your counter and photo days.</Text>

      <SectionHead title="Reminders" />
      <View style={styles.remRow}>
        <View style={styles.remTile}>
          <Icon name="bell" size={21} color={C.accentDeep} />
        </View>
        <View style={styles.cardText}>
          <Text style={styles.optTitle}>Photo reminder</Text>
          <Text style={styles.rowText}>Every 2 days — a nudge to take your check-in photo.</Text>
        </View>
        <Switch
          value={!!settings.reminder}
          onValueChange={onReminder}
          trackColor={{ false: C.radioOff, true: C.accent }}
          thumbColor="#fffdf8"
        />
      </View>

      {saved.length > 0 && (
        <>
          <SectionHead title="Saved guides" />
          {saved.map((g) => (
            <Pressable key={g.id} onPress={() => onOpenGuide(g.id)} style={({ pressed }) => [styles.guideRow, pressed && styles.pressed]}>
              <View style={styles.optArt}>
                {g.kind === 'style' ? (
                  <BeardGlyph style={g.glyph} size={34} />
                ) : (
                  <Icon name={g.glyph} size={22} color={C.accentDeep} />
                )}
              </View>
              <View style={styles.cardText}>
                <Text style={styles.optTitle}>{g.title}</Text>
                <Text style={styles.rowText}>{g.readTime} read</Text>
              </View>
              <Chevron />
            </Pressable>
          ))}
        </>
      )}

      <SectionHead title="About" />
      <View style={styles.aboutCard}>
        <View style={styles.aboutIcon}>
          <LogoMark size={40} />
        </View>
        <View style={styles.cardText}>
          <Text style={styles.optTitle}>Beardline 1.0.0</Text>
          <Text style={styles.rowText}>Grow it. Track it. See it.</Text>
        </View>
      </View>
      <View style={styles.privacyCard}>
        <View style={styles.remTile}>
          <Icon name="shield" size={21} color={C.accentDeep} />
        </View>
        <View style={styles.cardText}>
          <Text style={styles.optTitle}>Your photos stay yours</Text>
          <Text style={styles.rowText}>
            Photos never leave this phone. No account, no upload, no AI scoring your face —
            just Day 1 vs today, and a guide that gets you there.
          </Text>
        </View>
      </View>

      <Pressable onPress={confirmErase} style={styles.eraseBtn}>
        <Icon name="trash" size={17} color={C.danger} />
        <Text style={styles.eraseText}>Erase everything</Text>
      </Pressable>
      <View style={{ height: 20 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scroll: { paddingHorizontal: 20, paddingTop: 6, paddingBottom: 8 },
  cardText: { flex: 1 },
  pressed: { opacity: 0.82 },
  rowText: { fontFamily: FONT.regular, fontSize: 13, color: C.muted, lineHeight: 19, marginTop: 2 },
  idCard: {
    marginTop: 12, backgroundColor: C.surface, borderWidth: 1, borderColor: C.line,
    borderRadius: 20, padding: 14, flexDirection: 'row', alignItems: 'center', gap: 13,
  },
  idPhoto: { width: 54, height: 54, borderRadius: 27, backgroundColor: C.inkSoft },
  idPhotoEmpty: { alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  idName: { fontFamily: FONT.serifBold, fontSize: 19, color: C.ink },
  nameRow: { flexDirection: 'row', gap: 9, marginTop: 6, alignItems: 'center' },
  nameInput: {
    flex: 1, backgroundColor: C.surface, borderWidth: 1.5, borderColor: C.line,
    borderRadius: 16, paddingHorizontal: 16, height: 52,
    fontFamily: FONT.medium, fontSize: 16, color: C.ink,
  },
  saveBtn: { backgroundColor: C.cream, borderRadius: 999, paddingHorizontal: 18, height: 52, justifyContent: 'center' },
  saveBtnText: { fontFamily: FONT.semibold, fontSize: 15, color: C.inkDark },
  optRow: {
    flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 9,
    backgroundColor: C.surface, borderWidth: 1.5, borderColor: C.line,
    borderRadius: 18, paddingVertical: 11, paddingHorizontal: 14,
  },
  optSel: { borderColor: C.accent, backgroundColor: C.warmCard },
  optArt: {
    width: 46, height: 46, borderRadius: 14, backgroundColor: C.inkSoft,
    alignItems: 'center', justifyContent: 'center',
  },
  optArtSel: { backgroundColor: C.accentSoft },
  optTitle: { fontFamily: FONT.bold, fontSize: 15.5, color: C.ink },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 6 },
  startChip: {
    backgroundColor: C.surface, borderWidth: 1.5, borderColor: C.line,
    borderRadius: 999, paddingVertical: 9, paddingHorizontal: 15,
  },
  startChipText: { fontFamily: FONT.semibold, fontSize: 14, color: C.ink },
  hint: { fontFamily: FONT.regular, fontSize: 12.5, color: C.faint, marginTop: 8, lineHeight: 18 },
  remRow: {
    flexDirection: 'row', alignItems: 'center', gap: 13, marginTop: 6,
    backgroundColor: C.surface, borderWidth: 1, borderColor: C.line,
    borderRadius: 20, paddingVertical: 13, paddingHorizontal: 16,
  },
  remTile: {
    width: 42, height: 42, borderRadius: 13, backgroundColor: C.accentSoft,
    alignItems: 'center', justifyContent: 'center',
  },
  guideRow: {
    flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 9,
    backgroundColor: C.surface, borderWidth: 1, borderColor: C.line,
    borderRadius: 18, paddingVertical: 11, paddingHorizontal: 14,
  },
  aboutCard: {
    flexDirection: 'row', alignItems: 'center', gap: 13, marginTop: 6,
    backgroundColor: C.surface, borderWidth: 1, borderColor: C.line,
    borderRadius: 20, padding: 14,
  },
  aboutIcon: {
    width: 54, height: 54, borderRadius: 16, backgroundColor: C.surface2,
    borderWidth: 1, borderColor: C.line,
    alignItems: 'center', justifyContent: 'center',
  },
  privacyCard: {
    flexDirection: 'row', alignItems: 'flex-start', gap: 13, marginTop: 10,
    backgroundColor: C.warmCard, borderWidth: 1, borderColor: C.line,
    borderRadius: 20, padding: 14,
  },
  eraseBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 7,
    marginTop: 22, paddingVertical: 10,
  },
  eraseText: { fontFamily: FONT.semibold, fontSize: 14.5, color: C.danger },
});
