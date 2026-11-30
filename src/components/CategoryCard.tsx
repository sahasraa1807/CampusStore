import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { Category } from '@/data/categories';

type CategoryCardProps = {
  category: Category;
  itemCount?: number;
  onPress: (category: Category) => void;
};

export function CategoryCard({
  category,
  itemCount,
  onPress,
}: CategoryCardProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      onPress={() => onPress(category)}
      accessibilityRole="button"
      accessibilityLabel={`Browse ${category.name}`}
    >
      <View style={styles.imageWrapper}>
        {imageFailed ? (
          <View style={styles.imageFallback}>
            <Text style={styles.fallbackInitial}>
              {category.name.charAt(0).toUpperCase()}
            </Text>
          </View>
        ) : (
          <Image
            source={{ uri: category.image }}
            style={styles.image}
            resizeMode="cover"
            onError={() => setImageFailed(true)}
          />
        )}
        {typeof itemCount === 'number' && (
          <View style={styles.countPill}>
            <Text style={styles.countText}>{itemCount} items</Text>
          </View>
        )}
      </View>

      <View style={styles.labelContainer}>
        <Text style={styles.name} numberOfLines={2}>
          {category.name}
        </Text>
        <Text style={styles.arrow}>Explore →</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48.2%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    overflow: 'hidden',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  cardPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },
  imageWrapper: {
    width: '100%',
    height: 112,
    backgroundColor: '#E2E8F0',
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imageFallback: {
    flex: 1,
    backgroundColor: '#1E3A5F',
    alignItems: 'center',
    justifyContent: 'center',
  },
  fallbackInitial: {
    fontSize: 32,
    fontWeight: '800',
    color: '#FDE68A',
  },
  countPill: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    backgroundColor: 'rgba(15, 23, 42, 0.78)',
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  countText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  labelContainer: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    minHeight: 62,
    justifyContent: 'space-between',
    gap: 4,
  },
  name: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
    lineHeight: 19,
  },
  arrow: {
    fontSize: 11,
    fontWeight: '600',
    color: '#D97706',
  },
});
