import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ProductCard } from '@/components/ProductCard';
import { CATEGORIES } from '@/data/categories';
import { Product, PRODUCTS } from '@/data/products';

export default function CategoryDetailScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const router = useRouter();

  const category = CATEGORIES.find((item) => item.id === id);
  const categoryProducts = PRODUCTS.filter((product) => product.categoryId === id);

  const handleAddProduct = (product: Product) => {
    Alert.alert(
      'Cart Coming Soon',
      `${product.name} (₹${product.price}) — Cart functionality is coming soon!`
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom', 'left', 'right']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      {category ? (
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.bannerCard}>
            <Text style={styles.badge}>CAMPUS CATEGORY</Text>
            <Text style={styles.categoryTitle}>{category.name}</Text>
            <Text style={styles.productCount}>
              {categoryProducts.length} essentials available
            </Text>
          </View>

          <View style={styles.productList}>
            {categoryProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAdd={handleAddProduct}
              />
            ))}
          </View>
        </ScrollView>
      ) : (
        <View style={styles.notFoundContainer}>
          <Text style={styles.notFoundTitle}>Category not found</Text>
          <Text style={styles.notFoundBody}>
            We could not find a campus category matching &ldquo;{id ?? 'unknown'}&rdquo;.
          </Text>
          <Pressable
            style={({ pressed }) => [
              styles.backButton,
              pressed && styles.backButtonPressed,
            ]}
            onPress={() => router.back()}
            accessibilityRole="button"
            accessibilityLabel="Go back to Home"
          >
            <Text style={styles.backButtonText}>Back to Home</Text>
          </Pressable>
        </View>
      )}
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
    padding: 16,
    paddingBottom: 32,
    gap: 16,
  },
  bannerCard: {
    backgroundColor: '#1E3A5F',
    borderRadius: 16,
    padding: 20,
    gap: 6,
  },
  badge: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FDE68A',
    letterSpacing: 0.8,
  },
  categoryTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  productCount: {
    fontSize: 13,
    color: '#CBD5E1',
  },
  productList: {
    gap: 14,
  },
  notFoundContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    gap: 12,
  },
  notFoundTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0F172A',
  },
  notFoundBody: {
    fontSize: 14,
    lineHeight: 20,
    color: '#475569',
    textAlign: 'center',
  },
  backButton: {
    marginTop: 8,
    backgroundColor: '#1E3A5F',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
  },
  backButtonPressed: {
    opacity: 0.8,
  },
  backButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
