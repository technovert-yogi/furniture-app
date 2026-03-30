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
import {servicesApi, ServiceItem} from '../../api/services';
import {Button, Header, LoadingScreen} from '../../components';
import {colors, spacing, typography} from '../../theme';

const {width} = Dimensions.get('window');

type Props = {
  navigation: any;
  route: any;
};

export const ServiceDetailScreen: React.FC<Props> = ({navigation, route}) => {
  const {id} = route.params;
  const [service, setService] = useState<ServiceItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadService();
  }, [id]);

  const loadService = async () => {
    try {
      const data = await servicesApi.getById(id);
      setService(data);
    } catch (error) {
      console.error('Failed to load service:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleContactPress = () => {
    navigation.navigate('ContactTab', {
      screen: 'ContactUs',
      params: {
        furnitureName: service?.title,
      },
    });
  };

  if (loading || !service) {
    return <LoadingScreen />;
  }

  const features = service.features ? service.features.split('|') : [];

  return (
    <View style={styles.container}>
      <Header
        title="Service Details"
        showBack
        onBack={() => navigation.goBack()}
      />
      <ScrollView>
        <Image source={{uri: service.imageUrl}} style={styles.image} />

        <View style={styles.content}>
          <Text style={styles.title}>{service.title}</Text>

          <View style={styles.metaRow}>
            {service.price && (
              <View style={styles.metaItem}>
                <Icon name="pricetag-outline" size={18} color={colors.accent} />
                <Text style={styles.metaValue}>
                  ${Number(service.price).toFixed(2)}
                </Text>
              </View>
            )}
            {service.duration && (
              <View style={styles.metaItem}>
                <Icon name="time-outline" size={18} color={colors.accent} />
                <Text style={styles.metaValue}>{service.duration}</Text>
              </View>
            )}
          </View>

          <View style={styles.descriptionContainer}>
            <Text style={styles.sectionTitle}>About This Service</Text>
            <Text style={styles.description}>{service.description}</Text>
          </View>

          {features.length > 0 && (
            <View style={styles.featuresContainer}>
              <Text style={styles.sectionTitle}>What's Included</Text>
              {features.map((feature, index) => (
                <View key={index} style={styles.featureItem}>
                  <Icon
                    name="checkmark-circle"
                    size={20}
                    color={colors.accent}
                  />
                  <Text style={styles.featureText}>{feature.trim()}</Text>
                </View>
              ))}
            </View>
          )}

          <Button
            title="Inquire About This Service"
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
    height: 250,
    backgroundColor: colors.surfaceLight,
  },
  content: {
    padding: spacing.lg,
  },
  title: {
    ...typography.h1,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  metaRow: {
    flexDirection: 'row',
    gap: spacing.lg,
    marginBottom: spacing.lg,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.sm,
  },
  metaValue: {
    ...typography.body,
    color: colors.textPrimary,
    fontWeight: '700',
  },
  descriptionContainer: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  description: {
    ...typography.body,
    color: colors.textSecondary,
    lineHeight: 24,
  },
  featuresContainer: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  featureText: {
    ...typography.body,
    color: colors.textPrimary,
    flex: 1,
  },
  contactButton: {
    marginBottom: spacing.xl,
  },
});
