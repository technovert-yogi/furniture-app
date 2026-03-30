import React, {useState, useEffect, useCallback} from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {servicesApi, ServiceItem} from '../../api/services';
import {LoadingScreen} from '../../components';
import {colors, spacing, typography} from '../../theme';

type Props = {
  navigation: any;
};

export const ServicesListScreen: React.FC<Props> = ({navigation}) => {
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadServices = useCallback(async () => {
    try {
      const data = await servicesApi.getAll();
      setServices(data);
    } catch (error) {
      console.error('Failed to load services:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadServices();
  }, [loadServices]);

  const handleRefresh = () => {
    setRefreshing(true);
    loadServices();
  };

  const handleServicePress = (id: string) => {
    navigation.navigate('ServiceDetail', {id});
  };

  if (loading) {
    return <LoadingScreen />;
  }

  const renderService = ({item}: {item: ServiceItem}) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => handleServicePress(item.id)}
      activeOpacity={0.8}>
      <Image source={{uri: item.imageUrl}} style={styles.cardImage} />
      <View style={styles.cardContent}>
        <Text style={styles.cardTitle} numberOfLines={1}>
          {item.title}
        </Text>
        <Text style={styles.cardDescription} numberOfLines={2}>
          {item.description}
        </Text>
        <View style={styles.cardFooter}>
          {item.price && (
            <Text style={styles.cardPrice}>
              From ${Number(item.price).toFixed(2)}
            </Text>
          )}
          {item.duration && (
            <View style={styles.durationBadge}>
              <Icon name="time-outline" size={12} color={colors.accent} />
              <Text style={styles.durationText}>{item.duration}</Text>
            </View>
          )}
        </View>
      </View>
      <View style={styles.chevronContainer}>
        <Icon name="chevron-forward" size={20} color={colors.textSecondary} />
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Our Services</Text>
        <Text style={styles.subtitle}>
          Professional interior design services tailored to your needs
        </Text>
      </View>
      <FlatList
        data={services}
        renderItem={renderService}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor={colors.accent}
          />
        }
        ListEmptyComponent={
          <Text style={styles.emptyText}>No services available</Text>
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
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
    gap: spacing.md,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
  },
  cardImage: {
    width: 100,
    height: 110,
    backgroundColor: colors.surfaceLight,
  },
  cardContent: {
    flex: 1,
    padding: spacing.md,
  },
  cardTitle: {
    ...typography.body,
    color: colors.textPrimary,
    fontWeight: '700',
    marginBottom: spacing.xs,
  },
  cardDescription: {
    ...typography.caption,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  cardPrice: {
    ...typography.bodySmall,
    color: colors.accent,
    fontWeight: '700',
  },
  durationBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  durationText: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  chevronContainer: {
    paddingRight: spacing.md,
  },
  emptyText: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.xl,
  },
});
