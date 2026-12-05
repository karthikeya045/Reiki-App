import React, { useEffect, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import Slider from '@react-native-community/slider';
import { CountdownCircleTimer } from 'react-native-countdown-circle-timer';
import { useAudioPlayer } from 'expo-audio';
import { radius, space } from '../theme';
import { useColors, useStyles } from '../theme/useColors';
import { usePreferences } from '../context/PreferencesContext';
import { useI18n } from '../i18n';
import { Screen, TabTitle, PageScroll } from '../components/Screen';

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
    <Screen withHomeInset>
      <TabTitle kicker={t('kicker.practice')} title={t('title.timer')} />
      <PageScroll contentContainerStyle={styles.scroll}>
      <View style={styles.body}>
        <Text style={styles.progress}>
          {finished ? t('timer.complete') : `${t('timer.position')} ${positionIndex + 1} / ${positionCount}`}
        </Text>
        <CountdownCircleTimer
          key={`${roundKey}-${duration}`}
          isPlaying={running}
          duration={duration}
          colors={[colors.primary, colors.danger]}
          colorsTime={[duration, 0]}
          size={240}
          strokeWidth={12}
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
      </PageScroll>
    </Screen>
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
        minimumTrackTintColor={colors.primary}
        maximumTrackTintColor={colors.line}
        thumbTintColor={colors.accent}
      />
    </View>
  );
}

const makeStyles = (colors) => ({
  body: { alignItems: 'center', paddingHorizontal: space.md, width: '100%' },
  scroll: { paddingBottom: space.xl, alignItems: 'center' },
  progress: { color: colors.muted, marginBottom: space.md, fontWeight: '600' },
  clock: { fontSize: 48, fontWeight: '700', color: colors.primary },
  field: { width: '100%', marginTop: space.md },
  fieldHeader: { flexDirection: 'row', justifyContent: 'space-between' },
  fieldLabel: { color: colors.text, fontWeight: '600' },
  fieldValue: { color: colors.primary, fontWeight: '700' },
  actions: { flexDirection: 'row', gap: space.sm, marginTop: space.lg },
  primary: {
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    paddingVertical: 14,
    paddingHorizontal: space.lg,
  },
  primaryText: { color: colors.onPrimary, fontWeight: '700' },
  secondary: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.line,
    paddingVertical: 14,
    paddingHorizontal: space.lg,
  },
  secondaryText: { color: colors.text, fontWeight: '700' },
});
