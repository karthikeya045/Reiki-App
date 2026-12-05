import React from 'react';
import { View } from 'react-native';
import Svg, { Circle, Ellipse, Path, Text as SvgText } from 'react-native-svg';
import { radius, space } from '../theme';
import { useColors, useStyles } from '../theme/useColors';

const frontMarks = [
  [1, 100, 20],
  [2, 100, 50],
  [3, 70, 50],
  [4, 132, 58],
  [5, 100, 94],
  [6, 100, 136],
  [7, 100, 166],
  [8, 100, 192],
  [9, 100, 218],
  [10, 58, 116],
  [11, 78, 338],
  [12, 68, 424],
];

const backMarks = [
  [13, 100, 50],
  [14, 100, 90],
  [15, 100, 132],
  [16, 100, 168],
  [17, 100, 200],
  [18, 100, 230],
  [19, 146, 246],
  [20, 122, 338],
  [21, 124, 372],
  [22, 126, 404],
  [23, 132, 428],
  [24, 54, 108],
];

const frontPairs = [[142, 116], [122, 338], [134, 424]];
const backPairs = [[54, 246], [78, 338], [76, 372], [74, 404], [66, 428]];

function Body({ colors }) {
  const stroke = colors.primary;
  return (
    <>
      <Ellipse cx="100" cy="52" rx="26" ry="30" fill={colors.surface} stroke={stroke} strokeWidth="2.4" />
      <Path
        d="M78 98 C58 112 56 160 62 206 C68 246 80 262 100 266 C120 262 132 246 138 206 C144 160 142 112 122 98 Q100 90 78 98 Z"
        fill={colors.primarySoft}
        stroke={stroke}
        strokeWidth="2.4"
      />
      <Path d="M76 112 C46 138 38 190 54 236" fill="none" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" />
      <Path d="M124 112 C154 138 162 190 146 236" fill="none" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" />
      <Path d="M88 260 C82 320 76 380 72 412" fill="none" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" />
      <Path d="M112 260 C118 320 124 380 128 412" fill="none" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" />
      <Ellipse cx="66" cy="422" rx="16" ry="7" fill={colors.surface} stroke={stroke} strokeWidth="2.2" />
      <Ellipse cx="134" cy="422" rx="16" ry="7" fill={colors.surface} stroke={stroke} strokeWidth="2.2" />
    </>
  );
}

function Dots({ points, colors }) {
  return points.map(([x, y]) => (
    <Circle key={`${x}-${y}`} cx={x} cy={y} r="5" fill={colors.primary} />
  ));
}

function Marks({ marks, active, colors }) {
  return marks.map(([number, x, y]) => {
    const on = number === active;
    return (
      <React.Fragment key={number}>
        <Circle cx={x} cy={y} r="11" fill={on ? colors.accent : colors.primary} />
        <SvgText
          x={x}
          y={y + 4}
          fill={colors.onPrimary}
          fontSize="11"
          fontWeight="700"
          textAnchor="middle"
        >
          {number}
        </SvgText>
      </React.Fragment>
    );
  });
}

export function PositionDiagram({ side, activeNumber }) {
  const back = side === 'Back';
  const colors = useColors();
  const styles = useStyles(makeStyles);
  return (
    <View style={styles.frame}>
      <Svg width="100%" height={360} viewBox="0 0 200 450">
        <Body colors={colors} />
        <Dots points={back ? backPairs : frontPairs} colors={colors} />
        <Marks marks={back ? backMarks : frontMarks} active={activeNumber} colors={colors} />
      </Svg>
    </View>
  );
}

const makeStyles = (colors) => ({
  frame: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.line,
    paddingVertical: space.sm,
    marginBottom: space.sm,
  },
});
