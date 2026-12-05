import React, { useState } from 'react';
import { Pressable, Share, Text, TextInput, View } from 'react-native';
import { radius, space } from '../theme';
import { useColors, useStyles } from '../theme/useColors';
import { useFriends } from '../context/FriendsContext';
import { useI18n } from '../i18n';
import { PageScroll, Screen, SectionLabel, TabTitle } from '../components/Screen';

export function FriendsScreen() {
  const { friends, count, invite, remove } = useFriends();
  const { t } = useI18n();
  const colors = useColors();
  const styles = useStyles(makeStyles);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  async function onInvite() {
    const result = invite(name, email);
    if (!result.ok) {
      setNotice('');
      setError(t(result.message));
      return;
    }
    setName('');
    setEmail('');
    setError('');
    const note = t('friends.note').replace('{name}', result.friend.name);
    const shared = await shareInvite(note);
    setNotice(t(shared === 'shared' ? 'friends.shared' : shared === 'copied' ? 'friends.copied' : 'friends.saved'));
  }

  return (
    <Screen withHomeInset>
      <TabTitle kicker={t('kicker.practice')} title={t('title.friends')} />
      <PageScroll contentContainerStyle={styles.page}>
        <View style={styles.countCard}>
          <Text style={styles.count}>{count}</Text>
          <Text style={styles.countLabel}>
            {count === 1 ? t('friends.one') : t('friends.many')}
          </Text>
        </View>

        <SectionLabel>{t('friends.inviteTitle')}</SectionLabel>
        <View style={styles.card}>
          <Text style={styles.detail}>{t('friends.inviteDetail')}</Text>
          <TextInput
            value={name}
            onChangeText={(value) => {
              setName(value);
              setError('');
              setNotice('');
            }}
            placeholder={t('friends.name')}
            placeholderTextColor={colors.muted}
            style={styles.input}
            accessibilityLabel={t('friends.name')}
            autoCorrect={false}
          />
          <TextInput
            value={email}
            onChangeText={(value) => {
              setEmail(value);
              setError('');
              setNotice('');
            }}
            placeholder={t('friends.email')}
            placeholderTextColor={colors.muted}
            style={styles.input}
            accessibilityLabel={t('friends.email')}
            autoCapitalize="none"
            autoCorrect={false}
            keyboardType="email-address"
          />
          {error ? <Text style={styles.error}>{error}</Text> : null}
          {notice ? <Text style={styles.notice}>{notice}</Text> : null}
          <Pressable accessibilityRole="button" onPress={onInvite} style={styles.invite}>
            <Text style={styles.inviteText}>{t('friends.invite')}</Text>
          </Pressable>
        </View>

        <SectionLabel>{t('friends.list')}</SectionLabel>
        {friends.length === 0 ? (
          <Text style={styles.empty}>{t('friends.empty')}</Text>
        ) : (
          friends.map((friend) => (
            <View key={friend.id} style={styles.friend}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{friend.name.slice(0, 1).toUpperCase()}</Text>
              </View>
              <View style={styles.friendCopy}>
                <Text style={styles.friendName}>{friend.name}</Text>
                <Text style={styles.friendEmail}>{friend.email}</Text>
                <Text style={styles.connected}>{t('friends.connected')}</Text>
              </View>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`${t('friends.remove')} ${friend.name}`}
                onPress={() => remove(friend.id)}
                style={styles.remove}
              >
                <Text style={styles.removeText}>{t('friends.remove')}</Text>
              </Pressable>
            </View>
          ))
        )}
      </PageScroll>
    </Screen>
  );
}

async function shareInvite(note) {
  try {
    const result = await Share.share({ message: note });
    if (result?.action === Share.sharedAction) return 'shared';
    if (result?.action === Share.dismissedAction) return 'saved';
  } catch {
    // Web can reject the share sheet. The invite is already on the list.
  }
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(note);
      return 'copied';
    }
  } catch {
    // Clipboard permission can be declined. The friend still stays connected.
  }
  return 'saved';
}

const makeStyles = (colors) => ({
  page: { paddingBottom: 120 },
  countCard: {
    marginHorizontal: space.md,
    marginBottom: space.sm,
    paddingVertical: space.lg,
    borderRadius: radius.lg,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
  },
  count: {
    color: colors.primary,
    fontSize: 48,
    fontWeight: '700',
    lineHeight: 64,
  },
  countLabel: {
    marginTop: 4,
    color: colors.text,
    fontSize: 16,
    fontWeight: '700',
  },
  card: {
    marginHorizontal: space.md,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.line,
    padding: space.md,
    gap: space.sm,
  },
  detail: { color: colors.muted, lineHeight: 20 },
  input: {
    backgroundColor: colors.background,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.line,
    paddingHorizontal: space.md,
    paddingVertical: 12,
    color: colors.text,
    fontSize: 16,
  },
  error: { color: colors.danger, lineHeight: 20 },
  notice: { color: colors.primary, lineHeight: 20 },
  invite: {
    marginTop: space.xs,
    alignItems: 'center',
    borderRadius: radius.sm,
    backgroundColor: colors.primary,
    paddingVertical: 12,
  },
  inviteText: { color: colors.onPrimary, fontWeight: '700', fontSize: 16 },
  empty: {
    marginHorizontal: space.md,
    color: colors.muted,
    lineHeight: 20,
  },
  friend: {
    marginHorizontal: space.md,
    marginBottom: space.sm,
    padding: space.sm,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: colors.primary, fontWeight: '700', fontSize: 18 },
  friendCopy: { flex: 1 },
  friendName: { color: colors.text, fontWeight: '700', fontSize: 16 },
  friendEmail: { color: colors.muted, marginTop: 2 },
  connected: { color: colors.primary, marginTop: 2, fontWeight: '700', fontSize: 13 },
  remove: { paddingHorizontal: space.sm, paddingVertical: space.xs },
  removeText: { color: colors.danger, fontWeight: '700' },
});
