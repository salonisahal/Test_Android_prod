import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { DrawerActions, useNavigation } from '@react-navigation/native';
import { DrawerNavigationProp } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';
import { HeaderBar } from '../components/HeaderBar';
import { PrimaryButton } from '../components/PrimaryButton';
import { SectionHeader } from '../components/SectionHeader';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';
import { DrawerParamList } from '../navigation';

export default function LoginScreen() {
  const navigation = useNavigation<DrawerNavigationProp<DrawerParamList, 'Login'>>();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleLogin = () => {
    if (!email || !password) {
      setMessage('Enter your email and password to continue.');
      return;
    }
    setMessage('Logged in successfully.');
  };

  const handleForgot = () => {
    setMessage('Password reset link sent to your email.');
  };

  const handleGoogle = () => {
    setMessage('Google sign-in started.');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="dark" />
      <HeaderBar title="Login" onMenuPress={() => navigation.dispatch(DrawerActions.openDrawer())} />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <SectionHeader
            title="Welcome back"
            subtitle="Sign in to manage your Circle workspace on the go."
          />
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              value={email}
              onChangeText={(text) => {
                setEmail(text);
                setMessage('');
              }}
              placeholder="you@company.com"
              placeholderTextColor={colors.textDisabled}
              autoCapitalize="none"
              autoCorrect={false}
              keyboardType="email-address"
              returnKeyType="next"
              underlineColorAndroid="transparent"
              selectionColor={colors.accent}
              style={styles.input}
            />
          </View>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Password</Text>
            <TextInput
              value={password}
              onChangeText={(text) => {
                setPassword(text);
                setMessage('');
              }}
              placeholder="Password"
              placeholderTextColor={colors.textDisabled}
              autoCapitalize="none"
              autoCorrect={false}
              secureTextEntry
              returnKeyType="done"
              underlineColorAndroid="transparent"
              selectionColor={colors.accent}
              style={styles.input}
            />
          </View>
          <Pressable
            onPress={handleForgot}
            android_ripple={{ color: 'rgba(0,0,0,0.08)' }}
            style={({ pressed }) => [styles.forgotLink, pressed && Platform.OS === 'ios' && { opacity: 0.7 }]}
          >
            <Text style={styles.forgotText}>Forgot Password?</Text>
          </Pressable>
          {message ? <Text style={styles.message}>{message}</Text> : null}
          <PrimaryButton label="Login" onPress={handleLogin} />
          <Pressable
            onPress={handleGoogle}
            android_ripple={{ color: 'rgba(0,0,0,0.08)' }}
            style={({ pressed }) => [styles.googleButton, pressed && Platform.OS === 'ios' && { opacity: 0.7 }]}
          >
            <Ionicons name="logo-google" size={s(4)} color={colors.textPrimary} />
            <Text style={styles.googleText}>Continue with Google</Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
    ...(Platform.OS === 'web' ? { overflow: 'hidden' as any, maxHeight: '100vh' as any } : {}),
  },
  flex: {
    flex: 1,
  },
  content: {
    padding: s(4),
    paddingBottom: s(8),
    gap: s(4),
  },
  inputGroup: {
    gap: s(2),
  },
  label: {
    fontSize: s(3),
    lineHeight: s(3) * 1.4,
    fontWeight: '600',
    color: colors.textPrimary,
    letterSpacing: 0.2,
    fontFamily: 'Inter-SemiBold',
  },
  input: {
    borderRadius: s(2),
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    paddingHorizontal: s(3),
    paddingVertical: s(3),
    fontSize: s(3),
    lineHeight: s(3) * 1.4,
    fontWeight: '400',
    color: colors.textPrimary,
    letterSpacing: 0.2,
    fontFamily: 'Inter-Regular',
    backgroundColor: colors.surface,
  },
  forgotLink: {
    alignSelf: 'flex-start',
  },
  forgotText: {
    fontSize: s(3),
    lineHeight: s(3) * 1.4,
    fontWeight: '500',
    color: colors.accent,
    letterSpacing: 0.2,
    fontFamily: 'Inter-Medium',
  },
  message: {
    fontSize: s(3),
    lineHeight: s(3) * 1.4,
    fontWeight: '500',
    color: colors.textSecondary,
    letterSpacing: 0.2,
    fontFamily: 'Inter-Medium',
  },
  googleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: s(2),
    paddingVertical: s(3),
    borderRadius: s(2),
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  googleText: {
    fontSize: s(3),
    lineHeight: s(3) * 1.4,
    fontWeight: '600',
    color: colors.textPrimary,
    letterSpacing: 0.2,
    fontFamily: 'Inter-SemiBold',
  },
});
