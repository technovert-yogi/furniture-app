import React from 'react';
import {Text, ImageBackground, StyleSheet, TouchableOpacity} from 'react-native';
import {colors, spacing, typography} from '../theme';

interface CategoryCardProps {
  id: string;
  name: string;
  imageUrl: string;
  onPress: (id: string) => void;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({
  id,
  name,
  imageUrl,
  onPress,
}) => {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => onPress(id)}
      activeOpacity={0.8}>
      <ImageBackground
        source={{uri: imageUrl}}
        style={styles.background}
        imageStyle={styles.imageStyle}>
        <Text style={styles.name}>{name}</Text>
      </ImageBackground>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    margin: spacing.xs,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
  },
  background: {
    height: 120,
    justifyContent: 'flex-end',
    padding: spacing.md,
    backgroundColor: colors.surface,
  },
  imageStyle: {
    borderRadius: 16,
    opacity: 0.4,
  },
  name: {
    ...typography.h3,
    color: colors.textPrimary,
  },
});
