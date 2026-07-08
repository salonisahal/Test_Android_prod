import React from 'react';
import { Pressable, StyleSheet, Text, View, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';

type HeaderBarProps = {
  title: string;
  onMenuPress?: () => void;
};

export function HeaderBar({ title, onMenuPress }: HeaderBarProps) {
  return (
    <View style={styles.container}>
      {onMenuPress ? (
        <Pressable
          onPress={onMenuPress}
          android_ripple={{ color: 'rgba(0,0,0,0.08)' }}
          style={({ pressed }) => [styles.iconButton, pressed && Platform.OS === 'ios' && { opacity: 0.7 }]}
          hitSlop={{ top: s(2), bottom: s(2), left: s(2), right: s(2) }}
        >
          <Ionicons name="menu" size={s(6)} color={colors.textPrimary} />
        </Pressable>
      ) : (
        <View style={styles.iconSpacer} />
      )}
      <Text style={styles.title}>{title}</Text>
      <View style={styles.iconSpacer} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: s(4),
    paddingVertical: s(3),
    backgroundColor: colors.surface,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
    ...Platform.select({
      ios: {
        shadowColor: colors.shadowColor,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 6,
      },
      android: { elevation: 4 },
      default: {},
    }),
  },
  title: {
    fontSize: s(4),
    lineHeight: s(4) * 1.2,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: -0.5,
    fontFamily: 'Inter-Bold',
  },
  iconButton: {
    width: s(8),
    height: s(8),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: s(4),
  },
  iconSpacer: {
    width: s(8),
    height: s(8),
  },
});
