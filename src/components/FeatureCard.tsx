import React from 'react';
import { MaterialIcons } from '@expo/vector-icons';
import { StyleSheet, Text, View, Platform } from 'react-native';
import { Feature } from '../types';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';

type FeatureCardProps = {
  item: Feature;
};

export function FeatureCard({ item }: FeatureCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.iconWrap}>
        <MaterialIcons name={item.icon as keyof typeof MaterialIcons.glyphMap} size={s(6)} color={colors.accent} />
      </View>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.description}>{item.description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: s(3),
    padding: s(4),
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    ...Platform.select({
      ios: {
        shadowColor: colors.shadowColor,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
      },
      android: { elevation: 4 },
      default: {},
    }),
  },
  iconWrap: {
    width: s(10),
    height: s(10),
    borderRadius: s(5),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primaryLight,
    marginBottom: s(3),
  },
  title: {
    fontSize: s(4),
    lineHeight: s(4) * 1.2,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: -0.5,
    fontFamily: 'Inter-Bold',
  },
  description: {
    marginTop: s(2),
    fontSize: s(3),
    lineHeight: s(3) * 1.4,
    fontWeight: '400',
    color: colors.textSecondary,
    letterSpacing: 0.2,
    fontFamily: 'Inter-Regular',
  },
});
