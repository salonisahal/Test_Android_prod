import React, { useMemo, useState } from 'react';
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
import { HeaderBar } from '../components/HeaderBar';
import { PrimaryButton } from '../components/PrimaryButton';
import { SectionHeader } from '../components/SectionHeader';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';
import { DrawerParamList } from '../navigation';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactScreen() {
  const navigation = useNavigation<DrawerNavigationProp<DrawerParamList, 'Contact'>>();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState({ name: '', email: '', company: '', message: '' });

  const isValid = useMemo(() => emailRegex.test(email), [email]);

  const handleSubmit = () => {
    const nextErrors = {
      name: name ? '' : 'Name is required',
      email: email && isValid ? '' : 'Valid email is required',
      company: company ? '' : 'Company is required',
      message: message ? '' : 'Message is required',
    };
    setErrors(nextErrors);
    const hasError = Object.values(nextErrors).some((value) => value);
    if (!hasError) {
      setSuccess(true);
    }
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setCompany('');
    setMessage('');
    setSuccess(false);
    setErrors({ name: '', email: '', company: '', message: '' });
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="dark" />
      <HeaderBar title="Contact" onMenuPress={() => navigation.dispatch(DrawerActions.openDrawer())} />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <SectionHeader
            title="Let’s build your engagement strategy"
            subtitle="Tell us about your goals and we’ll follow up within one business day."
          />
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Name</Text>
            <TextInput
              value={name}
              onChangeText={(text) => {
                setName(text);
                setSuccess(false);
              }}
              placeholder="Your name"
              placeholderTextColor={colors.textDisabled}
              autoCapitalize="words"
              autoCorrect={false}
              returnKeyType="next"
              underlineColorAndroid="transparent"
              selectionColor={colors.accent}
              style={styles.input}
            />
            {errors.name ? <Text style={styles.errorText}>{errors.name}</Text> : null}
          </View>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              value={email}
              onChangeText={(text) => {
                setEmail(text);
                setSuccess(false);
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
            {errors.email ? <Text style={styles.errorText}>{errors.email}</Text> : null}
          </View>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Company</Text>
            <TextInput
              value={company}
              onChangeText={(text) => {
                setCompany(text);
                setSuccess(false);
              }}
              placeholder="Company name"
              placeholderTextColor={colors.textDisabled}
              autoCapitalize="words"
              autoCorrect={false}
              returnKeyType="next"
              underlineColorAndroid="transparent"
              selectionColor={colors.accent}
              style={styles.input}
            />
            {errors.company ? <Text style={styles.errorText}>{errors.company}</Text> : null}
          </View>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Message</Text>
            <TextInput
              value={message}
              onChangeText={(text) => {
                setMessage(text);
                setSuccess(false);
              }}
              placeholder="Tell us about your goals"
              placeholderTextColor={colors.textDisabled}
              autoCapitalize="sentences"
              autoCorrect={false}
              returnKeyType="done"
              underlineColorAndroid="transparent"
              selectionColor={colors.accent}
              multiline
              style={[styles.input, styles.textArea]}
            />
            {errors.message ? <Text style={styles.errorText}>{errors.message}</Text> : null}
          </View>
          {success ? <Text style={styles.successText}>Thanks! We’ll reach out shortly.</Text> : null}
          <View style={styles.buttonRow}>
            <PrimaryButton label="Submit" onPress={handleSubmit} style={styles.button} />
            <Pressable
              onPress={handleReset}
              android_ripple={{ color: 'rgba(0,0,0,0.08)' }}
              style={({ pressed }) => [styles.resetButton, pressed && Platform.OS === 'ios' && { opacity: 0.7 }]}
            >
              <Text style={styles.resetText}>Reset</Text>
            </Pressable>
          </View>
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
  textArea: {
    minHeight: s(24),
    textAlignVertical: 'top',
  },
  errorText: {
    fontSize: s(2),
    lineHeight: s(2) * 1.4,
    fontWeight: '400',
    color: colors.error,
    letterSpacing: 0.2,
    fontFamily: 'Inter-Regular',
  },
  successText: {
    fontSize: s(3),
    lineHeight: s(3) * 1.4,
    fontWeight: '500',
    color: colors.success,
    letterSpacing: 0.2,
    fontFamily: 'Inter-Medium',
  },
  buttonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(3),
  },
  button: {
    flex: 1,
  },
  resetButton: {
    borderRadius: s(2),
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    paddingVertical: s(3),
    paddingHorizontal: s(4),
    alignItems: 'center',
    justifyContent: 'center',
  },
  resetText: {
    fontSize: s(3),
    lineHeight: s(3) * 1.4,
    fontWeight: '600',
    color: colors.textPrimary,
    letterSpacing: 0.2,
    fontFamily: 'Inter-SemiBold',
  },
});
