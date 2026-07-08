import React, { useState } from 'react';
import { FlatList, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { DrawerActions, useNavigation } from '@react-navigation/native';
import { DrawerNavigationProp } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';
import { HeaderBar } from '../components/HeaderBar';
import { SectionHeader } from '../components/SectionHeader';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';
import { DrawerParamList } from '../navigation';
import { resources } from '../data/mockData';

export default function ResourcesScreen() {
  const navigation = useNavigation<DrawerNavigationProp<DrawerParamList, 'Resources'>>();
  const [selectedId, setSelectedId] = useState<string | null>(null);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="dark" />
      <HeaderBar title="Resources" onMenuPress={() => navigation.dispatch(DrawerActions.openDrawer())} />
      <FlatList
        data={resources}
        style={styles.listView}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={[styles.card, selectedId === item.id && styles.cardActive]}>
            <View style={styles.cardHeader}>
              <Ionicons name="document-text" size={s(6)} color={colors.accent} />
              <Text style={styles.cardTitle}>{item.title}</Text>
            </View>
            <Text style={styles.cardDescription}>{item.description}</Text>
            <View style={styles.cardFooter}>
              <Text style={styles.cardAction}>Open resource</Text>
              <Ionicons name="arrow-forward" size={s(4)} color={colors.textPrimary} />
            </View>
            <View style={styles.cardOverlay} pointerEvents="none" />
            <View style={styles.cardPressable}>
              <Pressable
                onPress={() => setSelectedId(item.id)}
                android_ripple={{ color: 'rgba(0,0,0,0.08)' }}
                style={({ pressed }) => [styles.cardFill, pressed && Platform.OS === 'ios' && { opacity: 0.7 }]}
              />
            </View>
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
            title="Resources built for scale"
            subtitle="Expert guides and playbooks to accelerate every team."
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
        shadowRadius: 6,
      },
      android: { elevation: 4 },
      default: {},
    }),
  },
  cardActive: {
    borderColor: colors.primary,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(3),
    marginBottom: s(2),
  },
  cardTitle: {
    fontSize: s(4),
    lineHeight: s(4) * 1.2,
    fontWeight: '600',
    color: colors.textPrimary,
    letterSpacing: -0.5,
    fontFamily: 'Inter-SemiBold',
  },
  cardDescription: {
    fontSize: s(3),
    lineHeight: s(3) * 1.4,
    fontWeight: '400',
    color: colors.textSecondary,
    letterSpacing: 0.2,
    fontFamily: 'Inter-Regular',
    marginBottom: s(3),
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardAction: {
    fontSize: s(3),
    lineHeight: s(3) * 1.4,
    fontWeight: '500',
    color: colors.accent,
    letterSpacing: 0.2,
    fontFamily: 'Inter-Medium',
  },
  cardOverlay: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: s(3),
  },
  cardPressable: {
    ...StyleSheet.absoluteFillObject,
  },
  cardFill: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: s(3),
  },
});
