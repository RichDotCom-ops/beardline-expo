// Camera check-in — full-screen front camera with a light face-guide
// overlay, capture, retake/use, flip, and a library fallback. Photos
// are saved on-device only (see store.saveCheckInPhoto).
import React, { useRef, useState } from 'react';
import { View, Text, Pressable, Image, StyleSheet, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { C, FONT } from '../theme';
import { dayNumber, saveCheckInPhoto } from '../store';
import { pickLibraryPhoto } from '../pick';
import Icon from '../components/Icon';
import { Chip, PrimaryButton, GhostButton } from '../components/ui';

export default function CameraCheckIn({ onClose, showToast }) {
  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] = useState('front');
  const [shot, setShot] = useState(null);
  const [busy, setBusy] = useState(false);
  const cameraRef = useRef(null);
  const day = dayNumber();

  async function takePhoto() {
    if (!cameraRef.current || busy) return;
    setBusy(true);
    try {
      const pic = await cameraRef.current.takePictureAsync({ quality: 0.9 });
      if (pic?.uri) setShot(pic);
    } catch {}
    setBusy(false);
  }

  async function useLibrary() {
    const r = await pickLibraryPhoto();
    if (r.ok) {
      const entry = await saveCheckInPhoto(r.uri);
      showToast(`Day ${entry.day} check-in saved`);
      onClose();
    } else if (r.reason === 'denied') {
      showToast('Photo access is off — enable it in iOS Settings');
    }
  }

  async function useShot() {
    if (!shot) return;
    setBusy(true);
    const entry = await saveCheckInPhoto(shot.uri);
    setBusy(false);
    showToast(`Day ${entry.day} check-in saved`);
    onClose();
  }

  if (!permission) {
    return (
      <View style={styles.fill}>
        <ActivityIndicator color={C.accent} />
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <SafeAreaView style={styles.permSafe} edges={['top', 'bottom']}>
        <View style={styles.permCard}>
          <View style={styles.permIcon}>
            <Icon name="camera" size={26} color={C.accentDeep} />
          </View>
          <Text style={styles.permTitle}>Camera access</Text>
          <Text style={styles.permText}>
            Beardline uses your camera only to take your beard progress photos.
            They stay on your phone and are never uploaded.
          </Text>
          <PrimaryButton label="Allow camera" onPress={requestPermission} style={{ marginTop: 18 }} />
          <GhostButton label="Pick from library instead" onPress={useLibrary} />
          <GhostButton label="Not now" onPress={onClose} />
        </View>
      </SafeAreaView>
    );
  }

  if (shot) {
    return (
      <View style={styles.fill}>
        <Image source={{ uri: shot.uri }} style={styles.preview} resizeMode="cover" />
        <SafeAreaView style={styles.previewBar} edges={['bottom']}>
          <Pressable onPress={() => setShot(null)} style={styles.retakeBtn} hitSlop={8}>
            <Text style={styles.retakeText}>Retake</Text>
          </Pressable>
          <Pressable onPress={useShot} style={styles.useBtn} disabled={busy}>
            <Text style={styles.useBtnText}>{busy ? 'Saving…' : 'Use photo'}</Text>
          </Pressable>
        </SafeAreaView>
        <View style={styles.previewTag}>
          <Chip label={`Day ${day} check-in`} light />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.fill}>
      <CameraView
        ref={cameraRef}
        style={styles.camera}
        facing={facing}
        mirror={facing === 'front'}
      />
      <SafeAreaView style={styles.topBar} edges={['top']} pointerEvents="box-none">
        <Pressable onPress={onClose} style={styles.roundBtn} hitSlop={8}>
          <Icon name="x" size={19} color={C.cream} strokeWidth={2.2} />
        </Pressable>
        <Chip label={`Day ${day} check-in`} light />
        <View style={styles.roundBtnSpacer} />
      </SafeAreaView>

      <View style={styles.guideWrap} pointerEvents="none">
        <View style={styles.guideOval} />
        <Text style={styles.guideText}>Line up your face · same light, same angle</Text>
      </View>

      <SafeAreaView style={styles.bottomBar} edges={['bottom']}>
        <Pressable onPress={useLibrary} style={styles.roundBtn} hitSlop={8}>
          <Icon name="image" size={21} color={C.cream} />
        </Pressable>
        <Pressable onPress={takePhoto} style={styles.shutter} disabled={busy}>
          <View style={styles.shutterInner} />
        </Pressable>
        <Pressable
          onPress={() => setFacing((f) => (f === 'front' ? 'back' : 'front'))}
          style={styles.roundBtn}
          hitSlop={8}
        >
          <Icon name="flip" size={21} color={C.cream} />
        </Pressable>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, backgroundColor: '#0e0e11' },
  camera: { flex: 1 },
  permSafe: { flex: 1, backgroundColor: C.bg, justifyContent: 'center', paddingHorizontal: 20 },
  permCard: {
    backgroundColor: C.surface, borderWidth: 1, borderColor: C.line,
    borderRadius: 24, padding: 22, alignItems: 'stretch',
  },
  permIcon: {
    width: 54, height: 54, borderRadius: 27, backgroundColor: C.accentSoft,
    alignItems: 'center', justifyContent: 'center', alignSelf: 'center',
  },
  permTitle: {
    fontFamily: FONT.serifBold, fontSize: 23, color: C.ink, textAlign: 'center', marginTop: 14,
  },
  permText: {
    fontFamily: FONT.regular, fontSize: 14.5, color: C.muted, lineHeight: 21,
    textAlign: 'center', marginTop: 8,
  },
  topBar: {
    position: 'absolute', top: 0, left: 0, right: 0,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 18, paddingTop: 8,
  },
  roundBtn: {
    width: 42, height: 42, borderRadius: 21, backgroundColor: 'rgba(23,19,16,0.55)',
    alignItems: 'center', justifyContent: 'center',
  },
  roundBtnSpacer: { width: 42, height: 42 },
  guideWrap: {
    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
    alignItems: 'center', justifyContent: 'center',
  },
  guideOval: {
    width: 248, height: 330, borderRadius: 160,
    borderWidth: 2, borderColor: 'rgba(240,138,36,0.9)',
    shadowColor: '#f08a24', shadowOpacity: 0.45, shadowRadius: 18,
    shadowOffset: { width: 0, height: 0 },
  },
  guideText: {
    fontFamily: FONT.semibold, fontSize: 13.5, color: C.cream, marginTop: 16,
    textShadowColor: 'rgba(0,0,0,0.45)', textShadowRadius: 6, textShadowOffset: { width: 0, height: 1 },
  },
  bottomBar: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 30, paddingBottom: 10,
  },
  shutter: {
    width: 76, height: 76, borderRadius: 38, borderWidth: 4, borderColor: C.cream,
    alignItems: 'center', justifyContent: 'center',
  },
  shutterInner: { width: 58, height: 58, borderRadius: 29, backgroundColor: C.accent },
  preview: { position: 'absolute', left: 0, top: 0, right: 0, bottom: 0, width: '100%', height: '100%' },
  previewBar: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 24, paddingBottom: 14,
  },
  retakeBtn: { paddingVertical: 12, paddingHorizontal: 6 },
  retakeText: { fontFamily: FONT.semibold, fontSize: 16, color: C.cream },
  useBtn: { backgroundColor: C.accent, borderRadius: 14, paddingVertical: 13, paddingHorizontal: 22 },
  useBtnText: { fontFamily: FONT.semibold, fontSize: 16, color: '#fff8ec' },
  previewTag: { position: 'absolute', top: 58, left: 18 },
});
