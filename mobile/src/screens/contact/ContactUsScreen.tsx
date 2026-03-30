import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {contactApi} from '../../api/contact';
import {Button, Input} from '../../components';
import {colors, spacing, typography} from '../../theme';

type Props = {
  route: any;
};

export const ContactUsScreen: React.FC<Props> = ({route}) => {
  const furnitureId = route.params?.furnitureId;
  const furnitureName = route.params?.furnitureName;
  const [message, setMessage] = useState(
    furnitureName
      ? `I'm interested in the "${furnitureName}". Could you please provide more details?`
      : '',
  );
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!message.trim()) {
      Alert.alert('Error', 'Please enter a message');
      return;
    }

    setLoading(true);
    try {
      await contactApi.submitInquiry(message.trim(), furnitureId);
      Alert.alert(
        'Inquiry Sent',
        'Thank you for your inquiry! Our team will get back to you shortly.',
      );
      setMessage('');
    } catch (error: any) {
      const msg =
        error?.response?.data?.message || 'Failed to send inquiry.';
      Alert.alert('Error', msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>Contact Us</Text>
          <Text style={styles.subtitle}>
            We'd love to hear from you. Reach out with any questions or
            inquiries about our furniture collection.
          </Text>
        </View>

        {/* Company Info Cards */}
        <View style={styles.infoCards}>
          <View style={styles.infoCard}>
            <Icon name="call-outline" size={24} color={colors.accent} />
            <View style={styles.infoTextContainer}>
              <Text style={styles.infoLabel}>Phone</Text>
              <Text style={styles.infoValue}>+1 (555) 123-4567</Text>
            </View>
          </View>

          <View style={styles.infoCard}>
            <Icon name="mail-outline" size={24} color={colors.accent} />
            <View style={styles.infoTextContainer}>
              <Text style={styles.infoLabel}>Email</Text>
              <Text style={styles.infoValue}>hello@furnique.com</Text>
            </View>
          </View>

          <View style={styles.infoCard}>
            <Icon name="location-outline" size={24} color={colors.accent} />
            <View style={styles.infoTextContainer}>
              <Text style={styles.infoLabel}>Address</Text>
              <Text style={styles.infoValue}>
                123 Design Street, Creative District{'\n'}San Francisco, CA
                94102
              </Text>
            </View>
          </View>

          <View style={styles.infoCard}>
            <Icon name="time-outline" size={24} color={colors.accent} />
            <View style={styles.infoTextContainer}>
              <Text style={styles.infoLabel}>Hours</Text>
              <Text style={styles.infoValue}>
                Mon - Sat: 9:00 AM - 7:00 PM{'\n'}Sunday: 10:00 AM - 5:00 PM
              </Text>
            </View>
          </View>
        </View>

        {/* Inquiry Form */}
        <View style={styles.formContainer}>
          <Text style={styles.formTitle}>Send an Inquiry</Text>

          {furnitureName && (
            <View style={styles.furnitureRef}>
              <Icon name="cube-outline" size={16} color={colors.accent} />
              <Text style={styles.furnitureRefText}>
                Regarding: {furnitureName}
              </Text>
            </View>
          )}

          <Input
            label="Your Message"
            placeholder="Tell us what you're looking for..."
            value={message}
            onChangeText={setMessage}
            multiline
            numberOfLines={5}
          />

          <Button
            title="Send Inquiry"
            onPress={handleSubmit}
            loading={loading}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  header: {
    marginTop: spacing.lg,
    marginBottom: spacing.lg,
  },
  title: {
    ...typography.h1,
    color: colors.textPrimary,
  },
  subtitle: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginTop: spacing.sm,
  },
  infoCards: {
    gap: spacing.sm,
    marginBottom: spacing.xl,
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.md,
  },
  infoTextContainer: {
    flex: 1,
  },
  infoLabel: {
    ...typography.caption,
    color: colors.textSecondary,
    marginBottom: 2,
  },
  infoValue: {
    ...typography.bodySmall,
    color: colors.textPrimary,
  },
  formContainer: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  formTitle: {
    ...typography.h3,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  furnitureRef: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceLight,
    borderRadius: 8,
    padding: spacing.sm,
    marginBottom: spacing.md,
    gap: spacing.sm,
  },
  furnitureRefText: {
    ...typography.bodySmall,
    color: colors.accent,
    flex: 1,
  },
});
