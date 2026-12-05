import React from 'react';
import Svg, { Circle, Path, Text as SvgText } from 'react-native-svg';

const CX = 50;
const CY = 50;

const MARKS = {
  root: { color: '#ef1818', glyph: 'लं' },
  sacral: { color: '#ff9000', glyph: 'वं' },
  solar: { color: '#ffb800', glyph: 'रं' },
  heart: { color: '#15b54f', glyph: 'यं' },
  throat: { color: '#0084ef', glyph: 'हं' },
  brow: { color: '#6231d9', glyph: 'ॐ' },
  crown: { color: '#b963dd', glyph: 'ॐ', crown: true },
};

function round(value) {
  return Math.round(value * 10) / 10;
}

function petalPath(inner, outer, angle, half) {
  const tipX = CX + Math.cos(angle) * outer;
  const tipY = CY + Math.sin(angle) * outer;
  const leftX = CX + Math.cos(angle - half) * inner;
  const leftY = CY + Math.sin(angle - half) * inner;
  const rightX = CX + Math.cos(angle + half) * inner;
  const rightY = CY + Math.sin(angle + half) * inner;
  const bulge = inner + (outer - inner) * 0.62;
  const spread = half * 1.35;
  const controlLeftX = CX + Math.cos(angle - spread) * bulge;
  const controlLeftY = CY + Math.sin(angle - spread) * bulge;
  const controlRightX = CX + Math.cos(angle + spread) * bulge;
  const controlRightY = CY + Math.sin(angle + spread) * bulge;
  return `M ${round(leftX)} ${round(leftY)} Q ${round(controlLeftX)} ${round(controlLeftY)} ${round(tipX)} ${round(tipY)} Q ${round(controlRightX)} ${round(controlRightY)} ${round(rightX)} ${round(rightY)} Z`;
}

function Petals({ color }) {
  const count = 12;
  const half = (Math.PI / count) * 0.96;
  const petals = [];
  for (let index = 0; index < count; index += 1) {
    const angle = -Math.PI / 2 + (index / count) * Math.PI * 2;
    petals.push(
      <Path
        key={index}
        d={petalPath(24, 46, angle, half)}
        fill={color}
      />,
    );
  }
  return petals;
}

function Seed({ children, y }) {
  return (
    <SvgText
      x={CX}
      y={y}
      fill="#1c1915"
      fontSize="16"
      fontWeight="700"
      textAnchor="middle"
      fontFamily="Nirmala UI, Mangal, Noto Sans Devanagari, sans-serif"
    >
      {children}
    </SvgText>
  );
}

export function ChakraGlyph({ id, size = 84 }) {
  const mark = MARKS[id] || MARKS.crown;
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Circle cx={CX} cy={CY} r="30" fill={mark.color} />
      <Petals color={mark.color} />
      {mark.crown ? (
        <>
          <Circle cx={CX} cy={CY} r="16" fill="#fffcf8" />
          <Seed y="56">{mark.glyph}</Seed>
        </>
      ) : (
        <>
          <Path d="M50 70 L30 38 L70 38 Z" fill="#fffcf8" />
          <Seed y="56">{mark.glyph}</Seed>
        </>
      )}
    </Svg>
  );
}
