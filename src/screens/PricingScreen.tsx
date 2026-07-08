import React, { useState } from 'react';
import { FlatList, Platform, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { DrawerActions, useNavigation } from '@react-navigation/native';
import { DrawerNavigationProp } from '@react-navigation/drawer';
import { HeaderBar } from '../components/HeaderBar';
import { PricingCard } from '../components/PricingCard';
import { SectionHeader } from '../components/SectionHeader';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';
import { DrawerParamList } from '../navigation';
import { pricingPlans } from '../data/mockData';

export default function PricingScreen() {
  const navigation = useNavigation<DrawerNavigationProp<DrawerParamList, 'Pricing'>>();
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="dark" />
      <HeaderBar title="Pricing" onMenuPress={() => navigation.dispatch(DrawerActions.openDrawer())} />
      <FlatList
        data={pricingPlans}
        style={styles.listView}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View>
            <PricingCard plan={item} onSelect={() => setSelectedPlan(item.id)} />
            {selectedPlan === item.id ? <Text style={styles.selectedText}>Plan selected</Text> : null}
          </View>
        )}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        removeClippedSubviews={Platform.OS === 'android'}
        initialNumToRender={10}
        maxToRenderPerBatch={10}
        windowSize={5}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListHeaderComponent={
          <SectionHeader
            title="Flexible plans for every team"
            subtitle="Scale from startup to enterprise without losing momentum."
          />
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
    ...(Platform.OS === 'web' ? { overflow: 'hidden' as any, maxHeight: '100vh' as any } : {}),
  },
  listView: {
    flex: 1,
  },
  list: {
    padding: s(4),
    paddingBottom: s(8),
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.border,
  },
  selectedText: {
    marginTop: s(2),
    marginBottom: s(2),
    fontSize: s(3),
    lineHeight: s(3) * 1.4,
    fontWeight: '500',
    color: colors.accent,
    letterSpacing: 0.2,
    fontFamily: 'Inter-Medium',
  },
});
