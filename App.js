// Beardline — app shell.
// Mirrors the Focera shell pattern: JS splash until fonts + stored
// state are ready, onboarding gate, four tabs, and full-screen
// overlays for the camera, a guide, and the timelapse.
import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import * as SplashScreen from 'expo-splash-screen';
import { useFonts } from 'expo-font';
import {
  Fraunces_600SemiBold,
  Fraunces_700Bold,
} from '@expo-google-fonts/fraunces';
import {
  Outfit_400Regular,
  Outfit_500Medium,
  Outfit_600SemiBold,
  Outfit_700Bold,
} from '@expo-google-fonts/outfit';
import { C, FONT } from './src/theme';
import { useStore, hydrate } from './src/store';
import { guideById } from './src/data';
import { TabBar } from './src/components/ui';
import { LogoMark } from './src/components/Icon';
import Onboarding from './src/screens/Onboarding';
import Home from './src/screens/Home';
import Progress from './src/screens/Progress';
import Guides from './src/screens/Guides';
import GuideDetail from './src/screens/GuideDetail';
import Profile from './src/screens/Profile';
import CameraCheckIn from './src/screens/CameraCheckIn';
import Timelapse from './src/screens/Timelapse';

SplashScreen.preventAutoHideAsync().catch(() => {});

function JsSplash() {
  return (
    <View style={styles.splash}>
      <View style={styles.splashTile}>
        <LogoMark size={64} />
      </View>
      <Text style={styles.splashName}>Beardline</Text>
      <Text style={styles.splashTag}>Grow it. Track it. See it.</Text>
    </View>
  );
}

function Shell() {
  const { hydrated, profile } = useStore();
  const [tab, setTab] = useState('today');
  const [cameraOpen, setCameraOpen] = useState(false);
  const [guideId, setGuideId] = useState(null);
  const [timelapseOpen, setTimelapseOpen] = useState(false);
  const [toast, setToast] = useState('');
  const toastTimer = useRef(null);

  function showToast(msg) {
    setToast(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(''), 2400);
  }

  if (!hydrated) return <JsSplash />;
  if (!profile?.onboarded) return <Onboarding />;

  const guide = guideId ? guideById(guideId) : null;

  return (
    <View style={styles.root}>
      <View style={styles.flex}>
        {tab === 'today' && (
          <Home
            onOpenCamera={() => setCameraOpen(true)}
            onOpenGuide={setGuideId}
            onGoProgress={() => setTab('progress')}
            showToast={showToast}
          />
        )}
        {tab === 'progress' && (
          <Progress
            onOpenCamera={() => setCameraOpen(true)}
            onOpenTimelapse={() => setTimelapseOpen(true)}
          />
        )}
        {tab === 'guides' && <Guides onOpenGuide={setGuideId} />}
        {tab === 'profile' && <Profile showToast={showToast} onOpenGuide={setGuideId} />}
      </View>

      <TabBar tab={tab} onTab={setTab} onCamera={() => setCameraOpen(true)} />

      {toast ? (
        <View style={styles.toast} pointerEvents="none">
          <Text style={styles.toastText}>{toast}</Text>
        </View>
      ) : null}

      {cameraOpen && (
        <View style={styles.overlay}>
          <CameraCheckIn onClose={() => setCameraOpen(false)} showToast={showToast} />
        </View>
      )}
      {guide && (
        <View style={styles.overlay}>
          <GuideDetail guide={guide} onBack={() => setGuideId(null)} showToast={showToast} />
        </View>
      )}
      {timelapseOpen && (
        <View style={styles.overlay}>
          <Timelapse onClose={() => setTimelapseOpen(false)} />
        </View>
      )}
    </View>
  );
}

export default function App() {
  const [fontsLoaded, fontError] = useFonts({
    Fraunces_600SemiBold,
    Fraunces_700Bold,
    Outfit_400Regular,
    Outfit_500Medium,
    Outfit_600SemiBold,
    Outfit_700Bold,
  });
  // Never let a font stall freeze the splash: proceed after 4s.
  const [fontWaitOver, setFontWaitOver] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setFontWaitOver(true), 4000);
    return () => clearTimeout(t);
  }, []);
  const fontsReady = fontsLoaded || !!fontError || fontWaitOver;

  useEffect(() => {
    hydrate();
  }, []);

  useEffect(() => {
    if (fontsReady) SplashScreen.hideAsync().catch(() => {});
  }, [fontsReady]);

  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <SafeAreaView style={styles.root} edges={['top']}>
        {fontsReady ? <Shell /> : <JsSplash />}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.bg },
  flex: { flex: 1 },
  overlay: { position: 'absolute', left: 0, top: 0, right: 0, bottom: 0, backgroundColor: C.bg },
  splash: {
    flex: 1, backgroundColor: C.bg, alignItems: 'center', justifyContent: 'center',
  },
  splashTile: {
    width: 104, height: 104, borderRadius: 28, backgroundColor: C.surface,
    borderWidth: 1, borderColor: C.line,
    alignItems: 'center', justifyContent: 'center',
    shadowColor: '#f08a24', shadowOpacity: 0.35, shadowRadius: 24,
    shadowOffset: { width: 0, height: 8 }, elevation: 6,
  },
  splashName: { fontFamily: FONT.serifBold, fontSize: 30, color: C.ink, marginTop: 18 },
  splashTag: { fontFamily: FONT.regular, fontSize: 14.5, color: C.muted, marginTop: 5 },
  toast: {
    position: 'absolute', left: 24, right: 24, bottom: 118,
    backgroundColor: C.surface2, borderWidth: 1, borderColor: C.line,
    borderRadius: 999, paddingVertical: 11, paddingHorizontal: 18,
    alignItems: 'center',
    shadowColor: '#000', shadowOpacity: 0.4, shadowRadius: 12, shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  toastText: { fontFamily: FONT.semibold, fontSize: 14, color: C.cream },
});
