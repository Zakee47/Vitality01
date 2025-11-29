import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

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
  color = '#8B5CF6',
  height = 8,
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
    marginBottom: 6,
  },
  label: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  values: {
    fontSize: 14,
  },
  current: {
    fontWeight: '700',
    color: '#1a1a1a',
  },
  divider: {
    color: '#9CA3AF',
  },
  total: {
    color: '#9CA3AF',
  },
  track: {
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    overflow: 'hidden',
  },
  fill: {
    borderRadius: 4,
  },
});
