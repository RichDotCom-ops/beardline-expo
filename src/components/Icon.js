// SVG icons — hand-drawn for Beardline, copied from the approved
// design mockups. Icons only, never emojis (standing product rule).
import React from 'react';
import Svg, { Path, Circle, Ellipse, Rect } from 'react-native-svg';
import { C } from '../theme';

// Stroke icons on a 24x24 grid (paths from the mockup SVGs).
const STROKE_PATHS = {
  home: ['M4 11l8-7 8 7v8a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19z', 'M9.5 20.5v-6h5v6'],
  chart: ['M4 20V10', 'M10 20V4', 'M16 20v-8', 'M21 20H3'],
  book: [
    'M12 6c-1.5-1.6-3.7-2.3-7-2.3v14c3.3 0 5.5.7 7 2.3 1.5-1.6 3.7-2.3 7-2.3v-14c-3.3 0-5.5.7-7 2.3z',
    'M12 6v14',
  ],
  person: ['M5 20c1.2-3.4 3.9-5 7-5s5.8 1.6 7 5'],
  camera: [
    'M4 8.5A1.5 1.5 0 0 1 5.5 7h1.2l1.7-2.6a1 1 0 0 1 .84-.45h5.5a1 1 0 0 1 .85.45L17.3 7h1.2A1.5 1.5 0 0 1 20 8.5v8A1.5 1.5 0 0 1 18.5 18h-13A1.5 1.5 0 0 1 4 16.5z',
  ],
  flag: ['M5 21V4', 'M5 4.8c4-2.2 7 2 12 .2v9c-5 1.8-8-2.4-12-.2'],
  clock: ['M12 7.5V12l3 2'],
  drop: ['M12 3.8c3.2 4.1 5.8 7.3 5.8 10.4a5.8 5.8 0 1 1-11.6 0C6.2 11.1 8.8 7.9 12 3.8z'],
  spark: ['M12 3.5 13.8 9l5.7.4-4.4 3.7 1.5 5.6L12 15.2l-4.6 3.5 1.5-5.6L4.5 9.4 10.2 9z'],
  plus: ['M12 5v14', 'M5 12h14'],
  chevR: ['m9 5 7 7-7 7'],
  chevL: ['m14.5 5-7 7 7 7'],
  check: ['M4 12.5l5 5L20 6.5'],
  x: ['M6 6l12 12', 'M18 6L6 18'],
  bell: [
    'M6 9.8a6 6 0 0 1 12 0c0 3.8 1.4 5.2 1.4 5.2h-14.8S6 13.6 6 9.8',
    'M10.3 19a2 2 0 0 0 3.4 0',
  ],
  flip: ['M20 12a8 8 0 1 1-2.3-5.7', 'M20 3.5V8h-4.5'],
  image: ['M21 15l-4.6-4.6a1.5 1.5 0 0 0-2.1 0L6 18.7', 'M8.5 10.5h.01'],
  pencil: ['M4.5 19.5l1-3.8L16.8 4.4a2.05 2.05 0 0 1 2.9 2.9L8.3 18.6l-3.8.9z', 'M14.5 6.7l2.9 2.9'],
  shield: ['M12 3l7 2.8v5.4c0 4.8-2.9 7.9-7 9.8-4.1-1.9-7-5-7-9.8V5.8z', 'M9 11.6l2.2 2.2 4-4.2'],
  trash: ['M4 7h16', 'M9.5 7V4.8h5V7', 'M6.5 7l.9 13h9.2l.9-13', 'M10 11.5v5', 'M14 11.5v5'],
  calendar: ['M4 9.8h16', 'M8.5 3.5v3.6', 'M15.5 3.5v3.6'],
};

const CIRCLE_ICONS = {
  clock: { cx: 12, cy: 12, r: 8.5 },
  person: { cx: 12, cy: 8, r: 3.6 },
};

export default function Icon({ name, size = 24, color = C.ink, strokeWidth = 1.9 }) {
  if (name === 'play') {
    return (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path d="M8 5.5v13l11-6.5z" fill={color} />
      </Svg>
    );
  }
  if (name === 'pause') {
    return (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path d="M8.5 5v14M15.5 5v14" stroke={color} strokeWidth={3.4} strokeLinecap="round" />
      </Svg>
    );
  }
  if (name === 'sparkle') {
    // Four-point sparkle — the reference's signature accent mark.
    return (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path
          d="M12 2.5c.8 5.9 2.6 7.7 8.5 8.5-5.9.8-7.7 2.6-8.5 8.5-.8-5.9-2.6-7.7-8.5-8.5 5.9-.8 7.7-2.6 8.5-8.5z"
          fill={color}
        />
        <Path
          d="M19.5 15.2c.35 2.6 1.15 3.4 3.75 3.75-2.6.35-3.4 1.15-3.75 3.75-.35-2.6-1.15-3.4-3.75-3.75 2.6-.35 3.4-1.15 3.75-3.75z"
          fill={color}
          opacity={0.65}
        />
      </Svg>
    );
  }
  if (name === 'star') {
    return (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path
          d="M12 2.5 14.3 8l5.9.5-4.4 3.9 1.4 5.8L12 15l-5.2 3.2 1.4-5.8L3.8 8.5 9.7 8z"
          fill={color}
        />
      </Svg>
    );
  }
  if (name === 'dots') {
    // Patchy-spots glyph: filled dots of varying weight (from mockups).
    const dots = [
      [7, 7, 2.1, 1], [16.5, 5.5, 1.5, 0.45], [12, 12, 2.3, 1], [6, 16.5, 1.5, 0.45],
      [17, 15, 2, 1], [11, 19.5, 1.4, 0.45], [19, 20, 1.3, 0.7],
    ];
    return (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        {dots.map(([cx, cy, r, o], i) => (
          <Circle key={i} cx={cx} cy={cy} r={r} fill={color} opacity={o} />
        ))}
      </Svg>
    );
  }
  const paths = STROKE_PATHS[name] || [];
  const circ = CIRCLE_ICONS[name];
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {name === 'image' && (
        <Rect x="3.5" y="4.5" width="17" height="15" rx="2.5" stroke={color} strokeWidth={strokeWidth} />
      )}
      {name === 'calendar' && (
        <Rect x="4" y="5.5" width="16" height="15" rx="2.5" stroke={color} strokeWidth={strokeWidth} />
      )}
      {circ && (
        <Circle cx={circ.cx} cy={circ.cy} r={circ.r} stroke={color} strokeWidth={strokeWidth} fill="none" />
      )}
      {name === 'camera' && (
        <Circle cx="12" cy="12.2" r="3.4" stroke={color} strokeWidth={strokeWidth} fill="none" />
      )}
      {name === 'image' && (
        <Circle cx="9" cy="9.5" r="1.4" stroke={color} strokeWidth={strokeWidth} fill="none" />
      )}
      {paths.map((d, i) => (
        <Path
          key={i}
          d={d}
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      ))}
    </Svg>
  );
}

// The three beard-style glyphs from the mockups (64x64, face + beard).
// v2: hair is an explicit near-black (C.ink is cream text now) and the
// mouth cut uses the dark tile color the glyph sits on.
export function BeardGlyph({ style = 'full', size = 46 }) {
  const skin = C.skin;
  const hair = '#17130f';
  return (
    <Svg width={size} height={size} viewBox="0 0 64 64">
      <Ellipse cx="32" cy="27" rx="15.5" ry="18" fill={skin} />
      {style === 'full' && (
        <>
          <Path
            d="M16.5 23 C16.5 45 22 57 32 57 C42 57 47.5 45 47.5 23 C47.5 34 41 39.5 32 39.5 C23 39.5 16.5 34 16.5 23Z"
            fill={hair}
          />
          <Path d="M28.5 44.5h7" stroke={C.surface2} strokeWidth="2.2" strokeLinecap="round" />
        </>
      )}
      {style === 'chin' && (
        <>
          <Path
            d="M23 37 C23 50 27 57 32 57 C37 57 41 50 41 37 C41 44 37 46.5 32 46.5 C27 46.5 23 44 23 37Z"
            fill={hair}
          />
          <Path
            d="M22.5 34.5 C26 31 30 31.5 32 33.5 C34 31.5 38 31 41.5 34.5 C38 37.5 34 36.8 32 36 C30 36.8 26 37.5 22.5 34.5Z"
            fill={hair}
          />
          <Path d="M28.5 41h7" stroke={C.surface2} strokeWidth="2.2" strokeLinecap="round" />
        </>
      )}
      {style === 'top' && (
        <>
          <Path
            d="M17 32 C23 26.5 29 28 32 31.5 C35 28 41 26.5 47 32 C43.5 38.5 36.5 37.8 32 35.8 C27.5 37.8 20.5 38.5 17 32Z"
            fill={hair}
          />
          <Path d="M28.5 42h7" stroke={hair} strokeWidth="2.2" strokeLinecap="round" opacity="0.55" />
        </>
      )}
      <Circle cx="26" cy={style === 'top' ? 24 : 25} r="1.7" fill={hair} />
      <Circle cx="38" cy={style === 'top' ? 24 : 25} r="1.7" fill={hair} />
    </Svg>
  );
}

// The app-icon mark: cream beard + amber mustache on transparent
// (the lockup glyph from the mockups). Colors are props so the splash
// can restyle it.
export function LogoMark({ size = 94, beard = '#f6f0e5', stache = '#f08a24' }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 64 64">
      <Path
        d="M16.5 19 C16.5 45 22 58 32 58 C42 58 47.5 45 47.5 19 C47.5 31 41 37.5 32 37.5 C23 37.5 16.5 31 16.5 19Z"
        fill={beard}
      />
      <Path
        d="M20 26 C25 21.5 29.5 22.5 32 25.5 C34.5 22.5 39 21.5 44 26 C40.5 31 35 30.2 32 28.8 C29 30.2 23.5 31 20 26Z"
        fill={stache}
      />
    </Svg>
  );
}
