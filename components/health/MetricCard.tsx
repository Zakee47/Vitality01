import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { NothingColors } from '@/constants/Colors';

interface MetricCardProps {
  title: string;
  value: string | number;
  unit?: string;
  status?: 'normal' | 'lower' | 'higher' | 'optimal';
  icon?: keyof typeof Ionicons.glyphMap;
  color?: string;
  trend?: 'up' | 'down' | 'stable';
  onPress?: () => void;
  compact?: boolean;
}

const statusColors = {
  normal: NothingColors.success,
  lower: NothingColors.accent,
  higher: NothingColors.warning,
  optimal: NothingColors.success,
};

export function MetricCard({
  title,
  value,
  unit,
  status,
  icon,
  color = NothingColors.textSecondary,
  trend,
  onPress,
  compact = false,
}: MetricCardProps) {
  const content = (
    <View style={[styles.container, compact && styles.containerCompact]}>
      <View style={styles.header}>
        {icon && (
          <Ionicons name={icon} size={compact ? 14 : 18} color={color} style={styles.icon} />
        )}
        <Text style={[styles.title, compact && styles.titleCompact]}>{title}</Text>
      </View>
      <View style={styles.valueContainer}>
        <Text style={[styles.value, compact && styles.valueCompact]}>
          {value}
          {unit && <Text style={styles.unit}>{unit}</Text>}
        </Text>
        {trend && (
          <Ionicons
            name={trend === 'up' ? 'trending-up' : trend === 'down' ? 'trending-down' : 'remove'}
            size={14}
            color={trend === 'up' ? NothingColors.success : trend === 'down' ? NothingColors.accent : NothingColors.textSecondary}
            style={styles.trendIcon}
          />
        )}
      </View>
      {status && (
        <View style={styles.statusContainer}>
          <View style={[styles.statusDot, { backgroundColor: statusColors[status] }]} />
          <Text style={[styles.statusText, { color: statusColors[status] }]}>
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </Text>
        </View>
      )}
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
        {content}
      </TouchableOpacity>
    );
  }

  return content;
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: NothingColors.card,
    borderRadius: 16,
    padding: 14,
    minWidth: 100,
    ...(Platform.OS === 'web' ? {} : {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.3,
      shadowRadius: 4,
      elevation: 3,
    }),
  },
  containerCompact: {
    padding: 12,
    minWidth: 95,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  icon: {
    marginRight: 4,
  },
  title: {
    fontSize: 11,
    color: NothingColors.textSecondary,
    fontWeight: '500',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  titleCompact: {
    fontSize: 10,
  },
  valueContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  value: {
    fontSize: 22,
    fontWeight: '300',
    color: NothingColors.text,
    fontFamily: 'monospace',
  },
  valueCompact: {
    fontSize: 18,
  },
  unit: {
    fontSize: 12,
    fontWeight: '400',
    color: NothingColors.textSecondary,
    marginLeft: 2,
  },
  trendIcon: {
    marginLeft: 6,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 4,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '500',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
});
