import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {furnitureApi, FurnitureItem} from '../../api/furniture';
import {Button, Header, LoadingScreen} from '../../components';
import {colors, spacing, typography} from '../../theme';

const {width} = Dimensions.get('window');

type Props = {
  navigation: any;
  route: any;
};

export const FurnitureDetailScreen: React.FC<Props> = ({
  navigation,
  route,
}) => {
  const {id} = route.params;
  const [furniture, setFurniture] = useState<FurnitureItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    loadFurniture();
  }, [id]);

  const loadFurniture = async () => {
    try {
      const data = await furnitureApi.getById(id);
      setFurniture(data);
    } catch (error) {
      console.error('Failed to load furniture:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleContactPress = () => {
    navigation.navigate('ContactTab', {
      screen: 'ContactUs',
      params: {
        furnitureId: furniture?.id,
        furnitureName: furniture?.name,
      },
    });
  };

  if (loading || !furniture) {
    return <LoadingScreen />;
  }

  const renderStars = (rating: number) => {
    const stars = [];
    const numRating = Number(rating);
    const fullStars = Math.floor(numRating);
    const hasHalf = numRating - fullStars >= 0.5;

    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(
          <Icon key={i} name="star" size={18} color={colors.star} />,
        );
      } else if (i === fullStars && hasHalf) {
        stars.push(
          <Icon key={i} name="star-half" size={18} color={colors.star} />,
        );
      } else {
        stars.push(
          <Icon
            key={i}
            name="star-outline"
            size={18}
            color={colors.textSecondary}
          />,
        );
      }
    }
    return stars;
  };

  return (
    <View style={styles.container}>
      <Header
        title="Details"
        showBack
        onBack={() => navigation.goBack()}
      />
      <ScrollView>
        {/* Image Carousel */}
        <ScrollView
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={e => {
            const page = Math.round(e.nativeEvent.contentOffset.x / width);
            setActiveImage(page);
          }}>
          {furniture.images.map((img, index) => (
            <Image
              key={index}
              source={{uri: img}}
              style={styles.image}
            />
          ))}
        </ScrollView>

        {/* Image Dots */}
        {furniture.images.length > 1 && (
          <View style={styles.dotsContainer}>
            {furniture.images.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.dot,
                  activeImage === index && styles.dotActive,
                ]}
              />
            ))}
          </View>
        )}

        {/* Info */}
        <View style={styles.infoContainer}>
          <Text style={styles.categoryLabel}>
            {furniture.category?.name || 'Furniture'}
          </Text>
          <Text style={styles.name}>{furniture.name}</Text>

          <View style={styles.priceRow}>
            <Text style={styles.price}>${Number(furniture.price).toFixed(2)}</Text>
            <View style={styles.ratingContainer}>
              {renderStars(furniture.rating)}
              <Text style={styles.ratingText}>({Number(furniture.rating)})</Text>
            </View>
          </View>

          {/* Details Grid */}
          <View style={styles.detailsGrid}>
            <View style={styles.detailItem}>
              <Icon name="resize-outline" size={20} color={colors.accent} />
              <Text style={styles.detailLabel}>Dimensions</Text>
              <Text style={styles.detailValue}>{furniture.dimensions}</Text>
            </View>
            <View style={styles.detailItem}>
              <Icon name="layers-outline" size={20} color={colors.accent} />
              <Text style={styles.detailLabel}>Material</Text>
              <Text style={styles.detailValue}>{furniture.material}</Text>
            </View>
          </View>

          {/* Description */}
          <View style={styles.descriptionContainer}>
            <Text style={styles.descriptionTitle}>Description</Text>
            <Text style={styles.description}>{furniture.description}</Text>
          </View>

          {/* Contact Button */}
          <Button
            title="Contact About This Item"
            onPress={handleContactPress}
            style={styles.contactButton}
          />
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
  image: {
    width: width,
    height: 300,
    backgroundColor: colors.surfaceLight,
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.border,
    marginHorizontal: 4,
  },
  dotActive: {
    backgroundColor: colors.accent,
    width: 24,
  },
  infoContainer: {
    padding: spacing.lg,
  },
  categoryLabel: {
    ...typography.caption,
    color: colors.accent,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: spacing.xs,
  },
  name: {
    ...typography.h1,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  price: {
    fontSize: 26,
    fontWeight: '800',
    color: colors.accent,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  ratingText: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginLeft: spacing.xs,
  },
  detailsGrid: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  detailItem: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    gap: spacing.xs,
  },
  detailLabel: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  detailValue: {
    ...typography.bodySmall,
    color: colors.textPrimary,
    fontWeight: '600',
    textAlign: 'center',
  },
  descriptionContainer: {
    marginBottom: spacing.lg,
  },
  descriptionTitle: {
    ...typography.h3,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  description: {
    ...typography.body,
    color: colors.textSecondary,
    lineHeight: 24,
  },
  contactButton: {
    marginBottom: spacing.xl,
  },
});
