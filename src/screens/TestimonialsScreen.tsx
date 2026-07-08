import React, { useState } from 'react';
import { FlatList, Platform, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { DrawerActions, useNavigation } from '@react-navigation/native';
import { DrawerNavigationProp } from '@react-navigation/drawer';
import { HeaderBar } from '../components/HeaderBar';
import { SectionHeader } from '../components/SectionHeader';
import { TestimonialCard } from '../components/TestimonialCard';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';
import { DrawerParamList } from '../navigation';
import { testimonials } from '../data/mockData';

export default function TestimonialsScreen() {
  const navigation = useNavigation<DrawerNavigationProp<DrawerParamList, 'Testimonials'>>();
  const [currentIndex, setCurrentIndex] = useState(0);

  const onScrollEnd = (event: any) => {
    const width = event.nativeEvent.layoutMeasurement.width;
    const offset = event.nativeEvent.contentOffset.x;
    const index = Math.round(offset / width);
    setCurrentIndex(index);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="dark" />
      <HeaderBar title="Testimonials" onMenuPress={() => navigation.dispatch(DrawerActions.openDrawer())} />
      <View style={styles.content}>
        <SectionHeader
          title="Trusted by modern teams"
          subtitle="Swipe through real feedback from premium SaaS leaders."
        />
        <FlatList
          data={testimonials}
          style={styles.listView}
          keyExtractor={(item) => item.id}
          horizontal
          renderItem={({ item }) => <TestimonialCard item={item} />}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.list}
          onMomentumScrollEnd={onScrollEnd}
          directionalLockEnabled
          decelerationRate="fast"
          pagingEnabled
          removeClippedSubviews={Platform.OS === 'android'}
          initialNumToRender={10}
          maxToRenderPerBatch={10}
          windowSize={5}
        />
        <View style={styles.paginationRow}>
          {testimonials.map((item, index) => (
            <View
              key={item.id}
              style={[styles.dot, currentIndex === index && styles.dotActive]}
            />
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
    ...(Platform.OS === 'web' ? { overflow: 'hidden' as any, maxHeight: '100vh' as any } : {}),
  },
  content: {
    flex: 1,
    padding: s(4),
    gap: s(4),
  },
  listView: {
    height: s(64),
  },
  list: {
    gap: s(4),
    paddingRight: s(4),
  },
  paginationRow: {
    flexDirection: 'row',
    gap: s(2),
  },
  dot: {
    width: s(2),
    height: s(2),
    borderRadius: s(1),
    backgroundColor: colors.border,
  },
  dotActive: {
    width: s(4),
    backgroundColor: colors.primary,
  },
});
