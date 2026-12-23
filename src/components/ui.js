// Shared UI primitives — v2 premium dark (reference language):
// 28px card radii, pill controls, one glowing amber accent, and a tab
// bar with a raised glowing center button for the camera check-in.
import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { C, FONT, GLOW } from '../theme';
import Icon from './Icon';

export function Kicker({ children, style }) {
  return <Text style={[styles.kicker, style]}>{children}</Text>;
}

export function SerifTitle({ children, size = 29, style }) {
  return <Text style={[styles.serifTitle, { fontSize: size }, style]}>{children}</Text>;
}

export function Sub({ children, style }) {
  return <Text style={[styles.sub, style]}>{children}</Text>;
}

export function Card({ children, style }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

export function PrimaryButton({ label, onPress, accent = false, icon = null, style }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.btn,
        accent ? styles.btnAccent : styles.btnCream,
        pressed && styles.pressed,
        style,
      ]}
    >
      {icon}
      <Text style={[styles.btnText, accent ? styles.btnTextAccent : styles.btnTextDark]}>{label}</Text>
    </Pressable>
  );
}

export function GhostButton({ label, onPress, style }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.ghost, pressed && styles.pressed, style]}>
      <Text style={styles.ghostText}>{label}</Text>
    </Pressable>
  );
}

export function Chip({ label, light = false, accent = false, style }) {
  return (
    <View
      style={[
        styles.chip,
        light && styles.chipLight,
        accent && { backgroundColor: C.accent },
        style,
      ]}
    >
      <Text style={[styles.chipText, light && { color: C.inkDark }]}>{label}</Text>
    </View>
  );
}

export function Radio({ selected }) {
  return (
    <View style={[styles.radio, selected && styles.radioOn]}>
      {selected && <Icon name="check" size={12} color="#fff8ec" strokeWidth={2.4} />}
    </View>
  );
}

export function Dots({ step, total = 3 }) {
  return (
    <View style={styles.dots}>
      {Array.from({ length: total }, (_, i) => (
        <View key={i} style={[styles.dot, i === step && styles.dotOn]} />
      ))}
    </View>
  );
}

export function SectionHead({ title, action, onAction }) {
  return (
    <View style={styles.secHead}>
      <Text style={styles.secTitle}>{title}</Text>
      {action ? (
        <Pressable onPress={onAction} hitSlop={8}>
          <Text style={styles.secAction}>{action}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

export function Chevron({ size = 18 }) {
  return <Icon name="chevR" size={size} color={C.chevron} strokeWidth={2.2} />;
}

// Reference tab bar: five slots, thin line icons, and the middle slot
// is a raised glowing camera button — the check-in is the app's
// center of gravity, so it lives one tap away from everywhere.
const TABS_LEFT = [
  { id: 'today', label: 'Today', icon: 'home' },
  { id: 'progress', label: 'Progress', icon: 'chart' },
];
const TABS_RIGHT = [
  { id: 'guides', label: 'Guides', icon: 'book' },
  { id: 'profile', label: 'Profile', icon: 'person' },
];

export function TabBar({ tab, onTab, onCamera }) {
  const insets = useSafeAreaInsets();
  const renderTab = (t) => {
    const on = tab === t.id;
    return (
      <Pressable key={t.id} onPress={() => onTab(t.id)} style={styles.tab}>
        <Icon name={t.icon} size={24} color={on ? C.accent : C.faint} strokeWidth={1.8} />
        <Text style={[styles.tabLabel, on && { color: C.cream }]}>{t.label}</Text>
      </Pressable>
    );
  };
  return (
    <View style={[styles.tabbar, { paddingBottom: Math.max(insets.bottom, 12) }]}>
      {TABS_LEFT.map(renderTab)}
      <View style={styles.centerSlot}>
        <Pressable
          onPress={onCamera}
          style={({ pressed }) => [styles.centerBtn, pressed && styles.pressed]}
          accessibilityLabel="Take a check-in photo"
        >
          <Icon name="camera" size={26} color={C.inkDark} strokeWidth={2} />
        </Pressable>
      </View>
      {TABS_RIGHT.map(renderTab)}
    </View>
  );
}

const styles = StyleSheet.create({
  kicker: {
    fontFamily: FONT.bold,
    fontSize: 12,
    letterSpacing: 1.6,
    textTransform: 'uppercase',
    color: C.accent,
  },
  serifTitle: {
    fontFamily: FONT.serifBold,
    color: C.ink,
    lineHeight: 34,
    letterSpacing: -0.2,
  },
  sub: { fontFamily: FONT.regular, color: C.muted, fontSize: 14.5, lineHeight: 21 },
  card: {
    backgroundColor: C.surface,
    borderWidth: 1,
    borderColor: C.line,
    borderRadius: 24,
  },
  btn: {
    height: 54,
    borderRadius: 999,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 18,
  },
  btnCream: { backgroundColor: C.cream },
  btnAccent: { backgroundColor: C.accent, ...GLOW },
  btnText: { fontFamily: FONT.semibold, fontSize: 16 },
  btnTextDark: { color: C.inkDark },
  btnTextAccent: { color: '#fff8ec' },
  pressed: { opacity: 0.85 },
  ghost: { alignItems: 'center', paddingVertical: 12 },
  ghostText: { fontFamily: FONT.medium, fontSize: 14.5, color: C.muted },
  chip: {
    backgroundColor: 'rgba(20,21,25,0.72)',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 5,
    alignSelf: 'flex-start',
  },
  chipLight: { backgroundColor: 'rgba(247,242,231,0.94)' },
  chipText: {
    fontFamily: FONT.bold,
    fontSize: 10.5,
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: C.cream,
  },
  radio: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: C.radioOff,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 'auto',
  },
  radioOn: { borderColor: C.accent, backgroundColor: C.accent },
  dots: { flexDirection: 'row', gap: 6 },
  dot: { width: 22, height: 5, borderRadius: 3, backgroundColor: C.surface2 },
  dotOn: { width: 34, backgroundColor: C.accent },
  secHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginTop: 20,
    marginBottom: 4,
  },
  secTitle: { fontFamily: FONT.serifBold, fontSize: 19, color: C.ink },
  secAction: { fontFamily: FONT.semibold, fontSize: 13, color: C.accent },
  tabbar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: 18,
    paddingTop: 10,
    backgroundColor: '#1a1b20',
    borderTopWidth: 1,
    borderTopColor: 'rgba(247,242,231,0.06)',
  },
  tab: { width: 58, alignItems: 'center', gap: 3, paddingTop: 2 },
  tabLabel: { fontFamily: FONT.semibold, fontSize: 10.5, color: C.faint },
  centerSlot: { width: 64, alignItems: 'center' },
  centerBtn: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: C.accent,
    borderWidth: 5,
    borderColor: '#1a1b20',
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ translateY: -20 }],
    ...GLOW,
  },
});
