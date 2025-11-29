import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { NothingColors } from '@/constants/Colors';

interface GoalCardProps {
  title: string;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
  iconColor?: string;
  selected?: boolean;
  onPress?: () => void;
}

export function GoalCard({
  title,
  description,
  icon,
  iconColor = NothingColors.accent,
  selected = false,
  onPress,
}: GoalCardProps) {
  return (
    <TouchableOpacity
      style={[styles.container, selected && styles.containerSelected]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
      </View>
      <View style={[styles.iconContainer, selected && styles.iconContainerSelected]}>
        <Ionicons name={icon} size={28} color={selected ? NothingColors.background : iconColor} />
      </View>
      {selected && (
        <View style={styles.checkmark}>
          <Ionicons name="checkmark" size={18} color={NothingColors.text} />
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: NothingColors.card,
    borderRadius: 16,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: NothingColors.border,
    ...(Platform.OS === 'web' ? {} : {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.3,
      shadowRadius: 4,
      elevation: 3,
    }),
  },
  containerSelected: {
    borderColor: NothingColors.accent,
    backgroundColor: NothingColors.cardSecondary,
  },
  content: {
    flex: 1,
    marginRight: 16,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: NothingColors.text,
    marginBottom: 4,
  },
  description: {
    fontSize: 13,
    color: NothingColors.textSecondary,
    lineHeight: 18,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: NothingColors.cardSecondary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: NothingColors.border,
  },
  iconContainerSelected: {
    backgroundColor: NothingColors.accent,
    borderColor: NothingColors.accent,
  },
  checkmark: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: NothingColors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
