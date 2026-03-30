import React, {useState, useEffect, useCallback} from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  RefreshControl,
} from 'react-native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {categoriesApi, Category} from '../../api/categories';
import {CategoryCard, LoadingScreen} from '../../components';
import {colors, spacing, typography} from '../../theme';

type Props = {
  navigation: NativeStackNavigationProp<any>;
};

export const CategoriesListScreen: React.FC<Props> = ({navigation}) => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadCategories = useCallback(async () => {
    try {
      const data = await categoriesApi.getAll();
      setCategories(data);
    } catch (error) {
      console.error('Failed to load categories:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadCategories();
  }, [loadCategories]);

  const handleRefresh = () => {
    setRefreshing(true);
    loadCategories();
  };

  const handleCategoryPress = (id: string) => {
    const category = categories.find(c => c.id === id);
    navigation.navigate('CategoryItems', {
      id,
      name: category?.name || 'Category',
    });
  };

  if (loading) {
    return <LoadingScreen />;
  }

  const renderRow = ({item, index}: {item: Category; index: number}) => {
    if (index % 2 !== 0) {return null;}
    const nextItem = categories[index + 1];

    return (
      <View style={styles.row}>
        <CategoryCard
          id={item.id}
          name={item.name}
          imageUrl={item.imageUrl}
          onPress={handleCategoryPress}
        />
        {nextItem ? (
          <CategoryCard
            id={nextItem.id}
            name={nextItem.name}
            imageUrl={nextItem.imageUrl}
            onPress={handleCategoryPress}
          />
        ) : (
          <View style={{flex: 1, margin: spacing.xs}} />
        )}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Categories</Text>
        <Text style={styles.subtitle}>
          Browse our furniture by type
        </Text>
      </View>
      <FlatList
        data={categories}
        renderItem={renderRow}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor={colors.accent}
          />
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    paddingBottom: spacing.md,
  },
  title: {
    ...typography.h1,
    color: colors.textPrimary,
  },
  subtitle: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  list: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xl,
  },
  row: {
    flexDirection: 'row',
  },
});
