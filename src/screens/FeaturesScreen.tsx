import React, { useEffect, useMemo, useState } from 'react';
import { FlatList, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';
import { StatusBar } from 'expo-status-bar';
import { DrawerActions, useNavigation } from '@react-navigation/native';
import { DrawerNavigationProp } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';
import { FeatureCard } from '../components/FeatureCard';
import { HeaderBar } from '../components/HeaderBar';
import { PrimaryButton } from '../components/PrimaryButton';
import { SectionHeader } from '../components/SectionHeader';
import { TestimonialCard } from '../components/TestimonialCard';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';
import { DrawerParamList } from '../navigation';
import { features, testimonials } from '../data/mockData';

const collaborationCards = [
  { id: 'collab-1', title: 'Unified dashboards' },
  { id: 'collab-2', title: 'Smart alerts' },
  { id: 'collab-3', title: 'Pipeline health' },
  { id: 'collab-4', title: 'Conversion boosts' },
];

export default function FeaturesScreen() {
  const navigation = useNavigation<DrawerNavigationProp<DrawerParamList, 'Features'>>();
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  const fadeValue = useSharedValue(0);
  const slideValue = useSharedValue(24);
  const floatValue = useSharedValue(0);

  useEffect(() => {
    fadeValue.value = withTiming(1, { duration: 600 });
    slideValue.value = withTiming(0, { duration: 600 });
    floatValue.value = withRepeat(withTiming(1, { duration: 2400 }), -1, true);
  }, [fadeValue, slideValue, floatValue]);

  const heroStyle = useAnimatedStyle(() => ({
    opacity: fadeValue.value,
    transform: [{ translateY: slideValue.value }],
  }));

  const floatOffset = s(2);
  const floatStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: floatValue.value ? -floatOffset : floatOffset }],
  }));


  const pagination = useMemo(() => testimonials.map((item) => item.id), []);

  const onTestimonialScrollEnd = (event: any) => {
    const width = event.nativeEvent.layoutMeasurement.width;
    const offset = event.nativeEvent.contentOffset.x;
    const index = Math.round(offset / width);
    setTestimonialIndex(index);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="dark" />
      <HeaderBar title="Circle" onMenuPress={() => navigation.dispatch(DrawerActions.openDrawer())} />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View style={[styles.hero, heroStyle]}>
          <Text style={styles.heroTitle}>
            A powerful online engagement tool that's intuitive and simple to use.
          </Text>
          <Text style={styles.heroSubtitle}>
            With stellar one-click reports and unmatched support, see how Circle can make a difference in your business.
          </Text>
          <PrimaryButton
            label="Get Started Free"
            onPress={() => navigation.navigate('Pricing')}
            style={styles.heroButton}
          />
        </Animated.View>

        <View style={styles.section}>
          <SectionHeader
            title="Collaboration snapshots"
            subtitle="Powerful visuals that keep every team aligned."
          />
          <ScrollView
            horizontal
            directionalLockEnabled
            decelerationRate="fast"
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalList}
          >
            {collaborationCards.map((card) => (
              <Animated.View key={card.id} style={[styles.collabCard, floatStyle]}>
                <View style={styles.imagePlaceholder}>
                  <Ionicons name="image-outline" size={s(6)} color={colors.textDisabled} />
                </View>
                <Text style={styles.collabTitle}>{card.title}</Text>
              </Animated.View>
            ))}
          </ScrollView>
        </View>

        <View style={styles.section}>
          <SectionHeader
            title="Features built for enterprise speed"
            subtitle="Modern analytics, community tools, and automation in one premium stack."
          />
          <View style={styles.featureGrid}>
            {features.slice(0, 3).map((item) => (
              <FeatureCard key={item.id} item={item} />
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <SectionHeader
            title="What leaders say"
            subtitle="Swipe through real stories from high-growth teams."
          />
          <FlatList
            data={testimonials}
            style={styles.testimonialListView}
            keyExtractor={(item) => item.id}
            horizontal
            renderItem={({ item }) => <TestimonialCard item={item} />}
            contentContainerStyle={styles.testimonialList}
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={onTestimonialScrollEnd}
            directionalLockEnabled
            decelerationRate="fast"
            pagingEnabled
            removeClippedSubviews={Platform.OS === 'android'}
            initialNumToRender={10}
            maxToRenderPerBatch={10}
            windowSize={5}
          />
          <View style={styles.paginationRow}>
            {pagination.map((id, index) => (
              <View
                key={id}
                style={[styles.paginationDot, testimonialIndex === index && styles.paginationDotActive]}
              />
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <SectionHeader
            title="Ready to scale your engagement?"
            subtitle="Choose a plan that grows with your business."
          />
          <PrimaryButton label="View Pricing" onPress={() => navigation.navigate('Pricing')} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
    ...(Platform.OS === 'web' ? { overflow: 'hidden' as any, maxHeight: '100vh' as any } : {}),
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: s(4),
    paddingBottom: s(8),
    gap: s(6),
  },
  hero: {
    gap: s(3),
  },
  heroTitle: {
    fontSize: s(6),
    lineHeight: s(6) * 1.2,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: -0.5,
    fontFamily: 'Inter-Bold',
  },
  heroSubtitle: {
    fontSize: s(3),
    lineHeight: s(3) * 1.4,
    fontWeight: '400',
    color: colors.textSecondary,
    letterSpacing: 0.2,
    fontFamily: 'Inter-Regular',
  },
  heroButton: {
    alignSelf: 'flex-start',
  },
  section: {
    gap: s(4),
  },
  horizontalList: {
    gap: s(4),
  },
  collabCard: {
    width: s(48),
    backgroundColor: colors.card,
    borderRadius: s(3),
    padding: s(4),
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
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
  imagePlaceholder: {
    height: s(24),
    borderRadius: s(3),
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: s(3),
  },
  collabTitle: {
    fontSize: s(4),
    lineHeight: s(4) * 1.2,
    fontWeight: '600',
    color: colors.textPrimary,
    letterSpacing: -0.5,
    fontFamily: 'Inter-SemiBold',
  },
  featureGrid: {
    gap: s(3),
  },
  testimonialListView: {
    height: s(64),
  },
  testimonialList: {
    gap: s(4),
    paddingRight: s(4),
  },
  paginationRow: {
    flexDirection: 'row',
    gap: s(2),
  },
  paginationDot: {
    width: s(2),
    height: s(2),
    borderRadius: s(1),
    backgroundColor: colors.border,
  },
  paginationDotActive: {
    backgroundColor: colors.accent,
    width: s(4),
  },
});
