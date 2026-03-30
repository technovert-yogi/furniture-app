import React, {useState, useEffect, useCallback} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  FlatList,
  TouchableOpacity,
  RefreshControl,
  Image,
} from 'react-native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/Ionicons';
import {useAuth} from '../../context/AuthContext';
import {furnitureApi, FurnitureItem} from '../../api/furniture';
import {categoriesApi, Category} from '../../api/categories';
import {FurnitureCard, LoadingScreen} from '../../components';
import {colors, spacing, typography} from '../../theme';

type Props = {
  navigation: NativeStackNavigationProp<any>;
};

export const HomeScreen: React.FC<Props> = ({navigation}) => {
  const {user} = useAuth();
  const [categories, setCategories] = useState<Category[]>([]);
  const [featured, setFeatured] = useState<FurnitureItem[]>([]);
  const [allFurniture, setAllFurniture] = useState<FurnitureItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadData = useCallback(async () => {
    try {
      const [cats, feat, all] = await Promise.all([
        categoriesApi.getAll(),
        furnitureApi.getFeatured(),
        furnitureApi.getAll(),
      ]);
      setCategories(cats);
      setFeatured(feat);
      setAllFurniture(all);
    } catch (error) {
      console.error('Failed to load home data:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleRefresh = () => {
    setRefreshing(true);
    loadData();
  };

  const handleCategoryFilter = async (categoryId: string | null) => {
    setSelectedCategory(categoryId);
    try {
      if (categoryId) {
        const filtered = await furnitureApi.getAll({categoryId});
        setAllFurniture(filtered);
      } else {
        const all = await furnitureApi.getAll();
        setAllFurniture(all);
      }
    } catch (error) {
      console.error('Failed to filter:', error);
    }
  };

  const handleFurniturePress = (id: string) => {
    navigation.navigate('FurnitureDetail', {id});
  };

  if (loading) {
    return <LoadingScreen />;
  }

  const renderFeaturedItem = ({item}: {item: FurnitureItem}) => (
    <TouchableOpacity
      style={styles.featuredCard}
      onPress={() => handleFurniturePress(item.id)}
      activeOpacity={0.8}>
      <Image source={{uri: item.images[0]}} style={styles.featuredImage} />
      <View style={styles.featuredOverlay}>
        <Text style={styles.featuredName} numberOfLines={1}>
          {item.name}
        </Text>
        <Text style={styles.featuredPrice}>${Number(item.price).toFixed(2)}</Text>
      </View>
    </TouchableOpacity>
  );

  const renderFurnitureRow = ({item, index}: {item: FurnitureItem; index: number}) => {
    if (index % 2 !== 0) {return null;}
    const nextItem = allFurniture[index + 1];

    return (
      <View style={styles.furnitureRow}>
        <FurnitureCard
          id={item.id}
          name={item.name}
          price={item.price}
          image={item.images[0]}
          rating={item.rating}
          onPress={handleFurniturePress}
        />
        {nextItem ? (
          <FurnitureCard
            id={nextItem.id}
            name={nextItem.name}
            price={nextItem.price}
            image={nextItem.images[0]}
            rating={nextItem.rating}
            onPress={handleFurniturePress}
          />
        ) : (
          <View style={{flex: 1, margin: spacing.xs}} />
        )}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor={colors.accent}
          />
        }>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>
              Hello, {user?.fullName?.split(' ')[0] || 'there'}
            </Text>
            <Text style={styles.brandName}>Furnique</Text>
          </View>
          <TouchableOpacity
            style={styles.bellButton}
            onPress={() => navigation.getParent()?.navigate('Notifications')}
            activeOpacity={0.7}>
            <Icon name="notifications-outline" size={24} color={colors.textPrimary} />
            <View style={styles.bellBadge} />
          </TouchableOpacity>
        </View>

        {/* Category Chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryChips}>
          <TouchableOpacity
            style={[
              styles.chip,
              !selectedCategory && styles.chipActive,
            ]}
            onPress={() => handleCategoryFilter(null)}>
            <Text
              style={[
                styles.chipText,
                !selectedCategory && styles.chipTextActive,
              ]}>
              All
            </Text>
          </TouchableOpacity>
          {categories.map(cat => (
            <TouchableOpacity
              key={cat.id}
              style={[
                styles.chip,
                selectedCategory === cat.id && styles.chipActive,
              ]}
              onPress={() => handleCategoryFilter(cat.id)}>
              <Text
                style={[
                  styles.chipText,
                  selectedCategory === cat.id && styles.chipTextActive,
                ]}>
                {cat.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Featured Section */}
        {!selectedCategory && featured.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Featured</Text>
            <FlatList
              horizontal
              data={featured}
              renderItem={renderFeaturedItem}
              keyExtractor={item => item.id}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.featuredList}
            />
          </View>
        )}

        {/* All Furniture Grid */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            {selectedCategory
              ? categories.find(c => c.id === selectedCategory)?.name ||
                'Filtered'
              : 'All Furniture'}
          </Text>
          {allFurniture.length > 0 ? (
            <FlatList
              data={allFurniture}
              renderItem={renderFurnitureRow}
              keyExtractor={item => item.id}
              scrollEnabled={false}
            />
          ) : (
            <Text style={styles.emptyText}>No furniture found</Text>
          )}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    paddingBottom: spacing.md,
  },
  greeting: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  brandName: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.accent,
    letterSpacing: 1,
  },
  bellButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  bellBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.error,
  },
  categoryChips: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
    gap: spacing.sm,
  },
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 20,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: spacing.sm,
  },
  chipActive: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  chipText: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  chipTextActive: {
    color: colors.primaryDark,
    fontWeight: '600',
  },
  section: {
    paddingHorizontal: spacing.md,
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.textPrimary,
    marginBottom: spacing.md,
    paddingHorizontal: spacing.xs,
  },
  featuredList: {
    paddingLeft: spacing.xs,
  },
  featuredCard: {
    width: 260,
    height: 180,
    borderRadius: 16,
    marginRight: spacing.md,
    overflow: 'hidden',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  featuredImage: {
    width: '100%',
    height: '100%',
    backgroundColor: colors.surfaceLight,
  },
  featuredOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: spacing.md,
    backgroundColor: 'rgba(0,0,0,0.6)',
  },
  featuredName: {
    ...typography.body,
    color: colors.white,
    fontWeight: '600',
  },
  featuredPrice: {
    ...typography.bodySmall,
    color: colors.accent,
    fontWeight: '700',
  },
  furnitureRow: {
    flexDirection: 'row',
  },
  emptyText: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.xl,
  },
});
