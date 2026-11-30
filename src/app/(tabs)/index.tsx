import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CategoryCard } from '@/components/CategoryCard';
import { CATEGORIES, Category } from '@/data/categories';
import { PRODUCTS } from '@/data/products';

const QUICK_TAGS = [
  'Notebook',
  'Snacks',
  'Lamp',
  'Flask',
  'USB',
  'Towel',
];

export default function HomeScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();

  const trimmedQuery = searchQuery.trim();
  const normalizedQuery = trimmedQuery.toLowerCase();

  const matchingProducts =
    normalizedQuery.length > 0
      ? PRODUCTS.filter((product) =>
          product.name.toLowerCase().includes(normalizedQuery)
        ).slice(0, 4)
      : [];

  const handleCategoryPress = (category: Category) => {
    router.push({
      pathname: '/category/[id]',
      params: { id: category.id },
    });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Header */}
        <View style={styles.header}>
          <View style={styles.statusRow}>
            <View style={styles.openPill}>
              <View style={styles.openDot} />
              <Text style={styles.openPillText}>Open · Until 10:00 PM</Text>
            </View>
            <View style={styles.locationBadge}>
              <Text style={styles.locationText}>North Quad</Text>
            </View>
          </View>

          <View style={styles.brandBlock}>
            <Text style={styles.appName}>CampusStore</Text>
            <Text style={styles.tagline}>
              Ready for your next class · Student Union Pickup
            </Text>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{CATEGORIES.length}</Text>
              <Text style={styles.statLabel}>Categories</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{PRODUCTS.length}</Text>
              <Text style={styles.statLabel}>Essentials</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>₹0</Text>
              <Text style={styles.statLabel}>Pickup Fee</Text>
            </View>
          </View>
        </View>

        {/* Controlled Search Input + Quick Results */}
        <View style={styles.searchContainer}>
          <Text style={styles.searchLabel}>Find campus essentials</Text>
          <View style={styles.searchInputRow}>
            <TextInput
              style={styles.searchInput}
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Search notebooks, snacks, bottles, USB..."
              placeholderTextColor="#64748B"
              accessibilityLabel="Search campus essentials"
            />
            {searchQuery.length > 0 && (
              <Pressable
                style={({ pressed }) => [
                  styles.clearButton,
                  pressed && styles.clearButtonPressed,
                ]}
                onPress={() => setSearchQuery('')}
                accessibilityRole="button"
                accessibilityLabel="Clear search query"
              >
                <Text style={styles.clearButtonText}>Clear</Text>
              </Pressable>
            )}
          </View>

          {trimmedQuery.length > 0 && (
            <View style={styles.searchResultsBox}>
              <Text style={styles.searchPreview}>
                Searching for:{' '}
                <Text style={styles.searchPreviewQuery}>{trimmedQuery}</Text>
              </Text>
              {matchingProducts.length > 0 ? (
                <View style={styles.matchList}>
                  {matchingProducts.map((product) => (
                    <Pressable
                      key={product.id}
                      style={({ pressed }) => [
                        styles.matchRow,
                        pressed && styles.matchRowPressed,
                      ]}
                      onPress={() =>
                        router.push({
                          pathname: '/category/[id]',
                          params: { id: product.categoryId },
                        })
                      }
                    >
                      <Text style={styles.matchName} numberOfLines={1}>
                        {product.name}
                      </Text>
                      <Text style={styles.matchPrice}>₹{product.price} →</Text>
                    </Pressable>
                  ))}
                </View>
              ) : (
                <Text style={styles.noMatchText}>
                  No quick matches found — browse all categories below.
                </Text>
              )}
            </View>
          )}
        </View>

        {/* Quick Search Chips */}
        <View style={styles.chipsSection}>
          <Text style={styles.chipsHeading}>Quick Picks</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chipsRow}
          >
            {QUICK_TAGS.map((tag) => {
              const isActive = normalizedQuery === tag.toLowerCase();
              return (
                <Pressable
                  key={tag}
                  style={({ pressed }) => [
                    styles.chip,
                    isActive && styles.chipActive,
                    pressed && styles.chipPressed,
                  ]}
                  onPress={() => setSearchQuery(isActive ? '' : tag)}
                >
                  <Text
                    style={[styles.chipText, isActive && styles.chipTextActive]}
                  >
                    {tag}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>

        {/* Shop by Category 2-column data-driven grid */}
        <View style={styles.sectionContainer}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Shop by Category</Text>
            <Text style={styles.sectionBadge}>{CATEGORIES.length} aisles</Text>
          </View>
          <Text style={styles.sectionIntro}>
            Tap any aisle to browse stocked campus essentials.
          </Text>

          <View style={styles.categoryGrid}>
            {CATEGORIES.map((category) => {
              const count = PRODUCTS.filter(
                (item) => item.categoryId === category.id
              ).length;
              return (
                <CategoryCard
                  key={category.id}
                  category={category}
                  itemCount={count}
                  onPress={handleCategoryPress}
                />
              );
            })}
          </View>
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
    gap: 18,
  },
  header: {
    backgroundColor: '#1E3A5F',
    borderRadius: 20,
    padding: 18,
    gap: 14,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.14,
    shadowRadius: 12,
    elevation: 4,
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  openPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.14)',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  openDot: {
    width: 7,
    height: 7,
    borderRadius: 999,
    backgroundColor: '#4ADE80',
  },
  openPillText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#F8FAFC',
  },
  locationBadge: {
    backgroundColor: '#D97706',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  locationText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.3,
  },
  brandBlock: {
    gap: 4,
  },
  appName: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.3,
  },
  tagline: {
    fontSize: 13,
    fontWeight: '500',
    color: '#CBD5E1',
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: 'rgba(15, 23, 42, 0.25)',
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 8,
  },
  statItem: {
    alignItems: 'center',
    gap: 2,
  },
  statValue: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FDE68A',
  },
  statLabel: {
    fontSize: 11,
    color: '#CBD5E1',
  },
  statDivider: {
    width: 1,
    height: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.16)',
  },
  searchContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 8,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 1,
  },
  searchLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1E3A5F',
  },
  searchInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  searchInput: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontSize: 15,
    color: '#0F172A',
  },
  clearButton: {
    backgroundColor: '#E2E8F0',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 11,
  },
  clearButtonPressed: {
    opacity: 0.75,
  },
  clearButtonText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1E3A5F',
  },
  searchResultsBox: {
    marginTop: 4,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    gap: 8,
  },
  searchPreview: {
    fontSize: 12,
    color: '#475569',
  },
  searchPreviewQuery: {
    fontWeight: '700',
    color: '#1E3A5F',
  },
  matchList: {
    gap: 6,
  },
  matchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 9,
  },
  matchRowPressed: {
    backgroundColor: '#E2E8F0',
  },
  matchName: {
    flex: 1,
    fontSize: 13,
    fontWeight: '600',
    color: '#0F172A',
    marginRight: 8,
  },
  matchPrice: {
    fontSize: 13,
    fontWeight: '700',
    color: '#D97706',
  },
  noMatchText: {
    fontSize: 12,
    color: '#64748B',
  },
  chipsSection: {
    gap: 8,
  },
  chipsHeading: {
    fontSize: 13,
    fontWeight: '700',
    color: '#475569',
  },
  chipsRow: {
    gap: 8,
  },
  chip: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  chipActive: {
    backgroundColor: '#1E3A5F',
    borderColor: '#1E3A5F',
  },
  chipPressed: {
    opacity: 0.78,
  },
  chipText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1E3A5F',
  },
  chipTextActive: {
    color: '#FFFFFF',
  },
  sectionContainer: {
    gap: 8,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0F172A',
  },
  sectionBadge: {
    fontSize: 12,
    fontWeight: '700',
    color: '#D97706',
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  sectionIntro: {
    fontSize: 13,
    lineHeight: 19,
    color: '#475569',
    marginBottom: 4,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 12,
  },
});
