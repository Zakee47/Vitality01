import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { NothingColors } from '@/constants/Colors';

interface ProgressBarProps {
  current: number;
  total: number;
  color?: string;
  height?: number;
  showLabel?: boolean;
  label?: string;
}

export function ProgressBar({
  current,
  total,
  color = NothingColors.accent,
  height = 6,
  showLabel = true,
  label,
}: ProgressBarProps) {
  const percentage = Math.min((current / total) * 100, 100);

  return (
    <View style={styles.container}>
      {showLabel && (
        <View style={styles.labelContainer}>
          <Text style={styles.label}>{label}</Text>
          <Text style={styles.values}>
            <Text style={styles.current}>{current}</Text>
            <Text style={styles.divider}>/</Text>
            <Text style={styles.total}>{total}</Text>
          </Text>
        </View>
      )}
      <View style={[styles.track, { height }]}>
        <View 
          style={[
            styles.fill, 
            { 
              width: `${percentage}%`, 
              backgroundColor: color,
              height,
            }
          ]} 
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  labelContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  label: {
    fontSize: 12,
    color: NothingColors.textSecondary,
    fontWeight: '500',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  values: {
    fontFamily: 'monospace',
  },
  current: {
    fontWeight: '500',
    color: NothingColors.text,
    fontSize: 14,
  },
  divider: {
    color: NothingColors.textMuted,
    fontSize: 14,
  },
  total: {
    color: NothingColors.textSecondary,
    fontSize: 14,
  },
  track: {
    backgroundColor: NothingColors.cardSecondary,
    borderRadius: 3,
    overflow: 'hidden',
  },
  fill: {
    borderRadius: 3,
  },
});
