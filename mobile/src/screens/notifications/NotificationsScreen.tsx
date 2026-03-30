import React from 'react';
import {View, Text, StyleSheet, FlatList} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';
import {Header} from '../../components';
import {colors, spacing, typography} from '../../theme';

const dummyNotifications = [
  {
    id: '1',
    icon: 'pricetag',
    title: 'Flash Sale!',
    message: 'Get 30% off on all wooden furniture this weekend. Don\'t miss out!',
    time: '2 hours ago',
    read: false,
  },
  {
    id: '2',
    icon: 'cube',
    title: 'New Arrivals',
    message: 'Check out our latest marble collection, freshly curated for your home.',
    time: '5 hours ago',
    read: false,
  },
  {
    id: '3',
    icon: 'checkmark-circle',
    title: 'Inquiry Received',
    message: 'Your inquiry about the Victorian Writing Desk has been received. We\'ll respond shortly.',
    time: '1 day ago',
    read: true,
  },
  {
    id: '4',
    icon: 'heart',
    title: 'Recommended For You',
    message: 'Based on your browsing, you might love our Scandinavian Dining Table.',
    time: '2 days ago',
    read: true,
  },
  {
    id: '5',
    icon: 'star',
    title: 'Rate Your Experience',
    message: 'How was your consultation with our design team? Leave a review!',
    time: '3 days ago',
    read: true,
  },
  {
    id: '6',
    icon: 'gift',
    title: 'Welcome Offer',
    message: 'Welcome to Furnique! Enjoy 15% off your first purchase with code WELCOME15.',
    time: '1 week ago',
    read: true,
  },
];

export const NotificationsScreen: React.FC = () => {
  const navigation = useNavigation();

  const renderNotification = ({item}: {item: typeof dummyNotifications[0]}) => (
    <View style={[styles.card, !item.read && styles.cardUnread]}>
      <View style={[styles.iconContainer, !item.read && styles.iconContainerUnread]}>
        <Icon
          name={item.icon}
          size={20}
          color={!item.read ? colors.accent : colors.textSecondary}
        />
      </View>
      <View style={styles.cardContent}>
        <View style={styles.cardHeader}>
          <Text style={[styles.cardTitle, !item.read && styles.cardTitleUnread]}>
            {item.title}
          </Text>
          {!item.read && <View style={styles.unreadDot} />}
        </View>
        <Text style={styles.cardMessage} numberOfLines={2}>
          {item.message}
        </Text>
        <Text style={styles.cardTime}>{item.time}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Header
        title="Notifications"
        showBack
        onBack={() => navigation.goBack()}
      />
      <View style={styles.headerContent}>
        <Text style={styles.subtitle}>Stay updated with the latest</Text>
      </View>
      <FlatList
        data={dummyNotifications}
        renderItem={renderNotification}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Icon
              name="notifications-off-outline"
              size={48}
              color={colors.textSecondary}
            />
            <Text style={styles.emptyText}>No notifications yet</Text>
          </View>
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
  headerContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
  },
  subtitle: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  list: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
    gap: spacing.sm,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'flex-start',
    gap: spacing.md,
  },
  cardUnread: {
    backgroundColor: colors.surfaceLight,
    borderColor: colors.primaryLight,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: colors.inputBackground,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainerUnread: {
    backgroundColor: colors.primaryDark,
  },
  cardContent: {
    flex: 1,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 2,
  },
  cardTitle: {
    ...typography.bodySmall,
    color: colors.textPrimary,
    fontWeight: '600',
    flex: 1,
  },
  cardTitleUnread: {
    fontWeight: '700',
    color: colors.textPrimary,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.accent,
    marginLeft: spacing.sm,
  },
  cardMessage: {
    ...typography.caption,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  cardTime: {
    ...typography.caption,
    color: colors.placeholder,
    fontSize: 11,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xxl,
    gap: spacing.md,
  },
  emptyText: {
    ...typography.body,
    color: colors.textSecondary,
  },
});
