import React, {useState, useEffect, useCallback} from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  RefreshControl,
} from 'react-native';
import {furnitureApi, FurnitureItem} from '../../api/furniture';
import {FurnitureCard, Header, LoadingScreen} from '../../components';
import {colors, spacing, typography} from '../../theme';

type Props = {
  navigation: any;
  route: any;
};

export const CategoryItemsScreen: React.FC<Props> = ({navigation, route}) => {
  const {id, name} = route.params;
  const [furniture, setFurniture] = useState<FurnitureItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadFurniture = useCallback(async () => {
    try {
      const data = await furnitureApi.getAll({categoryId: id});
      setFurniture(data);
    } catch (error) {
      console.error('Failed to load furniture:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [id]);

  useEffect(() => {
    loadFurniture();
  }, [loadFurniture]);

  const handleRefresh = () => {
    setRefreshing(true);
    loadFurniture();
  };

  const handleFurniturePress = (furnitureId: string) => {
    navigation.navigate('FurnitureDetail', {id: furnitureId});
  };

  if (loading) {
    return <LoadingScreen />;
  }

  const renderRow = ({item, index}: {item: FurnitureItem; index: number}) => {
    if (index % 2 !== 0) {return null;}
    const nextItem = furniture[index + 1];

    return (
      <View style={styles.row}>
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
      <Header title={name} showBack onBack={() => navigation.goBack()} />
      {furniture.length > 0 ? (
        <FlatList
          data={furniture}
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
      ) : (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>
            No furniture found in this category
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  list: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    paddingBottom: spacing.xl,
  },
  row: {
    flexDirection: 'row',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    ...typography.body,
    color: colors.textSecondary,
  },
});
