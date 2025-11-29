import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Button } from '@/components/health';
import { useHealthStore } from '@/stores/healthStore';
import { NothingColors } from '@/constants/Colors';

export default function NameScreen() {
  const router = useRouter();
  const { updateProfile } = useHealthStore();
  const [name, setName] = useState('');

  const handleContinue = () => {
    if (name.trim()) {
      updateProfile({ name: name.trim() });
      router.push('/onboarding/goals');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="chevron-back" size={24} color={NothingColors.text} />
        </TouchableOpacity>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: '40%' }]} />
        </View>
      </View>

      <KeyboardAvoidingView 
        style={styles.content}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <Text style={styles.title}>What's your name?</Text>
        <Text style={styles.subtitle}>
          We'll personalize your experience
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Enter your name"
          placeholderTextColor={NothingColors.textMuted}
          value={name}
          onChangeText={setName}
          autoFocus
          autoCapitalize="words"
        />
      </KeyboardAvoidingView>

      <View style={styles.footer}>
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
    paddingHorizontal: 24,
    paddingTop: 16,
    gap: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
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
    paddingHorizontal: 24,
    paddingTop: 48,
  },
  title: {
    fontSize: 26,
    fontWeight: '300',
    color: NothingColors.text,
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: NothingColors.textSecondary,
    marginBottom: 40,
    textAlign: 'center',
  },
  input: {
    fontSize: 22,
    fontWeight: '300',
    color: NothingColors.text,
    textAlign: 'center',
    backgroundColor: NothingColors.card,
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: NothingColors.border,
  },
  footer: {
    paddingHorizontal: 24,
    paddingBottom: 32,
  },
});
