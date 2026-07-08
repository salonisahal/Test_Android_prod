import React from 'react';
import { StyleSheet, Text, View, Platform } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { PricingPlan } from '../types';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';
import { PrimaryButton } from './PrimaryButton';

type PricingCardProps = {
  plan: PricingPlan;
  onSelect: () => void;
};

export function PricingCard({ plan, onSelect }: PricingCardProps) {
  return (
    <View style={[styles.card, plan.highlighted && styles.highlighted]}>
      <Text style={styles.name}>{plan.name}</Text>
      <Text style={styles.price}>{plan.price}</Text>
      <View style={styles.featureList}>
        {plan.features.map((feature) => (
          <View key={feature} style={styles.featureRow}>
            <MaterialIcons name="check-circle" size={s(4)} color={colors.accent} />
            <Text style={styles.featureText}>{feature}</Text>
          </View>
        ))}
      </View>
      <PrimaryButton label={plan.highlighted ? 'Choose Professional' : 'Select Plan'} onPress={onSelect} />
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
    marginBottom: s(4),
    ...Platform.select({
      ios: {
        shadowColor: colors.shadowColor,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
      },
      android: { elevation: 6 },
      default: {},
    }),
  },
  highlighted: {
    borderColor: colors.accent,
    backgroundColor: colors.primaryLight,
  },
  name: {
    fontSize: s(4),
    lineHeight: s(4) * 1.2,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: -0.5,
    fontFamily: 'Inter-Bold',
  },
  price: {
    marginTop: s(2),
    fontSize: s(4),
    lineHeight: s(4) * 1.2,
    fontWeight: '600',
    color: colors.textPrimary,
    letterSpacing: -0.5,
    fontFamily: 'Inter-SemiBold',
  },
  featureList: {
    marginTop: s(3),
    marginBottom: s(3),
    gap: s(2),
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(2),
  },
  featureText: {
    fontSize: s(3),
    lineHeight: s(3) * 1.4,
    fontWeight: '400',
    color: colors.textSecondary,
    letterSpacing: 0.2,
    fontFamily: 'Inter-Regular',
  },
});
