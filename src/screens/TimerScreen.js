import React, { useEffect, useRef, useState } from 'react';
import { Animated, Easing, Pressable, Text, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import Slider from '@react-native-community/slider';
import { CountdownCircleTimer } from 'react-native-countdown-circle-timer';
import { useAudioPlayer } from 'expo-audio';
import { font, panel, radius, space } from '../theme';
import { useColors, useStyles } from '../theme/useColors';
import { usePreferences } from '../context/PreferencesContext';
import { useI18n } from '../i18n';
import { Screen, TabTitle } from '../components/Screen';

const bell = require('../../assets/audio/bellsound.mp3');

function formatClock(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export function TimerScreen() {
  const player = useAudioPlayer(bell);
  const { bellEnabled, defaultMinutes, defaultPositions } = usePreferences();
  const { t } = useI18n();
  const colors = useColors();
  const styles = useStyles(makeStyles);
  const [minutes, setMinutes] = useState(defaultMinutes);
  const [positionCount, setPositionCount] = useState(defaultPositions);
  const [positionIndex, setPositionIndex] = useState(0);
  const [running, setRunning] = useState(false);
  const [roundKey, setRoundKey] = useState(0);
  const [finished, setFinished] = useState(false);
  const [clockSize, setClockSize] = useState(200);

  useEffect(() => {
    if (running) return;
    setMinutes(defaultMinutes);
    setPositionCount(defaultPositions);
  }, [defaultMinutes, defaultPositions]);

  const duration = minutes * 60;

  const playBell = () => {
    if (!bellEnabled) return;
    player.seekTo(0);
    player.play();
  };

  const reset = () => {
    setRunning(false);
    setFinished(false);
    setPositionIndex(0);
    setRoundKey((key) => key + 1);
  };

  return (
    <Screen withHomeInset style={styles.ground}>
      <TabTitle kicker={t('kicker.practice')} title={t('title.timer')} />
      <View style={styles.fit}>
        <Text style={styles.progress}>
          {finished ? t('timer.complete') : `${t('timer.position')} ${positionIndex + 1} / ${positionCount}`}
        </Text>
        <View
          style={styles.clockSlot}
          onLayout={(event) => {
            const { width, height } = event.nativeEvent.layout;
            const next = Math.max(128, Math.min(width, height) - 16);
            const stepped = Math.round(next / 4) * 4;
            setClockSize((current) => (Math.abs(current - stepped) < 4 ? current : stepped));
          }}
        >
        <PracticeClock running={running} size={clockSize}>
          <CountdownCircleTimer
            key={`${roundKey}-${duration}`}
            isPlaying={running}
            duration={duration}
            colors={[colors.timerInk, colors.accent]}
            colorsTime={[duration, 0]}
            trailColor={colors.timerTrack}
            size={Math.max(96, clockSize - 56)}
            strokeWidth={8}
            onComplete={() => {
              playBell();
              if (positionIndex + 1 >= positionCount) {
                setRunning(false);
                setFinished(true);
                return { shouldRepeat: false };
              }
              setPositionIndex((index) => index + 1);
              setRoundKey((key) => key + 1);
              return { shouldRepeat: false };
            }}
          >
            {({ remainingTime }) => <Text style={styles.clock}>{formatClock(remainingTime)}</Text>}
          </CountdownCircleTimer>
        </PracticeClock>
        </View>

        <Field
          label={t('timer.minutes')}
          value={minutes}
          minimum={1}
          maximum={15}
          disabled={running}
          onChange={setMinutes}
        />
        <Field
          label={t('timer.count')}
          value={positionCount}
          minimum={1}
          maximum={24}
          disabled={running}
          onChange={setPositionCount}
        />

        <View style={styles.actions}>
          <Pressable
            accessibilityRole="button"
            onPress={() => {
              if (running) {
                setRunning(false);
                return;
              }
              if (finished) {
                setFinished(false);
                setPositionIndex(0);
                setRoundKey((key) => key + 1);
              }
              setRunning(true);
            }}
            style={styles.primary}
          >
            <Text style={styles.primaryText}>{running ? t('timer.pause') : t('timer.start')}</Text>
          </Pressable>
          <Pressable accessibilityRole="button" onPress={reset} style={styles.secondary}>
            <Text style={styles.secondaryText}>{t('timer.reset')}</Text>
          </Pressable>
        </View>
      </View>
    </Screen>
  );
}

function PracticeClock({ running, size, children }) {
  const colors = useColors();
  const styles = useStyles(makeStyles);
  const breath = useRef(new Animated.Value(0)).current;
  const spin = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    breath.setValue(0);
    spin.setValue(0);
    if (!running) return undefined;
    const breathLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(breath, {
          toValue: 1,
          duration: 4200,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(breath, {
          toValue: 0,
          duration: 4200,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ]),
    );
    const spinLoop = Animated.loop(
      Animated.timing(spin, {
        toValue: 1,
        duration: 18000,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    );
    breathLoop.start();
    spinLoop.start();
    return () => {
      breathLoop.stop();
      spinLoop.stop();
    };
  }, [breath, running, spin]);

  const scale = breath.interpolate({ inputRange: [0, 1], outputRange: [1, 1.07] });
  const haloOpacity = breath.interpolate({ inputRange: [0, 1], outputRange: [0.35, 0.85] });
  const rotate = spin.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });

  const disc = Math.round(size * 0.78);

  return (
    <View style={[styles.stage, { width: size, height: size }]}>
      <Animated.View
        style={[
          styles.halo,
          {
            width: disc,
            height: disc,
            borderRadius: disc / 2,
            opacity: running ? haloOpacity : 0.45,
            transform: [{ scale: running ? scale : 1 }],
          },
        ]}
      />
      <Animated.View style={[styles.orbit, { width: size, height: size, transform: [{ rotate }] }]}>
        <Svg width={size} height={size}>
          <Circle
            cx={size / 2}
            cy={size / 2}
            r={size / 2 - 6}
            stroke={colors.timerInk}
            strokeWidth={2}
            fill="none"
            strokeDasharray="8 18"
            strokeLinecap="round"
          />
        </Svg>
      </Animated.View>
      <View style={[styles.disc, { width: disc, height: disc, borderRadius: disc / 2 }]}>{children}</View>
    </View>
  );
}

function Field({ label, value, minimum, maximum, disabled, onChange }) {
  const colors = useColors();
  const styles = useStyles(makeStyles);
  return (
    <View style={styles.field}>
      <View style={styles.fieldHeader}>
        <Text style={styles.fieldLabel}>{label}</Text>
        <Text style={styles.fieldValue}>{value}</Text>
      </View>
      <Slider
        disabled={disabled}
        value={value}
        minimumValue={minimum}
        maximumValue={maximum}
        step={1}
        onValueChange={onChange}
        minimumTrackTintColor={colors.timerInk}
        maximumTrackTintColor={colors.line}
        thumbTintColor={colors.accent}
      />
    </View>
  );
}

const makeStyles = (colors) => ({
  ground: { backgroundColor: colors.timerGround },
  fit: {
    flex: 1,
    minHeight: 0,
    width: '100%',
    paddingHorizontal: space.md,
    paddingBottom: space.sm,
    alignItems: 'center',
  },
  progress: { color: colors.timerInk, marginBottom: space.xs, fontWeight: '700', letterSpacing: 0.4, fontFamily: font.text },
  clockSlot: {
    flex: 1,
    minHeight: 0,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  stage: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  halo: {
    position: 'absolute',
    backgroundColor: colors.timerSoft,
  },
  orbit: {
    position: 'absolute',
  },
  disc: {
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    ...panel(colors),
  },
  clock: { fontSize: 44, fontWeight: '700', color: colors.timerInk, fontFamily: font.display },
  field: { ...panel(colors), width: '100%', marginTop: space.sm, paddingHorizontal: space.md, paddingVertical: space.xs },
  fieldHeader: { flexDirection: 'row', justifyContent: 'space-between' },
  fieldLabel: { color: colors.text, fontWeight: '600' },
  fieldValue: { color: colors.timerInk, fontWeight: '700' },
  actions: { flexDirection: 'row', gap: space.sm, marginTop: space.sm },
  primary: {
    backgroundColor: colors.primary,
    borderRadius: radius.lg,
    paddingVertical: 12,
    paddingHorizontal: space.lg,
  },
  primaryText: { color: colors.onPrimary, fontWeight: '700', fontFamily: font.text },
  secondary: {
    ...panel(colors),
    paddingVertical: 12,
    paddingHorizontal: space.lg,
  },
  secondaryText: { color: colors.text, fontWeight: '700' },
});
