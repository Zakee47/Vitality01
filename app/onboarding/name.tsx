import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Button } from '@/components/health';
import { useHealthStore } from '@/stores/healthStore';
import { NothingColors } from '@/constants/Colors';
import { useResponsive } from '@/hooks/useResponsive';

export default function NameScreen() {
  const router = useRouter();
  const { updateProfile } = useHealthStore();
  const [name, setName] = useState('');
  const responsive = useResponsive();
  const horizontalPadding = responsive.spacing.xl;

  const handleContinue = () => {
    if (name.trim()) {
      updateProfile({ name: name.trim() });
      router.push('/onboarding/goals');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={[styles.header, { paddingHorizontal: horizontalPadding, gap: responsive.spacing.lg }]}>
        <TouchableOpacity 
          onPress={() => router.back()} 
          style={[styles.backButton, { 
            width: responsive.moderateScale(40), 
            height: responsive.moderateScale(40), 
            borderRadius: responsive.moderateScale(20) 
          }]}
          hitSlop={responsive.hitSlop}
        >
          <Ionicons name="chevron-back" size={responsive.iconSize.lg} color={NothingColors.text} />
        </TouchableOpacity>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: '40%' }]} />
        </View>
      </View>

      <KeyboardAvoidingView 
        style={[styles.content, { paddingHorizontal: horizontalPadding, paddingTop: responsive.spacing.xxl * 1.5 }]}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <Text style={[styles.title, { fontSize: responsive.fontSize.xxl + 2, marginBottom: responsive.spacing.sm }]}>
          What's your name?
        </Text>
        <Text style={[styles.subtitle, { fontSize: responsive.fontSize.md, marginBottom: responsive.spacing.xxl + 8 }]}>
          We'll personalize your experience
        </Text>

        <TextInput
          style={[styles.input, { 
            fontSize: responsive.fontSize.xl + 2, 
            padding: responsive.spacing.lg, 
            borderRadius: responsive.borderRadius.xl 
          }]}
          placeholder="Enter your name"
          placeholderTextColor={NothingColors.textMuted}
          value={name}
          onChangeText={setName}
          autoFocus
          autoCapitalize="words"
        />
      </KeyboardAvoidingView>

      <View style={[styles.footer, { paddingHorizontal: horizontalPadding, paddingBottom: responsive.spacing.xxl }]}>
        <Button
          title="Continue"
          onPress={handleContinue}
          disabled={!name.trim()}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: NothingColors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 16,
  },
  backButton: {
    backgroundColor: NothingColors.card,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: NothingColors.border,
  },
  progressBar: {
    flex: 1,
    height: 3,
    backgroundColor: NothingColors.cardSecondary,
    borderRadius: 2,
  },
  progressFill: {
    height: '100%',
    backgroundColor: NothingColors.accent,
    borderRadius: 2,
  },
  content: {
    flex: 1,
  },
  title: {
    fontWeight: '300',
    color: NothingColors.text,
    textAlign: 'center',
  },
  subtitle: {
    color: NothingColors.textSecondary,
    textAlign: 'center',
  },
  input: {
    fontWeight: '300',
    color: NothingColors.text,
    textAlign: 'center',
    backgroundColor: NothingColors.card,
    borderWidth: 1,
    borderColor: NothingColors.border,
  },
  footer: {},
});
