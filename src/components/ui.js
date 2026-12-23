// Shared UI primitives — measurements and colors lifted from the
// approved mockups (styles.css): 54px buttons, 20px card radii,
// native iOS sizing throughout.
import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { C, FONT } from '../theme';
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
        accent ? styles.btnAccent : styles.btnInk,
        pressed && styles.pressed,
        style,
      ]}
    >
      {icon}
      <Text style={styles.btnText}>{label}</Text>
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
      <Text style={[styles.chipText, light && { color: C.ink }]}>{label}</Text>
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

const TABS = [
  { id: 'today', label: 'Today', icon: 'home' },
  { id: 'progress', label: 'Progress', icon: 'chart' },
  { id: 'guides', label: 'Guides', icon: 'book' },
  { id: 'profile', label: 'Profile', icon: 'person' },
];

export function TabBar({ tab, onTab }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.tabbar, { paddingBottom: Math.max(insets.bottom, 12) }]}>
      {TABS.map((t) => {
        const on = tab === t.id;
        return (
          <Pressable key={t.id} onPress={() => onTab(t.id)} style={styles.tab}>
            <Icon name={t.icon} size={24} color={on ? C.ink : C.faint} strokeWidth={1.9} />
            <Text style={[styles.tabLabel, on && { color: C.ink }]}>{t.label}</Text>
          </Pressable>
        );
      })}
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
    borderRadius: 20,
  },
  btn: {
    height: 54,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 18,
  },
  btnInk: { backgroundColor: C.ink },
  btnAccent: { backgroundColor: C.accent },
  btnText: { fontFamily: FONT.semibold, fontSize: 16, color: '#fdf9f0' },
  pressed: { opacity: 0.82 },
  ghost: { alignItems: 'center', paddingVertical: 12 },
  ghostText: { fontFamily: FONT.medium, fontSize: 14.5, color: C.muted },
  chip: {
    backgroundColor: C.ink,
    borderRadius: 8,
    paddingHorizontal: 9,
    paddingVertical: 5,
    alignSelf: 'flex-start',
  },
  chipLight: { backgroundColor: 'rgba(253,249,240,0.92)' },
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
  dot: { width: 22, height: 5, borderRadius: 3, backgroundColor: C.line },
  dotOn: { width: 34, backgroundColor: C.accent },
  secHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginTop: 18,
    marginBottom: 4,
  },
  secTitle: { fontFamily: FONT.serifBold, fontSize: 19, color: C.ink },
  secAction: { fontFamily: FONT.semibold, fontSize: 13, color: C.accent },
  tabbar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 26,
    paddingTop: 10,
    backgroundColor: 'rgba(255,253,248,0.96)',
    borderTopWidth: 1,
    borderTopColor: C.line,
  },
  tab: { width: 60, alignItems: 'center', gap: 3 },
  tabLabel: { fontFamily: FONT.semibold, fontSize: 10.5, color: C.faint },
});
