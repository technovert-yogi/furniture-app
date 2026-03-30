import React, {useState} from 'react';
import {
  StyleSheet,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {usersApi} from '../../api/users';
import {Button, Input, Header} from '../../components';
import {colors, spacing} from '../../theme';

export const ChangePasswordScreen: React.FC = () => {
  const navigation = useNavigation();
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGoBack = () => {
    navigation.goBack();
  };

  const handleChangePassword = async () => {
    if (!oldPassword || !newPassword || !confirmPassword) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    if (newPassword !== confirmPassword) {
      Alert.alert('Error', 'New passwords do not match');
      return;
    }

    if (newPassword.length < 6) {
      Alert.alert('Error', 'New password must be at least 6 characters');
      return;
    }

    setLoading(true);
    try {
      await usersApi.changePassword(oldPassword, newPassword);
      Alert.alert('Success', 'Password changed successfully', [
        {text: 'OK', onPress: handleGoBack},
      ]);
    } catch (error: any) {
      const message =
        error?.response?.data?.message || 'Failed to change password.';
      Alert.alert('Error', message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <Header
        title="Change Password"
        showBack
        onBack={handleGoBack}
      />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Input
          label="Current Password"
          placeholder="Enter your current password"
          value={oldPassword}
          onChangeText={setOldPassword}
          secureTextEntry
        />

        <Input
          label="New Password"
          placeholder="Enter new password (min 6 characters)"
          value={newPassword}
          onChangeText={setNewPassword}
          secureTextEntry
        />

        <Input
          label="Confirm New Password"
          placeholder="Confirm your new password"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry
        />

        <Button
          title="Change Password"
          onPress={handleChangePassword}
          loading={loading}
          style={styles.button}
        />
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
  },
  button: {
    marginTop: spacing.md,
  },
});
