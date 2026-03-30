import React from 'react';
import {View, Text, Image, StyleSheet, TouchableOpacity} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {colors, spacing, typography} from '../theme';

interface FurnitureCardProps {
  id: string;
  name: string;
  price: number;
  image: string;
  rating: number;
  onPress: (id: string) => void;
}

export const FurnitureCard: React.FC<FurnitureCardProps> = ({
  id,
  name,
  price,
  image,
  rating,
  onPress,
}) => {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => onPress(id)}
      activeOpacity={0.8}>
      <Image source={{uri: image}} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>
          {name}
        </Text>
        <View style={styles.row}>
          <Text style={styles.price}>${Number(price).toFixed(2)}</Text>
          <View style={styles.ratingContainer}>
            <Icon name="star" size={12} color={colors.star} />
            <Text style={styles.rating}>{rating}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: 16,
    margin: spacing.xs,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
  },
  image: {
    width: '100%',
    height: 140,
    backgroundColor: colors.surfaceLight,
  },
  info: {
    padding: spacing.sm,
  },
  name: {
    ...typography.bodySmall,
    color: colors.textPrimary,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: {
    ...typography.body,
    color: colors.accent,
    fontWeight: '700',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  rating: {
    ...typography.caption,
    color: colors.textSecondary,
  },
});
