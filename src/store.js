// Beardline store — one module, one source of truth.
// Everything lives on the phone: profile + photo index + settings in
// AsyncStorage, photo files in the app's documents folder. No account,
// no server, no upload — that is the product promise.
import { useSyncExternalStore } from 'react';
import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { File, Directory, Paths } from 'expo-file-system';
import * as Notifications from 'expo-notifications';
import { MILESTONES } from './data';

const K_PROFILE = 'beardline:profile';
const K_PHOTOS = 'beardline:photos';
const K_SETTINGS = 'beardline:settings';
const K_SAVED = 'beardline:savedGuides';

let state = {
  hydrated: false,
  profile: null, // { name, goal, struggle, startDateISO, onboarded }
  photos: [], // [{ id, fileName, uri, day, takenAt }] ascending by takenAt
  settings: { reminder: false },
  savedGuides: [],
};

const listeners = new Set();
function emit() {
  for (const fn of listeners) fn();
}
function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
function getSnapshot() {
  return state;
}
export function useStore() {
  return useSyncExternalStore(subscribe, getSnapshot);
}
function setState(patch) {
  state = { ...state, ...patch };
  emit();
}

// ---------- dates ----------

export function startOfDay(d) {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
}

export function dayNumber(date = new Date()) {
  if (!state.profile?.startDateISO) return 1;
  const diff = Math.round(
    (startOfDay(date).getTime() - startOfDay(state.profile.startDateISO).getTime()) / 86400000
  );
  return Math.max(1, diff + 1);
}

export function dateForDay(day) {
  if (!state.profile?.startDateISO) return new Date();
  const d = startOfDay(state.profile.startDateISO);
  d.setDate(d.getDate() + (day - 1));
  return d;
}

export function formatDayDate(day) {
  return dateForDay(day).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export function nextMilestone(day) {
  for (const m of MILESTONES) {
    if (m.day >= day) return { ...m, daysTo: m.day - day };
  }
  return { day, label: 'The long game', note: 'Past every milestone. Keep it shaped.', daysTo: 0 };
}

// ---------- photos ----------

const PHOTO_DIR = new Directory(Paths.document, 'photos');

function ensurePhotoDir() {
  try {
    if (!PHOTO_DIR.exists) PHOTO_DIR.create();
  } catch {}
}

export function latestPhoto() {
  return state.photos.length ? state.photos[state.photos.length - 1] : null;
}

export function photoForDay(day) {
  let found = null;
  for (const p of state.photos) if (p.day === day) found = p;
  return found;
}

export function photosByDayAsc() {
  const map = new Map();
  for (const p of state.photos) map.set(p.day, p);
  return [...map.values()].sort((a, b) => a.day - b.day);
}

async function persistPhotos() {
  try {
    await AsyncStorage.setItem(K_PHOTOS, JSON.stringify(state.photos));
  } catch {}
}

// Copies a picked/captured image into the app's documents folder and
// indexes it as a check-in for the day it was taken (today, unless a
// date is passed). Falls back to referencing the source URI if the
// copy fails (e.g. web), so a check-in is never lost.
export async function saveCheckInPhoto(sourceUri, when = new Date()) {
  ensurePhotoDir();
  const day = dayNumber(when);
  const fileName = `checkin-${when.getTime()}.jpg`;
  let uri = sourceUri;
  try {
    const dest = new File(PHOTO_DIR, fileName);
    if (dest.exists) dest.delete();
    await new File(sourceUri).copy(dest);
    uri = dest.uri;
  } catch {}
  const entry = {
    id: `${when.getTime()}-${Math.floor(Math.random() * 1e6)}`,
    fileName,
    uri,
    day,
    takenAt: when.toISOString(),
  };
  const photos = [...state.photos, entry].sort(
    (a, b) => new Date(a.takenAt).getTime() - new Date(b.takenAt).getTime()
  );
  setState({ photos });
  await persistPhotos();
  return entry;
}

export async function deletePhoto(id) {
  const entry = state.photos.find((p) => p.id === id);
  const photos = state.photos.filter((p) => p.id !== id);
  setState({ photos });
  await persistPhotos();
  if (entry) {
    try {
      const f = new File(PHOTO_DIR, entry.fileName);
      if (f.exists) f.delete();
    } catch {}
  }
}

// ---------- profile / settings ----------

async function persistProfile() {
  try {
    if (state.profile) await AsyncStorage.setItem(K_PROFILE, JSON.stringify(state.profile));
  } catch {}
}

export async function saveProfile(profile) {
  setState({ profile });
  await persistProfile();
}

export async function updateProfile(patch) {
  if (!state.profile) return;
  await saveProfile({ ...state.profile, ...patch });
}

async function persistSettings() {
  try {
    await AsyncStorage.setItem(K_SETTINGS, JSON.stringify(state.settings));
  } catch {}
}

export async function toggleSavedGuide(id) {
  const has = state.savedGuides.includes(id);
  const savedGuides = has
    ? state.savedGuides.filter((g) => g !== id)
    : [...state.savedGuides, id];
  setState({ savedGuides });
  try {
    await AsyncStorage.setItem(K_SAVED, JSON.stringify(savedGuides));
  } catch {}
  return !has;
}

// ---------- reminders (local notifications) ----------

let handlerWired = false;
function wireNotificationHandler() {
  if (handlerWired) return;
  handlerWired = true;
  try {
    Notifications.setNotificationHandler({
      handleNotification: async () => ({
        shouldShowBanner: true,
        shouldShowList: true,
        shouldPlaySound: false,
        shouldSetBadge: false,
      }),
    });
  } catch {}
}

// Every 2 days, repeating. Returns { ok } or { ok:false, reason }.
export async function setReminderEnabled(on) {
  const settings = { ...state.settings, reminder: on };
  setState({ settings });
  await persistSettings();
  if (Platform.OS === 'web') return { ok: false, reason: 'unsupported' };
  wireNotificationHandler();
  try {
    await Notifications.cancelAllScheduledNotificationsAsync();
    if (!on) return { ok: true };
    let perm = await Notifications.getPermissionsAsync();
    if (!perm.granted) perm = await Notifications.requestPermissionsAsync();
    if (!perm.granted) return { ok: false, reason: 'denied' };
    await Notifications.scheduleNotificationAsync({
      content: {
        title: 'Beardline check-in',
        body: 'Time for a progress photo — same light, same angle. Day 1 vs today only works if today shows up.',
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
        seconds: 2 * 24 * 60 * 60,
        repeats: true,
      },
    });
    return { ok: true };
  } catch (_e) {
    return { ok: false, reason: 'error' };
  }
}

// ---------- lifecycle ----------

export async function hydrate() {
  try {
    const [p, ph, s, sg] = await Promise.all([
      AsyncStorage.getItem(K_PROFILE),
      AsyncStorage.getItem(K_PHOTOS),
      AsyncStorage.getItem(K_SETTINGS),
      AsyncStorage.getItem(K_SAVED),
    ]);
    setState({
      hydrated: true,
      profile: p ? JSON.parse(p) : null,
      photos: ph ? JSON.parse(ph) : [],
      settings: s ? { reminder: false, ...JSON.parse(s) } : { reminder: false },
      savedGuides: sg ? JSON.parse(sg) : [],
    });
  } catch {
    setState({ hydrated: true });
  }
  ensurePhotoDir();
}

export async function eraseEverything() {
  try {
    await AsyncStorage.multiRemove([K_PROFILE, K_PHOTOS, K_SETTINGS, K_SAVED]);
  } catch {}
  try {
    if (PHOTO_DIR.exists) PHOTO_DIR.delete();
  } catch {}
  try {
    await Notifications.cancelAllScheduledNotificationsAsync();
  } catch {}
  setState({
    profile: null,
    photos: [],
    settings: { reminder: false },
    savedGuides: [],
  });
}
