import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CATEGORIES } from '@/data/categories';
import { PRODUCTS } from '@/data/products';

const CAMPUS_ZONES = [
  {
    name: 'Student Union Counter',
    detail: 'Main pickup desk · Open 8:00 AM – 10:00 PM',
  },
  {
    name: 'North Quad & Academic Block',
    detail: 'Quick 10-min walk from lecture halls',
  },
  {
    name: 'Central Library Annex',
    detail: 'Popular for late-night study gear & snacks',
  },
];

export default function ExploreScreen() {
  const router = useRouter();
  const featuredProducts = PRODUCTS.slice(0, 4);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.heroCard}>
          <Text style={styles.heroBadge}>CAMPUS GUIDE</Text>
          <Text style={styles.heroTitle}>Explore CampusStore</Text>
          <Text style={styles.heroSubtitle}>
            Find pickup spots, store hours, and popular student essentials
            across campus.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Campus Pickup Spots</Text>
          {CAMPUS_ZONES.map((zone) => (
            <View key={zone.name} style={styles.zoneCard}>
              <Text style={styles.zoneName}>{zone.name}</Text>
              <Text style={styles.zoneDetail}>{zone.detail}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Featured Student Picks</Text>
          {featuredProducts.map((product) => {
            const category = CATEGORIES.find(
              (cat) => cat.id === product.categoryId
            );
            return (
              <Pressable
                key={product.id}
                style={({ pressed }) => [
                  styles.pickCard,
                  pressed && styles.pickCardPressed,
                ]}
                onPress={() =>
                  router.push({
                    pathname: '/category/[id]',
                    params: { id: product.categoryId },
                  })
                }
                accessibilityRole="button"
                accessibilityLabel={`Open ${category?.name ?? 'category'} for ${product.name}`}
              >
                <View style={styles.pickInfo}>
                  <Text style={styles.pickCategory}>
                    {category?.name ?? 'Campus'}
                  </Text>
                  <Text style={styles.pickName}>{product.name}</Text>
                  <Text style={styles.pickQty}>{product.quantity}</Text>
                </View>
                <View style={styles.pickPriceCol}>
                  <Text style={styles.pickPrice}>₹{product.price}</Text>
                  <Text style={styles.pickAction}>View →</Text>
                </View>
              </Pressable>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F4F6F9',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 96,
    gap: 20,
  },
  heroCard: {
    backgroundColor: '#1E3A5F',
    borderRadius: 20,
    padding: 20,
    gap: 8,
  },
  heroBadge: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FDE68A',
    letterSpacing: 0.8,
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  heroSubtitle: {
    fontSize: 13,
    lineHeight: 19,
    color: '#CBD5E1',
  },
  section: {
    gap: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0F172A',
  },
  zoneCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 4,
  },
  zoneName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1E3A5F',
  },
  zoneDetail: {
    fontSize: 13,
    color: '#475569',
  },
  pickCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  pickCardPressed: {
    opacity: 0.82,
  },
  pickInfo: {
    flex: 1,
    gap: 3,
  },
  pickCategory: {
    fontSize: 11,
    fontWeight: '700',
    color: '#D97706',
    textTransform: 'uppercase',
  },
  pickName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
  },
  pickQty: {
    fontSize: 12,
    color: '#64748B',
  },
  pickPriceCol: {
    alignItems: 'flex-end',
    gap: 4,
  },
  pickPrice: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1E3A5F',
  },
  pickAction: {
    fontSize: 12,
    fontWeight: '700',
    color: '#D97706',
  },
});
